import { CtaBand } from "@/components/sections/cta-band";
import { IndustryDetail } from "@/components/sections/industry-detail";
import { SectionHeading } from "@/components/ui/section-heading";
import { industries } from "@/data/industries";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta({
  title: "School, Clinic and Medical Store Management Software | BSB Technologies",
  description:
    "Digital solutions by industry: school management software, clinic management software, medical store software, restaurant ordering, retail billing and startup products.",
  path: "/industries/",
});

export default function IndustriesPage() {
  return (
    <>
      <section className="shell pb-10 pt-16 lg:pt-24">
        <SectionHeading as="h1" title="Solutions shaped by your industry">
          Find your kind of business to see what we&apos;d suggest. Nothing here is a fixed package: take the parts you need.
        </SectionHeading>
        <nav aria-label="Industries on this page" className="mt-9">
          <ul className="flex flex-wrap gap-2">
            {industries.map((industry) => (
              <li key={industry.slug}><a href={`#${industry.slug}`} className="btn btn-ghost min-h-11! px-4! py-2!">{industry.label}</a></li>
            ))}
          </ul>
        </nav>
      </section>
      {industries.map((industry, index) => (
        <section key={industry.slug} id={industry.slug} className="border-t border-line even:bg-night">
          <div className="shell py-16 lg:py-24"><IndustryDetail industry={industry} flip={index % 2 === 1} heading="h2" /></div>
        </section>
      ))}
      <div className="border-t border-line pt-20"><CtaBand title="Don't see your industry?" text="These are starting points, not limits. Tell us how your business runs and we'll take it from there." /></div>
    </>
  );
}
