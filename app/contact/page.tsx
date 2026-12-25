import { Mail, MapPin, Phone } from "lucide-react";
import { Suspense } from "react";
import { EnquiryForm, EnquiryFormFromUrl } from "@/components/forms/enquiry-form";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { company, contact, hasDirectContact } from "@/config/company";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta({
  title: "Book a Free Consultation | BSB Technologies, Lucknow and Barabanki",
  description:
    "Tell BSB Technologies about your website, app or business software project and request a meeting by phone, video or in person in Lucknow or Barabanki.",
  path: "/contact/",
});

const next = [
  ["We read your enquiry", "We go through the details you send and note any questions."],
  ["We contact you", "We call or email to understand the need and agree a time to talk if you'd like a meeting."],
  ["You get a proposal", "Scope, price, milestones and other costs in writing. Work begins only when you agree."],
];

export default function ContactPage() {
  return (
    <div className="shell grid gap-x-16 gap-y-10 pb-24 pt-12 lg:grid-cols-[1fr_1.45fr] lg:grid-rows-[auto_1fr] lg:pb-32 lg:pt-20">
      <div>
        <h1 className="title-lg">Book a free consultation</h1>
        <p className="mt-5 text-lg leading-relaxed text-mist">
          Tell us about your business and what you&apos;d like to improve. A few sentences are enough to start.
        </p>
      </div>

      <section id="enquiry" aria-labelledby="enquiry-title" className="glass relative self-start lg:col-start-2 lg:row-span-2 lg:row-start-1 rounded-3xl p-5 sm:p-10">
        <h2 id="enquiry-title" className="title-md">Your project</h2>
        <p className="mb-8 mt-2 leading-relaxed text-mist">
          Choosing a meeting date sends us a request. The meeting is confirmed only after we&apos;ve spoken with you.
        </p>
        <Suspense fallback={<EnquiryForm />}><EnquiryFormFromUrl /></Suspense>
      </section>

      <div className="lg:col-start-1 lg:row-start-2">
        <h2 className="text-xl font-semibold">What happens next</h2>
        <ol className="mt-4">
          {next.map(([title, text], index) => (
            <li key={title} className="grid grid-cols-[2.25rem_1fr] border-t border-line py-4">
              <span aria-hidden="true" className="text-lg font-bold text-blue-lit">{index + 1}</span>
              <div>
                <h3 className="font-semibold tracking-tight">{title}</h3>
                <p className="mt-1 leading-relaxed text-mist">{text}</p>
              </div>
            </li>
          ))}
        </ol>

        <h2 className="mt-10 text-xl font-semibold">{hasDirectContact ? "Reach us directly" : "Where we work"}</h2>
        <ul className="mt-4 space-y-1">
          {contact.email && <li><a href={contact.email.href} className="flex min-h-11 items-center gap-3 break-all hover:text-blue-lit"><Mail aria-hidden="true" className="size-5 shrink-0 text-blue-lit" />{contact.email.label}</a></li>}
          {contact.phone && <li><a href={contact.phone.href} className="flex min-h-11 items-center gap-3 hover:text-blue-lit"><Phone aria-hidden="true" className="size-5 shrink-0 text-blue-lit" />{contact.phone.label}</a></li>}
          {contact.whatsapp && <li><a href={contact.whatsapp.href} target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-center gap-3 hover:text-blue-lit"><WhatsAppIcon className="size-5 shrink-0 text-blue-lit" />Chat on WhatsApp</a></li>}
          <li className="flex min-h-11 items-center gap-3"><MapPin aria-hidden="true" className="size-5 shrink-0 text-blue-lit" />{company.locations.join(" and ")}, {company.region}</li>
        </ul>
      </div>
    </div>
  );
}
