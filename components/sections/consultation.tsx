import { Mail, MapPin, Phone } from "lucide-react";
import { Suspense } from "react";
import { EnquiryForm, EnquiryFormFromUrl } from "@/components/forms/enquiry-form";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { company, contact } from "@/config/company";
import { nextSteps } from "@/data/content";

/** The enquiry form with its explanation. Used on the home page and the contact page. */
export function Consultation({ as: Heading = "h2" }: { as?: "h1" | "h2" }) {
  const row = "flex min-h-11 items-center gap-3";
  const icon = "size-5 shrink-0 text-blue-lit";
  return (
    <section className="relative isolate overflow-hidden" aria-labelledby="consultation-title">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(60rem_44rem_at_88%_30%,rgb(0_113_178/0.32),transparent_70%),radial-gradient(40rem_30rem_at_62%_62%,rgb(245_107_250/0.14),transparent_70%)]" />
      <div className="shell grid gap-x-20 gap-y-12 py-20 lg:grid-cols-[1fr_1.15fr] lg:grid-rows-[auto_1fr] lg:py-32">
        <div>
          <Heading id="consultation-title" className="title-xl text-metal">Let&apos;s talk about your business.</Heading>
          <p className="mt-7 max-w-lg text-mist">
            Tell us what you do and what you&apos;d like to improve. A few sentences are enough. The first consultation is
            free.
          </p>
        </div>

        <div id="enquiry" className="relative self-start rounded-2xl border border-line bg-night p-5 sm:p-10 lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <Suspense fallback={<EnquiryForm />}><EnquiryFormFromUrl /></Suspense>
        </div>

        <div className="lg:col-start-1 lg:row-start-2">
          <ol>
            {nextSteps.map((step, index) => (
              <li key={step.title} className="grid grid-cols-[2.75rem_1fr] border-t border-line py-5">
                <span aria-hidden="true" className="text-xl font-semibold text-blue-lit">{index + 1}</span>
                <div><p className="text-lg font-semibold tracking-tight">{step.title}</p><p className="mt-1 max-w-md leading-relaxed text-mist">{step.text}</p></div>
              </li>
            ))}
          </ol>
          <ul className="border-t border-line pt-5">
            {contact.email && <li><a href={contact.email.href} className={`${row} break-all hover:text-blue-lit`}><Mail aria-hidden="true" className={icon} />{contact.email.label}</a></li>}
            {contact.phone && <li><a href={contact.phone.href} className={`${row} hover:text-blue-lit`}><Phone aria-hidden="true" className={icon} />{contact.phone.label}</a></li>}
            {contact.whatsapp && <li><a href={contact.whatsapp.href} target="_blank" rel="noopener noreferrer" className={`${row} hover:text-blue-lit`}><WhatsAppIcon className={icon} />Chat on WhatsApp</a></li>}
            <li className={row}><MapPin aria-hidden="true" className={icon} />{company.locations.join(" and ")}, {company.region}</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
