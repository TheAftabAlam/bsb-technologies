import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { Picture } from "@/components/ui/picture";
import { projects } from "@/data/products";

/** Full-width colour band that introduces the interactive demos. */
export function DemoBanner() {
  return (
    <section className="bg-[linear-gradient(90deg,#0071c2_-10%,#40acf4_36%,#f56bfa_94%)]" aria-labelledby="banner-title">
      <div className="flex flex-col overflow-hidden bg-[rgb(5_5_5/0.85)] md:h-[366px] md:flex-row md:justify-between md:px-12 lg:px-24">
        <Picture name="mark" alt="" sizes="(min-width: 768px) 600px, 100vw" className="h-64 w-full object-cover mix-blend-screen [mask-image:radial-gradient(60%_70%_at_50%_50%,#000_45%,transparent)] md:h-full md:w-[551px] md:min-w-0 md:shrink" />
        <div className="flex flex-col items-center justify-between gap-5 px-4 pb-10 pt-6 text-center md:shrink-0 md:pb-10 md:pt-14 lg:pr-12">
          <div className="flex flex-col items-center">
            <p className="label text-xl font-semibold">Try before you decide</p>
            <h2 id="banner-title" className="text-metal text-[40px] font-semibold leading-[1.2] tracking-[-0.4px] lg:text-[80px]">Live Demos</h2>
          </div>
          <p>
            <span className="text-metal block">{projects.length} concept demos with fictional data</span>
            <Link href="/products/" className="mt-1 inline-flex items-center gap-1 text-[22px] transition-colors hover:text-blue-lit">Open the demos<ArrowUpRight aria-hidden="true" className="size-5" /></Link>
          </p>
        </div>
      </div>
    </section>
  );
}
