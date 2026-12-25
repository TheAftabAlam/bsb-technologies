/**
 * Enquiry form rules shared by the form and the tests.
 * integrations/google-sheets/Code.gs repeats them on the server; tests/backend.test.ts
 * fails if the two option lists or limits drift apart.
 */
export const BUSINESS_CATEGORIES = [
  "School",
  "Coaching institute",
  "Clinic",
  "Hospital",
  "Medical store",
  "Restaurant",
  "Retail shop",
  "Startup",
  "Professional services",
  "Other",
] as const;

export const REQUIRED_SERVICES = [
  "Website",
  "Mobile application",
  "Custom software",
  "E-commerce",
  "School management system",
  "Clinic management system",
  "Medical store management system",
  "Admin dashboard",
  "Business automation",
  "Other",
] as const;

export const MEETING_MODES = [
  "Phone call",
  "Video call",
  "In person, Barabanki",
  "In person, Lucknow",
] as const;

export type BusinessCategory = (typeof BUSINESS_CATEGORIES)[number];
export type RequiredService = (typeof REQUIRED_SERVICES)[number];

export const LIMITS = {
  fullName: 80,
  businessName: 120,
  email: 254,
  phone: 20,
  projectDescription: 2000,
} as const;

export const MIN_DESCRIPTION = 10;
/** A meeting can be requested up to this many days ahead. */
export const MAX_MEETING_DAYS = 180;

export type EnquiryValues = {
  fullName: string;
  businessName: string;
  businessCategory: string;
  email: string;
  phone: string;
  requiredService: string;
  projectDescription: string;
  meetingMode: string;
  meetingDate: string;
};

export type EnquiryErrors = Partial<Record<keyof EnquiryValues, string>>;

export const emptyEnquiry: EnquiryValues = {
  fullName: "",
  businessName: "",
  businessCategory: "",
  email: "",
  phone: "",
  requiredService: "",
  projectDescription: "",
  meetingMode: "",
  meetingDate: "",
};

/** Today's date in India as YYYY-MM-DD, moved by a number of days. */
export function indiaDate(offsetDays = 0, now = new Date()): string {
  const shifted = new Date(now.getTime() + offsetDays * 86_400_000);
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(shifted);
}

const EMAIL = /^[^\s@<>()",;:]+@[^\s@<>()",;:]+\.[^\s@<>()",;:.]{2,}$/;
const PHONE = /^\+?[\d\s()-]+$/;

export function validateEnquiry(values: EnquiryValues, now = new Date()): EnquiryErrors {
  const errors: EnquiryErrors = {};
  const v = Object.fromEntries(
    Object.entries(values).map(([key, value]) => [key, value.trim()]),
  ) as EnquiryValues;

  if (v.fullName.length < 2) errors.fullName = "Enter your full name.";
  else if (v.fullName.length > LIMITS.fullName)
    errors.fullName = `Keep your name under ${LIMITS.fullName} characters.`;

  if (v.businessName.length < 2) errors.businessName = "Enter your business name.";
  else if (v.businessName.length > LIMITS.businessName)
    errors.businessName = `Keep the business name under ${LIMITS.businessName} characters.`;

  if (!(BUSINESS_CATEGORIES as readonly string[]).includes(v.businessCategory))
    errors.businessCategory = "Choose the category closest to your business.";

  if (!v.email) errors.email = "Enter your email address.";
  else if (v.email.length > LIMITS.email || !EMAIL.test(v.email))
    errors.email = "Enter a complete email address, such as name@example.com.";

  const digits = v.phone.replace(/\D/g, "");
  if (!v.phone) errors.phone = "Enter your phone number.";
  else if (!PHONE.test(v.phone) || digits.length < 10 || digits.length > 15 || v.phone.length > LIMITS.phone)
    errors.phone = "Enter a 10-digit mobile number, or include the country code.";

  if (!(REQUIRED_SERVICES as readonly string[]).includes(v.requiredService))
    errors.requiredService = "Choose the service you need. Pick Other if you're not sure.";

  if (v.projectDescription.length < MIN_DESCRIPTION)
    errors.projectDescription = "Tell us a little about the project, in a sentence or more.";
  else if (v.projectDescription.length > LIMITS.projectDescription)
    errors.projectDescription = `Keep the description under ${LIMITS.projectDescription} characters.`;

  if (v.meetingMode && !(MEETING_MODES as readonly string[]).includes(v.meetingMode))
    errors.meetingMode = "Choose one of the listed meeting options.";

  if (v.meetingDate) {
    const valid = /^\d{4}-\d{2}-\d{2}$/.test(v.meetingDate);
    if (!valid || v.meetingDate < indiaDate(0, now)) errors.meetingDate = "Choose today or a later date.";
    else if (v.meetingDate > indiaDate(MAX_MEETING_DAYS, now))
      errors.meetingDate = "Choose a date within the next six months.";
  }
  return errors;
}

/** Link to the contact form with fields already chosen. */
export function enquiryHref(params: {
  service?: RequiredService;
  category?: BusinessCategory;
  about?: string;
}): string {
  const query = new URLSearchParams();
  if (params.service) query.set("service", params.service);
  if (params.category) query.set("category", params.category);
  if (params.about) query.set("about", params.about);
  const text = query.toString();
  return `/contact/${text ? `?${text}` : ""}#enquiry`;
}

/** Turns the link's query string back into starting form values. Unknown values are ignored. */
export function enquiryFromParams(params: { get(name: string): string | null }): EnquiryValues {
  const service = params.get("service") ?? "";
  const category = params.get("category") ?? "";
  const about = (params.get("about") ?? "").replace(/[^\p{L}\p{N} &,'-]/gu, "").trim().slice(0, 80);
  return {
    ...emptyEnquiry,
    requiredService: (REQUIRED_SERVICES as readonly string[]).includes(service) ? service : "",
    businessCategory: (BUSINESS_CATEGORIES as readonly string[]).includes(category) ? category : "",
    projectDescription: about ? `I'm interested in: ${about}.\n` : "",
  };
}

export type SubmitResult =
  | { status: "saved" }
  | { status: "invalid"; errors: EnquiryErrors }
  | { status: "failed" };

type Payload = EnquiryValues & {
  submissionId: string;
  /** Honeypot. People never see it, so any value means a bot. */
  website: string;
  /** How long the form was open, in milliseconds. */
  elapsedMs: number;
  turnstileToken: string;
};

/**
 * Sends the enquiry and reports "saved" only when the backend says the row is in the sheet.
 *
 * text/plain keeps this a "simple" cross-origin request, so the browser sends no preflight
 * (Apps Script can't answer one) and the JSON reply stays readable. Never use mode "no-cors"
 * here: its reply is opaque and proves nothing.
 *
 * A retry reuses submissionId, so a save whose reply was lost is recognised, not repeated.
 */
export async function submitEnquiry(
  endpoint: string,
  payload: Payload,
  options: { attempts?: number; timeoutMs?: number; retryDelayMs?: number; fetcher?: typeof fetch } = {},
): Promise<SubmitResult> {
  const { attempts = 2, timeoutMs = 30_000, retryDelayMs = 1200, fetcher = fetch } = options;
  if (!endpoint) return { status: "failed" };

  for (let attempt = 1; attempt <= attempts; attempt++) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
      const response = await fetcher(endpoint, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(payload),
        redirect: "follow",
        credentials: "omit",
        signal: controller.signal,
      });
      const reply: unknown = await response.json();
      if (reply && typeof reply === "object" && "ok" in reply) {
        const r = reply as { ok: unknown; saved?: unknown; code?: string; fields?: EnquiryErrors };
        if (r.ok === true && r.saved === true) return { status: "saved" };
        if (r.code === "validation" && r.fields) return { status: "invalid", errors: r.fields };
        if (r.code !== "busy") return { status: "failed" };
      }
    } catch {
      // Network error, timeout or unreadable reply: we don't know if it was saved, so try again.
    } finally {
      clearTimeout(timer);
    }
    if (attempt < attempts) await new Promise((resolve) => setTimeout(resolve, retryDelayMs));
  }
  return { status: "failed" };
}
