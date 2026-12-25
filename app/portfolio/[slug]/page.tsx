import { ChevronLeft } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LiveDemo } from "@/components/demos";
import { getProject, projects } from "@/data/portfolio";
import { enquiryHref } from "@/lib/enquiry";
import { asset, pageMeta } from "@/lib/site";

export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: PageProps<"/portfolio/[slug]">): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) return {};
  return pageMeta({
    title: `${project.title} ${project.demo ? "Demo" : ""} | BSB Technologies`.replace("  ", " "),
    description: `${project.summary} ${project.demo ? "Interactive concept demo with sample data." : ""}`.trim(),
    path: `/portfolio/${project.slug}/`,
  });
}

export default async function ProjectPage({ params }: PageProps<"/portfolio/[slug]">) {
  const project = getProject((await params).slug);
  if (!project) notFound();
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  const similar = enquiryHref({ service: project.formService, category: project.formCategory, about: `something like the ${project.title}` });

  return (
    <div className="shell pb-24 pt-10 lg:pb-32">
      <Link href="/portfolio/" className="-ml-1 inline-flex min-h-11 items-center gap-1 font-medium text-mist hover:text-fg">
        <ChevronLeft aria-hidden="true" className="size-4" />All projects
      </Link>
      <div className="mt-4 grid items-end gap-x-14 gap-y-5 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <p className="flex flex-wrap items-center gap-2.5 text-sm">
            <span className="rounded-md bg-violet/25 px-2.5 py-1 font-semibold text-[#d9ccff]">{project.label}</span>
            <span className="text-mist">{project.category}</span>
          </p>
          <h1 className="title-lg mt-4">{project.title}</h1>
        </div>
        <p className="text-lg leading-relaxed text-mist">{project.description}</p>
      </div>

      <div className="mt-10">
        {project.demo ? (
          <LiveDemo name={project.demo} title={project.title} label={project.label} />
        ) : (
          project.image && <Image src={asset(project.image.src)} alt={project.image.alt} width={1600} height={1000} className="h-auto w-full rounded-2xl" />
        )}
      </div>

      <div className="mt-14 grid gap-x-14 gap-y-10 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <h2 className="title-md">{project.demo ? "Things to try" : "What it does"}</h2>
          <ul className="mt-5">
            {project.highlights.map((item) => <li key={item} className="border-t border-line py-3.5 text-lg">{item}</li>)}
          </ul>
        </div>
        <div>
          <h2 className="title-md">{project.demo ? "How we'd build it" : "Built with"}</h2>
          <ul className="mt-5 flex flex-wrap gap-2">
            {project.technology.map((item) => <li key={item} className="rounded-lg border border-line bg-panel px-3 py-1.5">{item}</li>)}
          </ul>
          {project.demo && <p className="mt-4 leading-relaxed text-mist">The demo shows the interface only. The final technology depends on your needs and budget.</p>}
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href={similar} className="btn btn-primary">Build Something Similar</Link>
            {project.liveUrl ? (
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">Visit live project</a>
            ) : (
              <Link href={`/portfolio/${next.slug}/`} className="btn btn-ghost">Next: {next.title}</Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
