import Link from "next/link";
import { CtaBand } from "@/components/sections/cta-band";
import { Process } from "@/components/sections/process";
import { SectionHeading } from "@/components/ui/section-heading";
import { ServiceIcon } from "@/components/ui/service-icon";
import { services } from "@/data/services";
import { enquiryHref } from "@/lib/enquiry";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta({
  title: "Software Development Services in Uttar Pradesh | BSB Technologies",
  description:
    "Website development, e-commerce, Android apps, custom business software, billing, booking systems and automation for businesses in Lucknow, Barabanki and beyond.",
  path: "/services/",
});

export default function ServicesPage() {
  return (
    <>
      <section className="shell pb-16 pt-16 lg:pt-24">
        <SectionHeading as="h1" title="Services for businesses going digital">
          Ten ways we can help, from a first website to software that runs your daily operations. Every project starts with a
          conversation and ₹0 upfront development fee.
        </SectionHeading>
      </section>
      <section className="shell pb-20" aria-label="All services">
        <ul>
          {services.map((service) => (
            <li key={service.slug} id={service.slug} className="reveal grid gap-x-12 gap-y-5 border-t border-line py-10 lg:grid-cols-[1fr_1.35fr_auto] lg:py-12">
              <div className="flex items-start gap-4">
                <span className="grid size-12 shrink-0 place-items-center rounded-xl border border-line bg-blue/15 text-blue-lit"><ServiceIcon name={service.icon} /></span>
                <h2 className="title-md pt-1.5">{service.title}</h2>
              </div>
              <div>
                <p className="text-lg leading-relaxed">{service.summary}</p>
                <p className="mt-3 leading-relaxed text-mist">{service.detail}</p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {service.features.map((feature) => <li key={feature} className="rounded-lg border border-line bg-panel px-3 py-1.5 text-[0.92rem]">{feature}</li>)}
                </ul>
              </div>
              <Link href={enquiryHref({ service: service.formService, about: service.title })} className="btn btn-ghost self-start">
                Enquire About This Service<span className="sr-only">: {service.title}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <section className="border-y border-line bg-night">
        <div className="shell py-20 lg:py-28">
          <SectionHeading title="What happens after you enquire">
            Scope, pricing and payment terms are agreed before development begins, whichever service you choose.
          </SectionHeading>
          <div className="mt-14"><Process /></div>
        </div>
      </section>
      <div className="pt-20"><CtaBand title="Not sure which service you need?" text="Describe the problem in your own words. We'll suggest the simplest thing that would solve it." /></div>
    </>
  );
}
