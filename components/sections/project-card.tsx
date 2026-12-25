import Image from "next/image";
import Link from "next/link";
import { DemoPreview } from "@/components/demos";
import type { Project } from "@/data/portfolio";
import { enquiryHref } from "@/lib/enquiry";
import { asset } from "@/lib/site";

export function ProjectCard({ project, wide = false, heading: Heading = "h3" }: { project: Project; wide?: boolean; heading?: "h2" | "h3" }) {
  return (
    <article className={`glass reveal grid overflow-hidden rounded-3xl ${wide ? "lg:col-span-2 lg:grid-cols-[1.35fr_1fr]" : "content-start"}`}>
      <div className="relative overflow-hidden bg-[radial-gradient(30rem_18rem_at_30%_0%,rgb(43_99_246/0.4),transparent_75%)] px-5 pt-5 sm:px-8 sm:pt-8">
        {project.demo ? (
          <div className="overflow-hidden rounded-t-xl border border-b-0 border-line-strong shadow-[0_30px_60px_-20px_rgb(0_0_0/0.9)]">
            <DemoPreview name={project.demo} />
          </div>
        ) : (
          project.image && (
            <Image src={asset(project.image.src)} alt={project.image.alt} width={1200} height={750} className="h-auto w-full rounded-t-xl" />
          )
        )}
      </div>
      <div className="flex flex-col border-t border-line p-6 sm:p-8 lg:border-t-0">
        <p className="flex flex-wrap items-center gap-2.5 text-sm">
          <span className="rounded-md bg-violet/25 px-2.5 py-1 font-semibold text-[#d9ccff]">{project.label}</span>
          <span className="text-mist">{project.category}</span>
        </p>
        <Heading className="title-md mt-4">{project.title}</Heading>
        <p className="mt-2.5 leading-relaxed text-mist">{project.summary}</p>
        <ul aria-label="Technology" className="mb-7 mt-5 flex flex-wrap gap-2">
          {project.technology.map((item) => (
            <li key={item} className="rounded-md border border-line px-2.5 py-1 text-[0.82rem] text-mist">{item}</li>
          ))}
        </ul>
        <div className="mt-auto flex flex-wrap gap-3">
          <Link href={`/portfolio/${project.slug}/`} className="btn btn-primary">
            {project.demo ? "View Demo" : "View Project"}
            <span className="sr-only">: {project.title}</span>
          </Link>
          <Link href={enquiryHref({ service: project.formService, category: project.formCategory, about: `something like the ${project.title}` })} className="btn btn-ghost">
            Build Something Similar
          </Link>
        </div>
      </div>
    </article>
  );
}
