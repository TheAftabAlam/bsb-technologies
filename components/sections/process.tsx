import { processSteps } from "@/data/content";

/**
 * Seven steps along the S-shaped channel from the logo.
 * On large screens the path runs left to right, turns, and comes back; on phones it is one line.
 */
export function Process() {
  return (
    <div className="relative">
      <svg
        viewBox="0 0 1200 460"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="absolute inset-x-0 top-[22px] hidden h-1/2 w-full overflow-visible lg:block"
      >
        <defs>
          <linearGradient id="process-line" x1="0" x2="1">
            <stop stopColor="#4b86ff" />
            <stop offset="1" stopColor="#9a72ff" />
          </linearGradient>
        </defs>
        <path d="M0 0H1100a100 230 0 0 1 0 460H320" fill="none" stroke="url(#process-line)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
      </svg>
      <ol className="relative grid gap-y-0 lg:grid-cols-4 lg:grid-rows-2 lg:gap-x-8">
        {processSteps.map((step, index) => (
          <li
            key={step.title}
            className={`relative pb-9 pl-16 last:pb-0 lg:pb-14 lg:pl-0 lg:pr-4 lg:last:pb-14 ${
              ["", "", "", "", "lg:col-start-4 lg:row-start-2", "lg:col-start-3 lg:row-start-2", "lg:col-start-2 lg:row-start-2"][index]
            }`}
          >
            {index < processSteps.length - 1 && (
              <span aria-hidden="true" className="absolute left-[21px] top-11 h-full w-0.5 bg-linear-to-b from-blue to-violet lg:hidden" />
            )}
            <span aria-hidden="true" className="absolute left-0 top-0 grid size-11 place-items-center rounded-xl border border-line-strong bg-raised text-lg font-bold lg:relative">
              {index + 1}
            </span>
            <h3 className="pt-1.5 text-xl font-semibold lg:mt-5 lg:pt-0">{step.title}</h3>
            <p className="mt-2 max-w-sm leading-relaxed text-mist">{step.text}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
