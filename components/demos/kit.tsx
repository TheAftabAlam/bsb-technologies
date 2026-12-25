"use client";

/** Shared controls for the demos. */

export function DemoTabs<T extends string>({
  items,
  value,
  onChange,
  label,
  activeClass,
}: {
  items: readonly { id: T; label: string; badge?: number }[];
  value: T;
  onChange: (id: T) => void;
  label: string;
  activeClass: string;
}) {
  return (
    <div role="group" aria-label={label} className="demo-scroll flex gap-1 overflow-x-auto p-1 @3xl:flex-col @3xl:overflow-visible">
      {items.map((item) => (
        <button
          key={item.id}
          type="button"
          aria-pressed={value === item.id}
          onClick={() => onChange(item.id)}
          className={`flex min-h-10 shrink-0 items-center justify-between gap-3 rounded-lg px-3 text-left font-medium transition-colors ${
            value === item.id ? activeClass : "text-slate-600 hover:bg-slate-200/70"
          }`}
        >
          {item.label}
          {item.badge ? <span className="rounded-md bg-rose-600 px-1.5 text-xs font-bold leading-5 text-white">{item.badge}</span> : null}
        </button>
      ))}
    </div>
  );
}

export function Stat({ label, value, note, className = "border-slate-200" }: { label: string; value: string; note?: string; className?: string }) {
  return (
    <div className={`rounded-xl border p-4 ${className}`}>
      <p className="text-[0.8rem] opacity-75">{label}</p>
      <p className="mt-1 text-2xl font-bold leading-tight tracking-tight">{value}</p>
      {note && <p className="mt-1 text-[0.8rem] opacity-75">{note}</p>}
    </div>
  );
}

export const rupees = (value: number) => `₹${value.toLocaleString("en-IN")}`;
