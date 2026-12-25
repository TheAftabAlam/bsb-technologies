import Link from "next/link";
import { CtaBand } from "@/components/sections/cta-band";
import { Faq } from "@/components/sections/faq";
import { Hero } from "@/components/sections/hero";
import { IndustrySelector } from "@/components/sections/industry-selector";
import { Process } from "@/components/sections/process";
import { ProjectCard } from "@/components/sections/project-card";
import { ServicesGrid } from "@/components/sections/services-grid";
import { Why } from "@/components/sections/why";
import { SectionHeading } from "@/components/ui/section-heading";
import { projects } from "@/data/portfolio";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta({
  title: "BSB Technologies | Website and Software Development in Lucknow and Barabanki",
  description:
    "Websites, mobile apps and custom business software for schools, clinics, shops and startups in Lucknow, Barabanki and Uttar Pradesh. ₹0 upfront development fee.",
  path: "/",
});

const section = "shell py-20 lg:py-28";

export default function HomePage() {
  return (
    <>
      <Hero />

      <section className={section} aria-labelledby="services-title">
        <SectionHeading id="services-title" title="What we build">
          Pick the closest match. If your need sits between two of these, tell us about it and we&apos;ll work out the
          right shape together.
        </SectionHeading>
        <div className="mt-12"><ServicesGrid /></div>
      </section>

      <section className="border-y border-line bg-night">
        <div className={section}>
          <SectionHeading title="Software for the way your industry works">
            A school office and a restaurant kitchen need very different screens. Choose yours to see where we&apos;d start.
          </SectionHeading>
          <div className="mt-12"><IndustrySelector /></div>
        </div>
      </section>

      <section className={section}>
        <SectionHeading title="Try the software before you talk to us">
          These are concept demos we built to show how we think. Every one is interactive, uses invented data and asks for
          nothing from you.
        </SectionHeading>
        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          {projects.slice(0, 3).map((project, index) => <ProjectCard key={project.slug} project={project} wide={index === 0} />)}
        </div>
        <Link href="/portfolio/" className="btn btn-ghost mt-8">See all {projects.length} demos</Link>
      </section>

      <section className="border-y border-line bg-night">
        <div className={section}>
          <SectionHeading title="Why choose BSB Technologies" />
          <div className="mt-12"><Why /></div>
        </div>
      </section>

      <section className={section}>
        <SectionHeading title="How we work">
          Seven steps from first conversation to handover. Scope, pricing and payment terms are agreed before development
          begins.
        </SectionHeading>
        <div className="mt-14"><Process /></div>
      </section>

      <section className="shell grid gap-x-16 gap-y-8 pb-20 lg:grid-cols-[1fr_1.7fr] lg:pb-28">
        <SectionHeading title="Questions people ask first" />
        <Faq />
      </section>

      <CtaBand />
    </>
  );
}
