import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import type { Solution } from "@/data/solutions";
import { enquiryHref } from "@/lib/enquiry";
import { SolutionPreview } from "./solution-preview";

function Actions({ solution }: { solution: Solution }) {
  return (
    <div className="mt-8 flex flex-wrap gap-x-7 gap-y-3">
      <Link href={enquiryHref({ service: solution.formService, about: solution.title })} className="btn btn-primary">
        Enquire about this<span className="sr-only">: {solution.title}</span>
      </Link>
      {solution.product && (
        <Link href={`/products/${solution.product}/`} className="inline-flex min-h-12 items-center gap-1.5 font-semibold text-blue-lit hover:text-fg">
          Try the demo<span className="sr-only"> for {solution.title}</span><ArrowUpRight aria-hidden="true" className="size-4" />
        </Link>
      )}
    </div>
  );
}

/** Full-width row. The interface runs off the edge of the screen on the side away from the text. */
export function SolutionRow({ solution, flip = false, heading: Heading = "h3", details = false }: { solution: Solution; flip?: boolean; heading?: "h2" | "h3"; details?: boolean }) {
  return (
    <section id={solution.slug} aria-labelledby={`${solution.slug}-title`} className="relative overflow-hidden border-t border-line">
      <div aria-hidden="true" className={`absolute inset-0 ${flip ? "bg-[radial-gradient(50%_70%_at_18%_100%,rgb(0_113_178/0.26),transparent_75%)]" : "bg-[radial-gradient(50%_70%_at_82%_100%,rgb(0_113_178/0.26),transparent_75%)]"}`} />
      <div className={`shell relative grid gap-x-16 gap-y-12 pt-20 lg:items-end lg:pt-28 ${flip ? "lg:grid-cols-[1.6fr_1fr]" : "lg:grid-cols-[1fr_1.6fr]"}`}>
        <div className={`lg:self-center lg:pb-28 ${flip ? "lg:order-2" : ""}`}>
          <p className="label">{solution.title}</p>
          <Heading id={`${solution.slug}-title`} className="title-lg text-soft mt-3">{solution.headline}</Heading>
          <p className="mt-5 max-w-lg text-mist">{solution.text}</p>
          {details && (
            <ul className="mt-7 grid max-w-lg gap-x-8 sm:grid-cols-2">
              {solution.features.map((feature) => <li key={feature} className="border-t border-line py-2.5 font-medium">{feature}</li>)}
            </ul>
          )}
          <Actions solution={solution} />
        </div>
        <div className={flip ? "max-lg:-mr-4 lg:-ml-[calc((100vw-min(100vw,var(--container)))/2+2rem)]" : "max-lg:-mr-4 lg:-mr-[calc((100vw-min(100vw,var(--container)))/2+6rem)]"}>
          <SolutionPreview name={solution.preview} title={solution.title} />
        </div>
      </div>
    </section>
  );
}
