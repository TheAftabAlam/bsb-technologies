"use client";

import { LoaderCircle } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { contact, enquiryEndpoint, hasDirectContact, turnstileSiteKey } from "@/config/company";
import {
  BUSINESS_CATEGORIES,
  type EnquiryErrors,
  type EnquiryValues,
  LIMITS,
  MAX_MEETING_DAYS,
  MEETING_MODES,
  REQUIRED_SERVICES,
  emptyEnquiry,
  enquiryFromParams,
  indiaDate,
  submitEnquiry,
  validateEnquiry,
} from "@/lib/enquiry";
import { Turnstile, type TurnstileHandle } from "./turnstile";

const SUCCESS =
  "Thank you for contacting BSB Technologies. Your enquiry has been received. Our team will contact you to discuss your requirements.";
const FAILURE = "Your enquiry could not be submitted right now. Please try again or contact us directly.";

/** Reads ?service=, ?category= and ?about= so links across the site can prefill the form. */
export function EnquiryFormFromUrl() {
  const params = useSearchParams();
  return <EnquiryForm key={params.toString()} initial={enquiryFromParams(params)} />;
}

export function EnquiryForm({ initial = emptyEnquiry }: { initial?: EnquiryValues }) {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "saved" | "failed">("idle");
  const [captchaMissing, setCaptchaMissing] = useState(false);
  const form = useRef<HTMLFormElement>(null);
  const outcome = useRef<HTMLDivElement>(null);
  const captcha = useRef<TurnstileHandle>(null);
  const opened = useRef(0);
  /** Blocks a second submit before React has re-rendered the disabled button. */
  const busy = useRef(false);
  /** One ID per distinct enquiry, so resending the same details can't create a second row. */
  const submission = useRef({ content: "", id: "" });
  const baseId = useId();

  useEffect(() => {
    opened.current = Date.now();
  }, []);
  useEffect(() => {
    if (status === "saved" || status === "failed") outcome.current?.focus();
  }, [status]);

  const set = (name: keyof EnquiryValues) => (event: { target: { value: string } }) => {
    setValues((current) => ({ ...current, [name]: event.target.value }));
    if (errors[name]) setErrors((current) => ({ ...current, [name]: undefined }));
  };

  const showErrors = (found: EnquiryErrors) => {
    setErrors(found);
    const first = (Object.keys(emptyEnquiry) as (keyof EnquiryValues)[]).find((name) => found[name]);
    if (first) form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
  };

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy.current) return;

    const found = validateEnquiry(values);
    if (Object.keys(found).length > 0) {
      setStatus("idle");
      showErrors(found);
      return;
    }
    const turnstileToken = captcha.current?.token() ?? "";
    if (turnstileSiteKey && !turnstileToken) {
      setCaptchaMissing(true);
      return;
    }

    busy.current = true;
    setCaptchaMissing(false);
    setErrors({});
    setStatus("sending");

    const content = JSON.stringify(values);
    if (submission.current.content !== content) submission.current = { content, id: crypto.randomUUID() };
    const honeypot = new FormData(event.currentTarget).get("website");

    const result = await submitEnquiry(enquiryEndpoint, {
      ...values,
      submissionId: submission.current.id,
      website: typeof honeypot === "string" ? honeypot : "",
      elapsedMs: Date.now() - opened.current,
      turnstileToken,
    });

    busy.current = false;
    if (result.status === "saved") {
      submission.current = { content: "", id: "" };
      setValues(emptyEnquiry);
      setStatus("saved");
      return;
    }
    captcha.current?.reset();
    if (result.status === "invalid") {
      setStatus("idle");
      showErrors(result.errors);
    } else {
      setStatus("failed");
    }
  }

  if (status === "saved") {
    return (
      <div ref={outcome} tabIndex={-1} role="status" className="flex min-h-[28rem] flex-col justify-center outline-none">
        <svg viewBox="0 0 64 64" className="size-16" aria-hidden="true">
          <circle cx="32" cy="32" r="30" fill="#4ade9f" opacity=".16" />
          <path d="m20 33 8.500 8.500L45 24" pathLength="1" className="draw" fill="none" stroke="#4ade9f" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <p className="mt-6 max-w-lg text-xl font-semibold leading-relaxed">{SUCCESS}</p>
        <p className="mt-3 max-w-lg leading-relaxed text-mist">
          If you asked for a meeting, it isn&apos;t confirmed yet. We&apos;ll agree a time with you first.
        </p>
        <button type="button" className="btn btn-ghost mt-8 self-start" onClick={() => { opened.current = Date.now(); setStatus("idle"); }}>
          Send another enquiry
        </button>
      </div>
    );
  }

  const sending = status === "sending";
  const field = (name: keyof EnquiryValues) => ({
    id: `${baseId}${name}`,
    name,
    value: values[name],
    onChange: set(name),
    className: "field",
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${baseId}${name}-error` : undefined,
  });
  const wrap = (name: keyof EnquiryValues, label: string, control: React.ReactNode, optional = false, wide = false) => (
    <div className={wide ? "sm:col-span-2" : ""}>
      <label htmlFor={`${baseId}${name}`} className="mb-2 block text-[0.95rem] font-semibold">
        {label}
        {optional && <span className="font-normal text-mist"> (optional)</span>}
      </label>
      {control}
      {errors[name] && <p id={`${baseId}${name}-error`} className="mt-2 text-sm text-bad">{errors[name]}</p>}
    </div>
  );
  const options = (list: readonly string[], prompt: string) => (
    <>
      <option value="">{prompt}</option>
      {list.map((item) => <option key={item} value={item}>{item}</option>)}
    </>
  );

  return (
    <form ref={form} onSubmit={onSubmit} noValidate aria-busy={sending}>
      <fieldset disabled={sending} className="grid gap-x-5 gap-y-5 transition-opacity disabled:opacity-60 sm:grid-cols-2">
        <legend className="sr-only">Your enquiry</legend>
        {wrap("fullName", "Full name", <input {...field("fullName")} autoComplete="name" required maxLength={LIMITS.fullName} />)}
        {wrap("businessName", "Business name", <input {...field("businessName")} autoComplete="organization" required maxLength={LIMITS.businessName} />)}
        {wrap("email", "Email address", <input {...field("email")} type="email" autoComplete="email" required maxLength={LIMITS.email} />)}
        {wrap("phone", "Phone number", <input {...field("phone")} type="tel" inputMode="tel" autoComplete="tel" required maxLength={LIMITS.phone} />)}
        {wrap("businessCategory", "Business category", <select {...field("businessCategory")} required>{options(BUSINESS_CATEGORIES, "Choose a category")}</select>)}
        {wrap("requiredService", "Required service", <select {...field("requiredService")} required>{options(REQUIRED_SERVICES, "Choose a service")}</select>)}
        {wrap("projectDescription", "Project description", <textarea {...field("projectDescription")} rows={5} required maxLength={LIMITS.projectDescription} placeholder="What does your business do, and what would you like the software to help with?" />, false, true)}
        {wrap("meetingMode", "Preferred meeting mode", <select {...field("meetingMode")}>{options(MEETING_MODES, "No preference")}</select>, true)}
        {wrap("meetingDate", "Preferred meeting date", <input {...field("meetingDate")} type="date" min={indiaDate()} max={indiaDate(MAX_MEETING_DAYS)} suppressHydrationWarning />, true)}

        {/* Bait for bots. Hidden from people, screen readers and the keyboard. */}
        <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
          <label>Leave this empty<input name="website" type="text" tabIndex={-1} autoComplete="off" defaultValue="" /></label>
        </div>
      </fieldset>

      {turnstileSiteKey && (
        <div className="mt-5">
          <Turnstile ref={captcha} siteKey={turnstileSiteKey} />
          {captchaMissing && <p role="alert" className="mt-2 text-sm text-bad">Wait for the security check to finish, then send your enquiry again.</p>}
        </div>
      )}

      {status === "failed" && (
        <div ref={outcome} tabIndex={-1} role="alert" className="mt-6 rounded-xl border border-bad/50 bg-bad/10 p-4 leading-relaxed outline-none">
          <p className="font-semibold">{FAILURE}</p>
          <p className="mt-1 text-mist">Everything you typed is still here.</p>
          {hasDirectContact && (
            <p className="mt-2 flex flex-wrap gap-x-5 gap-y-1 font-semibold text-blue-lit">
              {contact.email && <a className="underline underline-offset-4" href={contact.email.href}>{contact.email.label}</a>}
              {contact.phone && <a className="underline underline-offset-4" href={contact.phone.href}>{contact.phone.label}</a>}
              {contact.whatsapp && <a className="underline underline-offset-4" href={contact.whatsapp.href} target="_blank" rel="noopener noreferrer">WhatsApp</a>}
            </p>
          )}
        </div>
      )}

      <button type="submit" disabled={sending} className="btn btn-primary mt-7 w-full sm:w-auto sm:min-w-64">
        {sending ? (<><LoaderCircle aria-hidden="true" className="size-5 animate-spin" />Sending your enquiry</>) : "Request a Consultation"}
      </button>
      <p className="mt-5 max-w-xl text-sm leading-relaxed text-mist">
        By submitting this enquiry, you agree that BSB Technologies may use the information provided to contact you about
        your project. Read our <Link href="/privacy/" className="text-fg underline underline-offset-4">privacy policy</Link>.
      </p>
      <noscript><p className="mt-4 text-bad">This form needs JavaScript. Please turn it on and reload the page.</p></noscript>
    </form>
  );
}
