import { CtaBand } from "@/components/sections/cta-band";
import { ProjectCard } from "@/components/sections/project-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { projects } from "@/data/products";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta({
  title: "Products: Interactive Software Demos | BSB Technologies",
  description:
    "Try interactive concept demos of a school management system, clinic appointments, medical store billing, analytics, an online store and a mobile app.",
  path: "/products/",
});

export default function ProductsPage() {
  return (
    <>
      <section className="shell pt-20 lg:pt-32">
        <SectionHeading as="h1" title="Software you can use right now">
          We label these as concept demos because that&apos;s what they are: working interfaces we designed to show what&apos;s
          possible, filled with invented data. Client projects will appear here as they launch.
        </SectionHeading>
      </section>
      <section className="shell grid gap-5 pb-24 pt-16 lg:pb-36 lg:grid-cols-2" aria-label="Projects">
        {projects.map((project, index) => <ProjectCard key={project.slug} project={project} wide={index % 3 === 0} heading="h2" />)}
      </section>
      <CtaBand title="Picture one of these with your name on it." text="Tell us which demo came closest and what you'd change. That's a perfect first brief." />
    </>
  );
}
