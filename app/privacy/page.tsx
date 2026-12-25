import Link from "next/link";
import { company, contact, turnstileSiteKey } from "@/config/company";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta({
  title: "Privacy Policy | BSB Technologies",
  description: "What BSB Technologies collects through its enquiry form, why, where it is stored, how long it is kept and how to have it deleted.",
  path: "/privacy/",
});

const link = "text-fg underline underline-offset-4";

export default function PrivacyPage() {
  const request = contact.email ? (
    <>Email <a href={contact.email.href} className={link}>{contact.email.label}</a></>
  ) : (
    <>Use the <Link href="/contact/#enquiry" className={link}>enquiry form</Link>, choose “Other” as the service</>
  );
  return (
    <article className="shell max-w-3xl! pb-24 pt-14 lg:pt-20 [&_h2]:mt-11 [&_h2]:text-2xl [&_h2]:font-semibold [&_li]:mt-2 [&_p]:mt-4 [&_ul]:mt-4 [&_ul]:list-disc [&_ul]:pl-5 [&_:is(p,ul)]:leading-relaxed [&_:is(p,ul)]:text-mist">
      <h1 className="title-lg">Privacy policy</h1>
      <p>Last updated {company.privacyUpdated}</p>
      <p>
        This policy explains what {company.name} does with the information you give us through this website. In short: we
        collect what you type into the enquiry form, use it to talk to you about your project, and delete it if you ask.
      </p>

      <h2>What we collect</h2>
      <p>When you send an enquiry, we receive:</p>
      <ul>
        <li>your name, business name and business category</li>
        <li>your email address and phone number</li>
        <li>the service you need and your project description</li>
        <li>your preferred meeting mode and date, if you add them</li>
        <li>the date and time of the enquiry, and a reference number that we generate</li>
      </ul>
      <p>
        The form also sends a random submission number and how long the form was open. We use these only to stop duplicate
        and automated submissions. Please don&apos;t include passwords, bank details, medical records or other sensitive
        information in your message.
      </p>

      <h2>Why we collect it</h2>
      <p>
        We use your information to reply to your enquiry, arrange a meeting, prepare a proposal and keep track of our
        conversation with you. We don&apos;t sell it, and we don&apos;t use it for unrelated advertising.
      </p>

      <h2>Where it is stored</h2>
      <p>
        Enquiries are stored in a private Google Sheet and processed by Google Apps Script, both under a Google account
        controlled by {company.name}. The sheet isn&apos;t public. We may also receive an email notification about a new
        enquiry. Google may process and store data on servers outside India.
      </p>

      <h2>Who can see it</h2>
      <p>
        {company.founder} and people authorised to handle enquiries for {company.name}. We may share details with someone
        else only if it&apos;s needed for your project and you&apos;ve agreed, or if the law requires it.
      </p>

      <h2>How long we keep it</h2>
      <p>
        We keep an enquiry while we&apos;re discussing or delivering your project. If it doesn&apos;t become a project, we
        delete it when it&apos;s no longer needed for follow-up, and within 24 months of our last contact with you. We may
        keep records of completed projects for longer where accounting or legal rules require it.
      </p>

      <h2>Seeing, correcting or deleting your information</h2>
      <p>
        {request} and tell us what you&apos;d like us to do. Please mention the email address or phone number you used, so we can
        find your enquiry. We may ask you to confirm that it&apos;s yours before we act.
      </p>

      <h2>Services this website uses</h2>
      <ul>
        <li>GitHub Pages hosts the website. GitHub may log visitors&apos; IP addresses for security.</li>
        <li>Google Apps Script and Google Sheets receive and store enquiries. Your browser contacts Google only when you send the form.</li>
        {turnstileSiteKey && <li>Cloudflare Turnstile checks that the form is being used by a person. It loads on the contact page and processes technical data about your browser.</li>}
        {contact.whatsapp && <li>If you choose to message us on WhatsApp, WhatsApp&apos;s own privacy policy applies to that conversation.</li>}
      </ul>

      <h2>Cookies and analytics</h2>
      <p>
        {company.name} doesn&apos;t set cookies on this website and doesn&apos;t use analytics or advertising trackers.
        {turnstileSiteKey && " Cloudflare Turnstile may use cookies that are needed for its security check."}
      </p>

      <h2>Changes to this policy</h2>
      <p>If we change how we handle your information, we&apos;ll update this page and the date at the top.</p>
    </article>
  );
}
