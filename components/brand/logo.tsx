import { useId } from "react";
import { company } from "@/config/company";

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
          <stop stopColor="#1F6BFF" />
          <stop offset="1" stopColor="#58DDF8" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" fill={`url(#${id}g)`} mask={`url(#${id}m)`} />
    </svg>
  );
}

/** Mark, name and tagline, drawn at the header's logo size. */
export function Logo() {
  return (
    <span className="inline-flex items-center gap-2">
      <Mark className="h-[33px] w-auto shrink-0" />
      <span className="block leading-none">
        <span className="block whitespace-nowrap text-[17px]"><span className="font-extrabold">BSB</span> <span className="font-medium">Technologies</span></span>
        <span className="mt-1 block whitespace-nowrap border-t border-white/60 pt-1 text-[9px] font-medium tracking-[0.09em]">{company.tagline}</span>
      </span>
    </span>
  );
}
