/**
 * Everything about the company that appears on the website lives here.
 *
 * Leave a value as an empty string if you don't have it yet: the matching button
 * or link stays hidden, so the site never shows a broken or invented contact.
 */
export const company = {
  name: "BSB Technologies",
  shortName: "BSB",
  tagline: "Build. Solve. Scale.",
  founder: "Aftab Alam",
  offer: "₹0 upfront development fee",
  locations: ["Barabanki", "Lucknow"],
  region: "Uttar Pradesh",
  country: "India",

  /** Business email, for example "hello@example.com" */
  email: "",
  /** WhatsApp number with country code, for example "+91 98765 43210" */
  whatsapp: "",
  /** Phone number with country code */
  phone: "",

  /** Full profile URLs. Only the ones you fill in are shown. */
  social: {
    linkedin: "",
    instagram: "",
    facebook: "",
    youtube: "",
    x: "",
    github: "",
  },

  /**
   * Apps Script web app URL (ends in /exec). It is public by design.
   * The NEXT_PUBLIC_ENQUIRY_ENDPOINT variable overrides this when set.
   */
  enquiryEndpoint:
    "https://script.google.com/macros/s/AKfycbxYWJoWipJu2jo9JHH9NRfm9F_NcZCS6K0VbPDYOa1QVdWxpLcS2YCMeYpmsmmRDfAGkA/exec",
  /** Optional Cloudflare Turnstile SITE key. NEXT_PUBLIC_TURNSTILE_SITE_KEY overrides it. */
  turnstileSiteKey: "",

  /** Date shown on the privacy policy. Change it whenever the policy changes. */
  privacyUpdated: "25 December 2026",
} as const;

const digits = (value: string) => value.replace(/\D/g, "");

const socialNames: Record<keyof typeof company.social, string> = {
  linkedin: "LinkedIn",
  instagram: "Instagram",
  facebook: "Facebook",
  youtube: "YouTube",
  x: "X",
  github: "GitHub",
};

/** Ready-to-use links. A missing value gives null, and the UI hides that item. */
export const contact = {
  email: company.email ? { label: company.email as string, href: `mailto:${company.email}` } : null,
  phone: company.phone
    ? { label: company.phone as string, href: `tel:+${digits(company.phone)}` }
    : null,
  whatsapp: company.whatsapp
    ? {
        label: company.whatsapp as string,
        href: `https://wa.me/${digits(company.whatsapp)}?text=${encodeURIComponent(
          "Hello BSB Technologies, I'd like to discuss a project.",
        )}`,
      }
    : null,
  social: (Object.keys(company.social) as (keyof typeof company.social)[])
    .filter((key) => company.social[key])
    .map((key) => ({ label: socialNames[key], href: company.social[key] as string })),
};

export const hasDirectContact = Boolean(contact.email || contact.phone || contact.whatsapp);

export const enquiryEndpoint: string =
  process.env.NEXT_PUBLIC_ENQUIRY_ENDPOINT || company.enquiryEndpoint;
export const turnstileSiteKey: string =
  process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || company.turnstileSiteKey;
