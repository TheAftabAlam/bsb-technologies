import Link from "next/link";
import type { Industry } from "@/data/industries";
import { enquiryHref } from "@/lib/enquiry";
import { IndustryPreview } from "./industry-preview";

export function IndustryDetail({ industry, flip = false, heading: Heading = "h3" }: { industry: Industry; flip?: boolean; heading?: "h2" | "h3" }) {
  return (
    <div className="grid items-center gap-x-14 gap-y-9 lg:grid-cols-[minmax(0,1.12fr)_minmax(0,1fr)]">
      <div className={flip ? "lg:order-2" : ""}>
        <IndustryPreview name={industry.preview} title={industry.title} />
      </div>
      <div>
        <Heading className="title-md">{industry.title}</Heading>
        <p className="mt-3 leading-relaxed text-mist">{industry.summary}</p>
        <ul className="mt-5 grid gap-x-6 sm:grid-cols-2">
          {industry.solutions.map((item) => (
            <li key={item} className="border-t border-line py-2.5 text-[0.96rem] font-medium">{item}</li>
          ))}
        </ul>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href={enquiryHref({ category: industry.formCategory, service: industry.formService })} className="btn btn-primary">
            {industry.cta}
          </Link>
          {industry.demo && (
            <Link href={`/portfolio/${industry.demo}/`} className="btn btn-ghost">Try a related demo</Link>
          )}
        </div>
      </div>
    </div>
  );
}
