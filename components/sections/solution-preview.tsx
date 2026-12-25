import { Bell, CalendarClock, Check, Clock, GitBranch, IndianRupee, MessageCircle, Plus, ScanBarcode, TableProperties } from "lucide-react";
import { DemoPreview } from "@/components/demos";
import { Picture } from "@/components/ui/picture";
import { Stage } from "@/components/ui/stage";
import type { Solution } from "@/data/solutions";

const W = 1000;
const H = 600;

/** A restaurant website, drawn as a customer would see it. */
function Website() {
  return (
    <div className="flex h-full flex-col bg-[#05070d] text-white">
      <div className="flex h-10 items-center gap-2 bg-[#141a28] px-4"><span className="size-3 rounded-full bg-white/20" /><span className="size-3 rounded-full bg-white/20" /><span className="size-3 rounded-full bg-white/20" /><span className="ml-5 rounded-md bg-white/8 px-24 py-1 text-[12px] text-white/60">riverside-kitchen.example</span></div>
      <div className="relative flex-1 overflow-hidden">
        <Picture name="hospitality" alt="" sizes="700px" className="absolute -right-16 -top-16 w-[820px] max-w-none" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,#05070d_26%,transparent_66%),linear-gradient(0deg,#05070d,transparent_34%)]" />
        <div className="relative flex items-center gap-9 px-12 py-7 text-[14px] text-white/80"><span className="mr-auto text-[21px] font-bold tracking-tight text-white">Riverside Kitchen</span><span>Menu</span><span>Events</span><span>Find us</span><span className="rounded-full border border-white/40 px-5 py-2 font-semibold text-white">Reserve</span></div>
        <div className="relative px-12 pt-14">
          <p className="w-[480px] text-[62px] font-semibold leading-[0.98] tracking-[-0.045em]">Dinner worth crossing town for.</p>
          <p className="mt-5 w-[380px] text-[16px] leading-relaxed text-white/75">Awadhi classics and wood-fired bread, served from 6 pm every evening.</p>
          <div className="mt-8 flex w-[600px] overflow-hidden rounded-xl bg-white text-[14px] text-slate-900">
            {[["Date", "Fri, 9 Jan"], ["Time", "8:00 pm"], ["Guests", "4 people"]].map(([label, value]) => <span key={label} className="flex-1 border-r border-slate-200 px-5 py-3.5"><span className="block text-[12px] text-slate-500">{label}</span><span className="font-semibold">{value}</span></span>)}
            <span className="grid place-items-center bg-blue px-7 font-semibold text-white">Find a table</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function Billing() {
  const lines = [["LED panel 18 W", "12", "₹480", "₹5,760"], ["Copper wire 90 m", "3", "₹1,850", "₹5,550"], ["Modular switch set", "20", "₹145", "₹2,900"], ["Ceiling fan 48 in", "4", "₹2,470", "₹9,880"]];
  const stock = [["LED panel 18 W", 68, "148 left"], ["Copper wire 90 m", 22, "9 left"], ["Modular switch set", 84, "310 left"], ["Ceiling fan 48 in", 12, "6 left"], ["Extension board", 55, "72 left"]] as const;
  return (
    <div className="grid h-full grid-cols-[1.5fr_1fr] bg-[#060c1b] text-[14px] text-fg">
      <div className="p-8">
        <p className="flex items-center justify-between text-[24px] font-semibold tracking-tight">New invoice<span className="flex items-center gap-2 rounded-lg border border-line-strong px-3.5 py-2 text-[13px] font-medium tracking-normal text-mist"><ScanBarcode className="size-4" />Scan item</span></p>
        <p className="mt-1.5 text-mist">INV-2042 for Sample Traders</p>
        <div className="mt-7 grid grid-cols-[1fr_56px_84px_90px] gap-3 border-b border-line-strong pb-3 text-[13px] text-mist"><span>Item</span><span className="text-right">Qty</span><span className="text-right">Rate</span><span className="text-right">Amount</span></div>
        {lines.map(([name, qty, rate, amount]) => <div key={name} className="grid grid-cols-[1fr_56px_84px_90px] gap-3 border-b border-line py-4 tabular-nums"><span className="font-medium">{name}</span><span className="text-right">{qty}</span><span className="text-right text-mist">{rate}</span><span className="text-right font-medium">{amount}</span></div>)}
        <p className="flex items-center gap-2 py-4 text-blue-lit"><Plus className="size-4" />Add item</p>
        <div className="mt-2 flex items-end justify-between"><span><span className="block text-[13px] text-mist">Total</span><span className="text-[38px] font-semibold leading-none tracking-tight">₹24,090</span></span><span className="rounded-lg bg-blue px-6 py-3.5 font-semibold">Save and print</span></div>
      </div>
      <div className="border-l border-line bg-white/[0.025] p-8">
        <p className="text-[18px] font-semibold tracking-tight">Stock after this sale</p>
        {stock.map(([name, level, left]) => <div key={name} className="mt-6"><p className="flex justify-between"><span>{name}</span><span className={level < 25 ? "font-semibold text-amber-300" : "text-mist"}>{left}</span></p><span className="mt-2.5 block h-1.5 rounded-full bg-white/10"><span className={`block h-full rounded-full ${level < 25 ? "bg-amber-300" : "bg-linear-to-r from-blue to-cyan"}`} style={{ width: `${level}%` }} /></span></div>)}
        <p className="mt-9 rounded-lg border border-amber-300/30 bg-amber-300/10 p-4 leading-snug text-amber-200">Two items are below their reorder level.</p>
      </div>
    </div>
  );
}

function Automation() {
  const node = "absolute w-[232px] rounded-xl border bg-[#0a1430] p-4 text-[13.5px] leading-snug";
  const steps = [
    { x: 60, y: 226, icon: CalendarClock, title: "Every day, 9:00 am", text: "Check fees due this week", tone: "border-cyan/60" },
    { x: 382, y: 226, icon: GitBranch, title: "Fee still pending?", text: "Look up each student", tone: "border-line-strong" },
    { x: 704, y: 90, icon: MessageCircle, title: "Send reminder", text: "WhatsApp message to parent", tone: "border-blue-lit/60" },
    { x: 704, y: 362, icon: TableProperties, title: "Update register", text: "Mark as paid, add receipt", tone: "border-line-strong" },
  ];
  return (
    <div className="relative h-full bg-[#050a18] bg-[radial-gradient(rgb(142_180_255/0.16)_1px,transparent_1px)] bg-size-[24px_24px] text-fg">
      <p className="absolute left-[60px] top-9 text-[24px] font-semibold tracking-tight">Fee reminder workflow</p>
      <span className="absolute right-[64px] top-9 flex items-center gap-2 rounded-full bg-ok/15 px-4 py-2 text-[13px] font-semibold text-ok"><Check className="size-4" />Running</span>
      <svg viewBox="0 0 1000 600" className="absolute inset-0" fill="none" strokeWidth="2">
        <path d="M292 266h90" stroke="#f56bfa" /><path d="M614 266c50 0 40-136 90-136" stroke="#0071b2" /><path d="M614 266c50 0 40 136 90 136" stroke="#8eb4ff" strokeOpacity=".4" />
        {[[292, 266], [382, 266], [614, 266], [704, 130], [704, 402]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r="5" fill="#050a18" stroke="#40acf4" />)}
      </svg>
      <span className="absolute left-[634px] top-[176px] text-[13px] font-semibold text-blue-lit">Yes</span><span className="absolute left-[634px] top-[340px] text-[13px] font-semibold text-mist">No</span>
      {steps.map(({ x, y, icon: Icon, title, text, tone }) => <div key={title} className={`${node} ${tone}`} style={{ left: x, top: y }}><p className="flex items-center gap-2.5 font-semibold"><Icon className="size-[18px] text-cyan" />{title}</p><p className="mt-1 text-mist">{text}</p></div>)}
      <div className="absolute bottom-10 left-[60px] flex gap-10 text-[13.5px]">
        {[[Bell, "38 reminders sent this week"], [IndianRupee, "₹96,400 collected after reminders"], [Clock, "Last run 9:00 am"]].map(([Icon, text]) => { const I = Icon as typeof Bell; return <span key={text as string} className="flex items-center gap-2.5 text-mist"><I className="size-4 text-blue-lit" />{text as string}</span>; })}
      </div>
    </div>
  );
}

export function SolutionPreview({ name, title, short = false }: { name: Solution["preview"]; title: string; short?: boolean }) {
  const own = { website: Website, billing: Billing, automation: Automation }[name as string];
  const Own = own;
  return (
    <div role="img" aria-label={`Sample ${title.toLowerCase()} interface`} className="overflow-hidden rounded-t-xl border border-b-0 border-white/20 bg-night shadow-[0_-20px_110px_-30px_rgb(0_113_178/0.75)]">
      {Own ? <Stage width={W} height={H}><div className="h-full"><Own /></div></Stage> : <DemoPreview name={name === "custom" ? "analytics" : (name as "school")} height={short ? 480 : 560} />}
    </div>
  );
}
