import { CtaBand } from "@/components/sections/cta-band";
import { Process } from "@/components/sections/process";
import { SolutionRow } from "@/components/sections/solution-blocks";
import { SectionHeading } from "@/components/ui/section-heading";
import { solutions } from "@/data/solutions";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta({
  title: "Business Software Solutions in Uttar Pradesh | BSB Technologies",
  description:
    "Business websites, mobile app development, school, clinic and medical store management software, billing, e-commerce and automation for businesses in Uttar Pradesh.",
  path: "/solutions/",
});

export default function SolutionsPage() {
  return (
    <>
      <div className="shell pb-20 pt-20 lg:pb-28 lg:pt-32">
        <SectionHeading as="h1" title="Solutions for every part of the business">
          Take one, or connect several. Each is customized to how you work, with deployment and staff training planned in
          from the start.
        </SectionHeading>
      </div>
      {solutions.map((solution, index) => <SolutionRow key={solution.slug} solution={solution} flip={index % 2 === 1} heading="h2" details />)}
      <section className="border-t border-line bg-night">
        <div className="shell py-24 lg:py-36">
          <SectionHeading title="How we work">Seven steps from first conversation to handover. Scope, pricing and payment terms are agreed before development begins.</SectionHeading>
          <div className="mt-16"><Process /></div>
        </div>
      </section>
      <CtaBand title="Not sure which one you need?" text="Describe the problem in your own words. We'll suggest the simplest thing that would solve it." />
    </>
  );
}
