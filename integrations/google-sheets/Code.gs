/**
 * BSB Technologies enquiry backend for Google Apps Script.
 * Setup instructions: integrations/google-sheets/SETUP.md
 *
 * Settings live in Project Settings > Script Properties, never in this file:
 *   SPREADSHEET_ID    Filled in automatically by setup().
 *   NOTIFY_EMAIL      Optional. Address that gets an email for each new enquiry.
 *   TURNSTILE_SECRET  Optional. Cloudflare Turnstile secret key.
 */

var SPREADSHEET_NAME = 'BSB Technologies — Customer Leads';
var SHEET_NAME = 'Leads';
var TIMEZONE = 'Asia/Kolkata';

var HEADERS = [
  'Lead ID', 'Submission Date', 'Submission Time', 'Full Name', 'Business Name',
  'Business Category', 'Email', 'Phone Number', 'Required Service', 'Project Description',
  'Preferred Meeting Mode', 'Preferred Meeting Date', 'Lead Status', 'Follow-up Date', 'Internal Notes'
];
var LEAD_STATUSES = [
  'New', 'Contacted', 'Meeting Scheduled', 'Proposal Shared', 'Negotiation',
  'Converted', 'Follow-up', 'Not Interested', 'Closed'
];

// Keep these four in step with lib/enquiry.ts on the website. A test checks that they match.
var BUSINESS_CATEGORIES = [
  'School', 'Coaching institute', 'Clinic', 'Hospital', 'Medical store',
  'Restaurant', 'Retail shop', 'Startup', 'Professional services', 'Other'
];
var REQUIRED_SERVICES = [
  'Website', 'Mobile application', 'Custom software', 'E-commerce', 'School management system',
  'Clinic management system', 'Medical store management system', 'Admin dashboard',
  'Business automation', 'Other'
];
var MEETING_MODES = ['Phone call', 'Video call', 'In person, Barabanki', 'In person, Lucknow'];
var LIMITS = { fullName: 80, businessName: 120, email: 254, phone: 20, projectDescription: 2000 };

var MIN_DESCRIPTION = 10;
var MAX_MEETING_DAYS = 180;
var MAX_BODY_CHARS = 20000;
/** Nobody fills in this form faster than this, but bots do. */
var MIN_FILL_MS = 2500;
/** Apps Script can't see IP addresses, so limits apply per contact and to the whole form. */
var MAX_PER_CONTACT = { count: 5, seconds: 3600 };
var MAX_OVERALL = { count: 30, seconds: 600 };


/* ------------------------------ Web app ------------------------------ */

function doPost(e) {
  try {
    return reply_(handleEnquiry_(e));
  } catch (error) {
    // The message only: enquiry details must not end up in the logs.
    console.error('Enquiry failed: ' + (error && error.message));
    return reply_({ ok: false, code: 'error' });
  }
}

/** Says that the service is running. It never reads or returns spreadsheet data. */
function doGet() {
  return reply_({ ok: true, service: 'BSB Technologies enquiries' });
}

function reply_(body) {
  return ContentService.createTextOutput(JSON.stringify(body)).setMimeType(ContentService.MimeType.JSON);
}

function handleEnquiry_(e) {
  var raw = e && e.postData && e.postData.contents;
  if (!raw || raw.length > MAX_BODY_CHARS) return { ok: false, code: 'bad_request' };

  var input;
  try { input = JSON.parse(raw); } catch (error) { return { ok: false, code: 'bad_request' }; }
  if (!input || typeof input !== 'object' || Array.isArray(input)) return { ok: false, code: 'bad_request' };

  if (input.website || !(Number(input.elapsedMs) >= MIN_FILL_MS)) return { ok: false, code: 'rejected' };
  if (!/^[0-9a-f-]{36}$/i.test(String(input.submissionId))) return { ok: false, code: 'bad_request' };

  var lead = cleanEnquiry_(input);
  var errors = validateEnquiry_(lead);
  if (Object.keys(errors).length) return { ok: false, code: 'validation', fields: errors };

  var sheet = getLeadsSheet_();
  var suffix = digest_(String(input.submissionId).toLowerCase()).slice(0, 10).toUpperCase();

  // A retry of something already saved. Checked before Turnstile, whose tokens work only once.
  if (findLead_(sheet, suffix)) return { ok: true, saved: true, duplicate: true };
  if (!passesTurnstile_(input.turnstileToken)) return { ok: false, code: 'captcha' };

  var lock = LockService.getScriptLock();
  if (!lock.tryLock(15000)) return { ok: false, code: 'busy' };
  var leadId;
  try {
    if (findLead_(sheet, suffix)) return { ok: true, saved: true, duplicate: true };

    var cache = CacheService.getScriptCache();
    var contentKey = 'content:' + digest_(JSON.stringify(lead));
    var earlier = cache.get(contentKey);
    if (earlier && findLead_(sheet, earlier)) return { ok: true, saved: true, duplicate: true };

    if (isOverLimit_(cache, lead)) return { ok: false, code: 'rate_limited' };

    leadId = saveLead_(sheet, lead, suffix);
    try { cache.put(contentKey, suffix, 600); } catch (ignored) { /* The row is saved; this is only a shortcut. */ }
  } finally {
    lock.releaseLock();
  }

  notifyOwner_(leadId, lead);
  return { ok: true, saved: true };
}


/* ------------------------ Cleaning and checking ------------------------ */

function cleanEnquiry_(input) {
  function text(value, multiline) {
    var result = typeof value === 'string' ? value.normalize('NFC') : '';
    result = result.replace(/\r\n?/g, '\n').replace(/[\u0000-\u0009\u000B-\u001F\u007F\u200B-\u200F\u202A-\u202E\u2066-\u2069\uFEFF]/g, ' ');
    return (multiline ? result : result.replace(/\s+/g, ' ')).trim();
  }
  return {
    fullName: text(input.fullName),
    businessName: text(input.businessName),
    businessCategory: text(input.businessCategory),
    email: text(input.email),
    phone: text(input.phone),
    requiredService: text(input.requiredService),
    projectDescription: text(input.projectDescription, true),
    meetingMode: text(input.meetingMode),
    meetingDate: text(input.meetingDate)
  };
}

function validateEnquiry_(lead) {
  var errors = {};
  if (lead.fullName.length < 2) errors.fullName = 'Enter your full name.';
  else if (lead.fullName.length > LIMITS.fullName) errors.fullName = 'Keep your name under ' + LIMITS.fullName + ' characters.';

  if (lead.businessName.length < 2) errors.businessName = 'Enter your business name.';
  else if (lead.businessName.length > LIMITS.businessName) errors.businessName = 'Keep the business name under ' + LIMITS.businessName + ' characters.';

  if (BUSINESS_CATEGORIES.indexOf(lead.businessCategory) < 0) errors.businessCategory = 'Choose the category closest to your business.';
  if (REQUIRED_SERVICES.indexOf(lead.requiredService) < 0) errors.requiredService = "Choose the service you need. Pick Other if you're not sure.";

  if (lead.email.length > LIMITS.email || !/^[^\s@<>()",;:]+@[^\s@<>()",;:]+\.[^\s@<>()",;:.]{2,}$/.test(lead.email)) {
    errors.email = 'Enter a complete email address, such as name@example.com.';
  }

  var digits = lead.phone.replace(/\D/g, '').length;
  if (lead.phone.length > LIMITS.phone || !/^\+?[\d\s()-]+$/.test(lead.phone) || digits < 10 || digits > 15) {
    errors.phone = 'Enter a 10-digit mobile number, or include the country code.';
  }

  if (lead.projectDescription.length < MIN_DESCRIPTION) errors.projectDescription = 'Tell us a little about the project, in a sentence or more.';
  else if (lead.projectDescription.length > LIMITS.projectDescription) errors.projectDescription = 'Keep the description under ' + LIMITS.projectDescription + ' characters.';

  if (lead.meetingMode && MEETING_MODES.indexOf(lead.meetingMode) < 0) errors.meetingMode = 'Choose one of the listed meeting options.';
  if (lead.meetingDate) {
    var today = Utilities.formatDate(new Date(), TIMEZONE, 'yyyy-MM-dd');
    var latest = Utilities.formatDate(new Date(Date.now() + MAX_MEETING_DAYS * 86400000), TIMEZONE, 'yyyy-MM-dd');
    if (!isRealDate_(lead.meetingDate) || lead.meetingDate < today) errors.meetingDate = 'Choose today or a later date.';
    else if (lead.meetingDate > latest) errors.meetingDate = 'Choose a date within the next six months.';
  }
  return errors;
}

function isRealDate_(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  var date = new Date(value + 'T00:00:00Z');
  return !isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

/** Counts attempts that reach the save step. Call only while holding the script lock. */
function isOverLimit_(cache, lead) {
  var checks = [
    { key: 'rate:all', limit: MAX_OVERALL },
    { key: 'rate:' + digest_(lead.email.toLowerCase()), limit: MAX_PER_CONTACT },
    { key: 'rate:' + digest_(lead.phone.replace(/\D/g, '').slice(-10)), limit: MAX_PER_CONTACT }
  ];
  var now = Date.now();
  var counters = checks.map(function (check) {
    var stored = JSON.parse(cache.get(check.key) || 'null');
    return stored && stored.until > now ? stored : { count: 0, until: now + check.limit.seconds * 1000 };
  });
  if (counters.some(function (counter, i) { return counter.count >= checks[i].limit.count; })) return true;
  counters.forEach(function (counter, i) {
    counter.count += 1;
    cache.put(checks[i].key, JSON.stringify(counter), Math.max(1, Math.ceil((counter.until - now) / 1000)));
  });
  return false;
}

function passesTurnstile_(token) {
  var secret = property_('TURNSTILE_SECRET');
  if (!secret) return true;
  if (!token || typeof token !== 'string' || token.length > 2048) return false;
  var response = UrlFetchApp.fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
    method: 'post',
    payload: { secret: secret, response: token },
    muteHttpExceptions: true
  });
  try { return JSON.parse(response.getContentText()).success === true; } catch (error) { return false; }
}


/* ------------------------------- Saving ------------------------------- */

function saveLead_(sheet, lead, suffix) {
  var now = new Date();
  var day = Utilities.formatDate(now, TIMEZONE, 'yyyy-MM-dd');
  var leadId = 'BSB-' + day.replace(/-/g, '') + '-' + suffix;
  var row = [
    leadId, dateOnly_(day), now, asText_(lead.fullName), asText_(lead.businessName),
    asText_(lead.businessCategory), asText_(lead.email), asText_(lead.phone), asText_(lead.requiredService), asText_(lead.projectDescription),
    asText_(lead.meetingMode), lead.meetingDate ? dateOnly_(lead.meetingDate) : '', 'New', '', ''
  ];
  var position = sheet.getLastRow() + 1;
  if (position > sheet.getMaxRows()) sheet.insertRowsAfter(sheet.getMaxRows(), 100);
  sheet.getRange(position, 1, 1, HEADERS.length).setValues([row]);
  SpreadsheetApp.flush();

  // "Saved" is reported to the customer only after reading the row back.
  if (sheet.getRange(position, 1).getValue() !== leadId) throw new Error('Row could not be verified');
  return leadId;
}

/**
 * Makes customer text safe to store. The first apostrophe tells Sheets "this is text", so it is
 * never run as a formula and phone numbers keep their plus sign. Text that starts like a formula
 * gets a second, visible one, which also protects anyone who exports to CSV and opens it in Excel.
 */
function asText_(value) {
  if (!value) return '';
  var risky = /^[=+\-@\t\r]/.test(value) && !/^\+?[\d\s()-]+$/.test(value);
  return "'" + (risky ? "'" : '') + value;
}

function dateOnly_(day) {
  return Utilities.parseDate(day, TIMEZONE, 'yyyy-MM-dd');
}

/** Lead IDs end in a hash of the submission ID, so a repeat can be found however old it is. */
function findLead_(sheet, suffix) {
  if (sheet.getLastRow() < 2) return false;
  return sheet.getRange(2, 1, sheet.getLastRow() - 1, 1).createTextFinder('-' + suffix).findNext() !== null;
}

function notifyOwner_(leadId, lead) {
  // The enquiry is already saved. Whatever goes wrong here must not reach the customer.
  try {
    var to = property_('NOTIFY_EMAIL');
    if (!to) return;
    MailApp.sendEmail({
      to: to,
      replyTo: lead.email,
      name: 'BSB Technologies website',
      subject: 'New enquiry: ' + lead.requiredService + ', ' + lead.businessName,
      body: [
        'Lead ID: ' + leadId,
        'Name: ' + lead.fullName,
        'Business: ' + lead.businessName + ' (' + lead.businessCategory + ')',
        'Email: ' + lead.email,
        'Phone: ' + lead.phone,
        'Service: ' + lead.requiredService,
        'Preferred meeting: ' + (lead.meetingMode || 'no preference') + (lead.meetingDate ? ', ' + lead.meetingDate : ''),
        '',
        lead.projectDescription
      ].join('\n')
    });
  } catch (error) {
    console.error('Notification for ' + leadId + ' failed: ' + (error && error.message));
  }
}


/* ------------------------------- Helpers ------------------------------- */

function property_(name) {
  return PropertiesService.getScriptProperties().getProperty(name) || '';
}

function digest_(value) {
  return Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, value, Utilities.Charset.UTF_8)
    .map(function (byte) { return ((byte + 256) % 256).toString(16).padStart(2, '0'); })
    .join('');
}

function getLeadsSheet_() {
  var id = property_('SPREADSHEET_ID');
  if (!id) throw new Error('Run setup() first');
  var sheet = SpreadsheetApp.openById(id).getSheetByName(SHEET_NAME);
  if (!sheet) throw new Error('The Leads worksheet is missing');
  return sheet;
}


/* --------------------- Run these from the editor --------------------- */

/** Run once. Prepares the private sheet, and is safe to run again: it never deletes leads. */
function setup() {
  var properties = PropertiesService.getScriptProperties();
  var id = properties.getProperty('SPREADSHEET_ID');
  var spreadsheet = id
    ? SpreadsheetApp.openById(id)
    : SpreadsheetApp.getActiveSpreadsheet() || SpreadsheetApp.create(SPREADSHEET_NAME);
  properties.setProperty('SPREADSHEET_ID', spreadsheet.getId());
  spreadsheet.rename(SPREADSHEET_NAME);
  spreadsheet.setSpreadsheetTimeZone(TIMEZONE);

  var sheet = spreadsheet.getSheetByName(SHEET_NAME);
  if (!sheet) {
    var first = spreadsheet.getSheets()[0];
    sheet = spreadsheet.getSheets().length === 1 && first.getLastRow() === 0
      ? first.setName(SHEET_NAME)
      : spreadsheet.insertSheet(SHEET_NAME, 0);
  }
  if (sheet.getMaxColumns() < HEADERS.length) sheet.insertColumnsAfter(sheet.getMaxColumns(), HEADERS.length - sheet.getMaxColumns());

  var rows = sheet.getMaxRows();
  sheet.getRange(1, 1, 1, HEADERS.length)
    .setValues([HEADERS])
    .setBackground('#0A1024').setFontColor('#FFFFFF').setFontWeight('bold')
    .setVerticalAlignment('middle').setWrap(true);
  sheet.setRowHeight(1, 42);
  sheet.setFrozenRows(1);

  var body = function (column) { return sheet.getRange(2, column, rows - 1, 1); };
  body(2).setNumberFormat('dd mmm yyyy');
  body(3).setNumberFormat('hh:mm am/pm');
  body(12).setNumberFormat('dd mmm yyyy');
  body(14).setNumberFormat('dd mmm yyyy');
  sheet.getRange(2, 1, rows - 1, HEADERS.length).setVerticalAlignment('top');
  body(10).setWrap(true);
  body(15).setWrap(true);
  [190, 115, 100, 150, 180, 140, 210, 140, 190, 360, 160, 130, 150, 120, 300].forEach(function (width, i) {
    sheet.setColumnWidth(i + 1, width);
  });

  body(13).setDataValidation(
    SpreadsheetApp.newDataValidation().requireValueInList(LEAD_STATUSES, true).setAllowInvalid(false).build()
  );
  body(14).setDataValidation(
    SpreadsheetApp.newDataValidation().requireDate().setAllowInvalid(false).setHelpText('Enter a date.').build()
  );

  var colors = {
    'New': ['#DBE7FF', '#143A9C'], 'Contacted': ['#E8E0FF', '#4A2A9E'], 'Meeting Scheduled': ['#D6F4FB', '#0B5566'],
    'Proposal Shared': ['#FFF0CC', '#7A4E00'], 'Negotiation': ['#FFE0C7', '#8A3B00'], 'Converted': ['#D3F5E2', '#0B5C37'],
    'Follow-up': ['#FFF7B8', '#665600'], 'Not Interested': ['#FBDDE0', '#8C1D2B'], 'Closed': ['#E5E8EE', '#404A5C']
  };
  sheet.setConditionalFormatRules(LEAD_STATUSES.map(function (status) {
    return SpreadsheetApp.newConditionalFormatRule()
      .whenTextEqualTo(status).setBackground(colors[status][0]).setFontColor(colors[status][1])
      .setRanges([body(13)]).build();
  }));

  if (!sheet.getFilter()) sheet.getRange(1, 1, rows, HEADERS.length).createFilter();
  console.log('Ready. Your private sheet: ' + spreadsheet.getUrl());
}

/** Optional check from the editor. Adds one clearly marked sample row that you can delete. */
function addSampleLead() {
  var result = handleEnquiry_({ postData: { contents: JSON.stringify({
    submissionId: Utilities.getUuid(), website: '', elapsedMs: 60000, turnstileToken: '',
    fullName: 'Sample Customer', businessName: 'Test entry, please delete', businessCategory: 'Other',
    email: 'sample@example.com', phone: '+91 00000 00000', requiredService: 'Other',
    projectDescription: 'Sample enquiry added from the Apps Script editor at ' + new Date().toISOString(),
    meetingMode: '', meetingDate: ''
  }) } });
  console.log(JSON.stringify(result));
}
