import Link from "next/link";
import { CtaBand } from "@/components/sections/cta-band";
import { Picture } from "@/components/ui/picture";
import { SectionHeading } from "@/components/ui/section-heading";
import { industries } from "@/data/industries";
import { enquiryHref } from "@/lib/enquiry";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta({
  title: "Software for Schools, Clinics, Pharmacies and Retail | BSB Technologies",
  description:
    "Digital solutions by industry: school management software, clinic management software, medical store software, retail billing, restaurants, hotels and professional services.",
  path: "/industries/",
});

export default function IndustriesPage() {
  return (
    <>
      <div className="shell pb-16 pt-20 lg:pb-24 lg:pt-32">
        <SectionHeading as="h1" title="Built for the way your industry works">
          Find your kind of organisation to see what usually gets in the way and what we&apos;d propose. Nothing here is a
          fixed package.
        </SectionHeading>
      </div>
      {industries.map((industry, index) => {
        const flip = index % 2 === 1;
        return (
          <section key={industry.slug} id={industry.slug} aria-labelledby={`${industry.slug}-title`} className="relative isolate overflow-hidden border-t border-line bg-black">
            <div className={`relative -z-10 h-80 overflow-hidden sm:h-[28rem] lg:absolute lg:inset-y-0 lg:h-full lg:w-[64%] ${flip ? "lg:left-0" : "lg:right-0"}`}>
              <Picture name={industry.image} alt={industry.imageAlt} sizes="(min-width: 1024px) 64vw, 100vw" eager={index === 0} className="size-full object-cover" />
              <div aria-hidden="true" className={`absolute inset-0 max-lg:bg-[linear-gradient(0deg,#000,transparent_50%)] ${flip ? "lg:bg-[linear-gradient(270deg,#000_4%,transparent_48%)]" : "lg:bg-[linear-gradient(90deg,#000_4%,transparent_48%)]"}`} />
            </div>
            <div className="shell pb-16 lg:py-32">
              <div className={`lg:w-[44%] ${flip ? "lg:ml-auto" : ""}`}>
                <h2 id={`${industry.slug}-title`} className="title-xl">{industry.title}</h2>
                <p className="mt-5 max-w-lg text-xl leading-snug text-soft">{industry.line}</p>
                <div className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2">
                  <div><h3 className="border-b border-line-strong pb-2.5 text-base font-semibold tracking-normal text-mist">What gets in the way</h3><ul className="mt-4 space-y-3 leading-snug">{industry.challenges.map((item) => <li key={item}>{item}</li>)}</ul></div>
                  <div><h3 className="border-b border-cyan/60 pb-2.5 text-base font-semibold tracking-normal text-cyan">What we propose</h3><ul className="mt-4 space-y-3 leading-snug">{industry.solutions.map((item) => <li key={item}>{item}</li>)}</ul></div>
                </div>
                <div className="mt-10 flex flex-wrap gap-3">
                  <Link href={enquiryHref({ category: industry.formCategory, service: industry.formService })} className="btn btn-primary">{industry.cta}</Link>
                  {industry.product && <Link href={`/products/${industry.product}/`} className="btn btn-ghost bg-black/50!">Try a related demo</Link>}
                </div>
              </div>
            </div>
          </section>
        );
      })}
      <CtaBand title="Don't see your industry?" text="These are starting points, not limits. Tell us how your business runs and we'll take it from there." />
    </>
  );
}
