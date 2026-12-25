import { useId } from "react";

/** The BSB mark: a B whose inner channel is an S, so the letters read B, S, B in one shape. */
export const MARK_BODY =
  "M10 14a6 6 0 0 1 6-6H41a12.5 12.5 0 0 1 4.9 24A12.5 12.5 0 0 1 41.5 56H16a6 6 0 0 1-6-6Z";
export const MARK_CHANNEL = "M64 18.75H27a6.625 6.625 0 0 0 0 13.25H34a6.625 6.625 0 0 1 0 13.25H0";

export function Mark({ className }: { className?: string }) {
  const id = useId();
  return (
    <svg viewBox="8 6 48 52" className={className} aria-hidden="true">
      <defs>
        <mask id={`${id}m`}>
          <path d={MARK_BODY} fill="#fff" />
          <path d={MARK_CHANNEL} fill="none" stroke="#000" strokeWidth="5" />
        </mask>
        <linearGradient id={`${id}g`} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#4B86FF" />
          <stop offset="1" stopColor="#9A72FF" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" fill={`url(#${id}g)`} mask={`url(#${id}m)`} />
    </svg>
  );
}

export function Logo() {
  return (
    <span className="inline-flex items-center gap-2.5">
      <Mark className="h-8 w-auto shrink-0" />
      <span className="text-[1.12rem] leading-none tracking-[-0.03em]">
        <span className="font-extrabold">BSB</span> <span className="ml-[0.08em] font-medium">Technologies</span>
      </span>
    </span>
  );
}
