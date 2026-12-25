import { reasons } from "@/data/content";

const path = [
  { when: "To start", what: "₹0", note: "No upfront development fee" },
  { when: "Before work", what: "Agreed in writing", note: "Scope, price and milestones" },
  { when: "As work progresses", what: "By milestone", note: "You know what each one covers" },
];

export function Why() {
  return (
    <div className="grid gap-x-16 gap-y-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
      <div className="reveal relative overflow-hidden rounded-3xl bg-[linear-gradient(150deg,#2b63f6,#5a45e0_62%,#7a4fe8)] p-7 text-white sm:p-10">
        <svg viewBox="0 0 64 64" aria-hidden="true" className="absolute -right-10 -top-14 w-72 opacity-20">
          <path d="M64 18.75H27a6.625 6.625 0 0 0 0 13.25H34a6.625 6.625 0 0 1 0 13.25H0" fill="none" stroke="#fff" strokeWidth="7" />
        </svg>
        <p className="text-[clamp(5rem,3rem+8vw,8.5rem)] font-extrabold leading-[0.9] tracking-[-0.06em]">₹0</p>
        <h3 className="title-md mt-4">Upfront development fee</h3>
        <p className="mt-3 max-w-md leading-relaxed text-white/90">
          Start the conversation and the planning without paying a development fee first. It isn&apos;t a free project:
          here&apos;s how payment works.
        </p>
        <dl className="relative mt-8">
          {path.map((step) => (
            <div key={step.when} className="grid grid-cols-[7.5rem_1fr] gap-4 border-t border-white/25 py-3.5">
              <dt className="text-white/85">{step.when}</dt>
              <dd className="font-semibold">
                {step.what}
                <span className="block font-normal text-white/85">{step.note}</span>
              </dd>
            </div>
          ))}
        </dl>
        <p className="relative mt-3 text-sm leading-relaxed text-white/85">
          Hosting, domain and third-party charges are separate, and discussed before work begins.
        </p>
      </div>
      <dl className="grid content-center gap-x-10 sm:grid-cols-2">
        {reasons.map((reason) => (
          <div key={reason.title} className="reveal border-t border-line py-5">
            <dt className="text-lg font-semibold tracking-tight">{reason.title}</dt>
            <dd className="mt-1.5 leading-relaxed text-mist">{reason.text}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
