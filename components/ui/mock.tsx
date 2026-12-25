/** Small building blocks for the drawn software previews. All content is invented sample data. */

export function MockWindow({
  title,
  className = "",
  light = false,
  children,
}: {
  title: string;
  className?: string;
  light?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div
      className={`flex flex-col overflow-hidden rounded-2xl border shadow-[0_40px_80px_-30px_rgb(0_0_0/0.85)] ${
        light ? "border-white/30 bg-white text-slate-900" : "border-line-strong bg-[#0c1429] text-fg"
      } ${className}`}
    >
      <div className={`flex h-9 shrink-0 items-center gap-1.5 border-b px-3.5 ${light ? "border-slate-200 bg-slate-100" : "border-line bg-white/[0.03]"}`}>
        {[0, 1, 2].map((dot) => (
          <span key={dot} className={`size-2.5 rounded-full ${light ? "bg-slate-300" : "bg-white/15"}`} />
        ))}
        <span className={`ml-3 truncate text-[11px] ${light ? "text-slate-500" : "text-mist"}`}>{title}</span>
      </div>
      <div className="min-h-0 flex-1">{children}</div>
    </div>
  );
}

export function MockPhone({ className = "", children }: { className?: string; children: React.ReactNode }) {
  return (
    <div className={`rounded-[2.1rem] border border-white/25 bg-[#05070f] p-2 shadow-[0_40px_80px_-24px_rgb(0_0_0/0.9)] ${className}`}>
      <div className="relative h-full overflow-hidden rounded-[1.65rem]">
        {children}
        <span className="absolute left-1/2 top-2 size-2.5 -translate-x-1/2 rounded-full bg-black/70" />
      </div>
    </div>
  );
}

export function MockToast({
  icon,
  title,
  text,
  className = "",
}: {
  icon: React.ReactNode;
  title: string;
  text: string;
  className?: string;
}) {
  return (
    <div className={`flex items-center gap-3 whitespace-nowrap rounded-2xl border border-white/20 bg-[#1a2648]/95 py-3 pl-3 pr-5 text-fg shadow-[0_24px_50px_-18px_rgb(0_0_0/0.9)] ${className}`}>
      <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-white/10">{icon}</span>
      <span>
        <span className="block text-[13px] font-semibold leading-tight">{title}</span>
        <span className="mt-0.5 block text-[12px] leading-tight text-mist">{text}</span>
      </span>
    </div>
  );
}
