import { Ticker } from "@/components/ui/ticker";
import { solutions } from "@/data/solutions";
import { solutionIcons } from "./solution-icons";

/** The promise, beside the company's initials set on their side, with everything we build passing underneath. */
export function Statement() {
  return (
    <section className="relative overflow-hidden px-4 md:pt-20 lg:pt-30" aria-label="What we believe">
      <div aria-hidden="true" className="max-md:hidden">
        <div className="absolute -left-32 top-14 size-84 rounded-full bg-cyan/20 blur-[64px]" />
        <div className="absolute -left-32 bottom-14 size-84 rounded-full bg-[linear-gradient(in_oklab,rgb(0_113_178/0.4)_10%,rgb(64_172_244/0.2))] blur-[64px]" />
        <svg viewBox="0 0 192 603" className="absolute -left-4 top-0 h-full w-48" fill="none" stroke="#fff" strokeOpacity="0.2">
          <text transform="translate(158 590) rotate(-90)" fontSize="236" fontWeight="800" textLength="575" lengthAdjust="spacingAndGlyphs" fontFamily="var(--font-figure)">bsb</text>
        </svg>
      </div>
      <div className="relative md:ml-48 lg:mx-auto lg:max-w-4xl lg:translate-x-32">
        <h2>
          <span className="statement mb-2 block">Because your work is unique</span>
          <span className="statement-echo text-fade block pb-2">— &ldquo;Most software asks you to change how you work. We build ours around you.&rdquo;</span>
        </h2>
        <Ticker className="mt-12 pb-1">
          {solutions.map((item) => {
            const Icon = solutionIcons[item.preview];
            return (
              <span key={item.slug} className="flex h-[67px] items-center gap-3 whitespace-nowrap pr-20 text-xl font-semibold">
                <Icon aria-hidden="true" className="size-8" strokeWidth={1.5} />{item.title}
              </span>
            );
          })}
        </Ticker>
      </div>
    </section>
  );
}
