import Link from "next/link";
import { solutions } from "@/data/solutions";
import { solutionIcons } from "./solution-icons";

/** Dark rounded panel with a soft light in its corner, holding every solution in a three-column grid. */
export function SolutionsPanel() {
  return (
    <section className="mx-auto w-full max-w-(--container) px-2 pt-28" aria-labelledby="solutions-title">
      <div className="relative isolate overflow-hidden rounded-3xl bg-night px-4 py-6 md:px-16 md:py-16 lg:px-32">
        <div aria-hidden="true" className="absolute left-0 top-0 -z-10 h-2/3 w-1/2 bg-linear-to-r from-blue/30 to-cyan/30 blur-[72px] max-md:h-1/3 max-md:w-full" />
        <div className="max-w-[806px]">
          <p className="label mb-4">Digital Solutions</p>
          <h2 id="solutions-title" className="mb-2 text-(length:--h2-size) font-medium leading-(--h2-line) text-soft">What BSB Technologies builds for your business</h2>
          <p className="text-mist">From the first website to the software behind the counter. Take one, or connect several.</p>
        </div>
        <ul className="mt-8 grid gap-8 sm:grid-cols-2 md:grid-cols-3">
          {solutions.map((item) => {
            const Icon = solutionIcons[item.preview];
            return (
              <li key={item.slug} className="group relative">
                <Icon aria-hidden="true" className="mb-3 size-8 text-blue-lit transition-colors duration-300 group-hover:text-cyan" strokeWidth={1.5} />
                <h3 className="mb-2 font-semibold text-soft"><Link href={`/solutions/#${item.slug}`} className="after:absolute after:inset-0">{item.title}</Link></h3>
                <p className="font-medium text-mist">{item.menu}.</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
