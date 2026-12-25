import { Bell, CalendarCheck, ChartNoAxesColumn, FileText, LayoutDashboard, MessageSquareText, Package, Search, Settings, Users } from "lucide-react";
import { Mark } from "@/components/brand/logo";
import { MockPhone, MockToast } from "@/components/ui/mock";
import { Stage } from "@/components/ui/stage";

const nav = [
  [LayoutDashboard, "Overview"], [Users, "Customers"], [CalendarCheck, "Appointments"], [Package, "Inventory"],
  [FileText, "Billing"], [ChartNoAxesColumn, "Reports"], [Settings, "Settings"],
] as const;
const figures = [["Revenue this month", "₹4,86,200", "Up from ₹4,31,900"], ["Orders", "312", "18 waiting to ship"], ["Appointments", "64", "Next at 4:30 pm"], ["Enquiries", "27", "5 need a reply"]];
const rows = [
  ["INV-2041", "Rahul Stores", "Billing", "₹12,480", "Paid", "bg-ok/15 text-ok"],
  ["INV-2040", "Meena Clinic", "Appointments", "₹8,900", "Due today", "bg-amber-400/15 text-amber-300"],
  ["INV-2039", "Bright Academy", "Admissions", "₹24,000", "Paid", "bg-ok/15 text-ok"],
  ["INV-2038", "Corner Medical", "Inventory", "₹6,150", "Sent", "bg-blue/25 text-blue-lit"],
];
const panel = "rounded-xl border border-line bg-white/[0.03]";
const line = "M0 150C40 146 60 118 100 122s56 30 98 14 48-62 92-58 50 34 92 20 46-58 88-62 52 18 90 8 40-34 80-38";

function Console({ width, height, compact = false }: { width: number; height: number; compact?: boolean }) {
  return (
    <div className="flex overflow-hidden rounded-2xl border border-white/20 bg-[#060c1b] text-fg shadow-[0_-30px_120px_-20px_rgb(0_113_178/0.55),0_60px_120px_-30px_#000]" style={{ width, height }}>
      {!compact && (
        <div className="flex w-[214px] shrink-0 flex-col border-r border-line p-4">
          <p className="flex items-center gap-2.5 px-2 pb-6 pt-1 text-[15px] font-bold"><Mark className="h-6 w-auto" />Workspace</p>
          {nav.map(([Icon, label], index) => (
            <span key={label} className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-[13.5px] font-medium ${index === 0 ? "bg-blue text-white" : "text-mist"}`}>
              <Icon className="size-[17px]" strokeWidth={1.8} />{label}
            </span>
          ))}
          <span className={`${panel} mt-auto p-3.5 text-[12px] leading-snug text-mist`}>Sample data. This is a design concept.</span>
        </div>
      )}
      <div className="min-w-0 flex-1 p-6">
        <div className="flex items-center gap-4">
          <p className="text-[22px] font-semibold tracking-tight">Business overview</p>
          {!compact && <span className="ml-auto flex w-60 items-center gap-2 rounded-lg border border-line px-3 py-2 text-[13px] text-mist"><Search className="size-4" />Search anything</span>}
          <span className={`grid size-9 place-items-center rounded-lg border border-line ${compact ? "ml-auto" : ""}`}><Bell className="size-4" /></span>
        </div>
        <div className={`mt-5 grid gap-3.5 ${compact ? "grid-cols-2" : "grid-cols-4"}`}>
          {figures.slice(0, compact ? 2 : 4).map(([label, value, note]) => (
            <div key={label} className={`${panel} p-4`}>
              <p className="text-[12.5px] text-mist">{label}</p>
              <p className="mt-1.5 text-[25px] font-semibold leading-none tracking-tight">{value}</p>
              <p className="mt-2.5 text-[12px] text-mist">{note}</p>
            </div>
          ))}
        </div>
        <div className={`mt-3.5 grid gap-3.5 ${compact ? "" : "grid-cols-[1.75fr_1fr]"}`}>
          <div className={`${panel} p-4`}>
            <p className="flex justify-between text-[14px] font-semibold">Revenue<span className="font-normal text-mist">Last 8 weeks</span></p>
            <svg viewBox="0 0 640 190" className="mt-3 w-full">
              <defs><linearGradient id="hero-area" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#0071b2" stopOpacity=".5" /><stop offset="1" stopColor="#0071b2" stopOpacity="0" /></linearGradient></defs>
              {[20, 70, 120, 170].map((y) => <path key={y} d={`M0 ${y}h640`} stroke="#8eb4ff" strokeOpacity=".12" />)}
              <path d={`${line}V190H0Z`} fill="url(#hero-area)" />
              <path d={line} pathLength="1" className="draw" fill="none" stroke="#f56bfa" strokeWidth="2.5" strokeLinecap="round" />
              <circle cx="640" cy="4" r="5" fill="#eef3ff" />
            </svg>
          </div>
          {!compact && (
            <div className={`${panel} p-4`}>
              <p className="text-[14px] font-semibold">Orders by branch</p>
              {[["Main branch", 82], ["Station road", 61], ["Online store", 47], ["Wholesale", 33]].map(([name, value]) => (
                <div key={name} className="mt-4 text-[13px]"><p className="flex justify-between"><span>{name}</span><span className="tabular-nums text-mist">{value}</span></p><span className="mt-2 block h-1.5 rounded-full bg-white/10"><span className="block h-full rounded-full bg-linear-to-r from-blue to-cyan" style={{ width: `${value}%` }} /></span></div>
              ))}
            </div>
          )}
        </div>
        <div className={`${panel} mt-3.5 px-4 pb-2 pt-3.5`}>
          <p className="pb-2 text-[14px] font-semibold">Recent invoices</p>
          {rows.map(([id, name, kind, amount, state, tone]) => (
            <div key={id} className={`grid items-center gap-3 border-t border-line py-3 text-[13px] ${compact ? "grid-cols-[1fr_auto_auto]" : "grid-cols-[100px_1.3fr_1fr_110px_96px]"}`}>
              {!compact && <span className="tabular-nums text-mist">{id}</span>}
              <span className="font-medium">{name}</span>
              {!compact && <span className="text-mist">{kind}</span>}
              <span className="tabular-nums">{amount}</span>
              <span className={`justify-self-end rounded-md px-2.5 py-1 text-[12px] font-semibold ${tone}`}>{state}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function PhoneApp({ className }: { className: string }) {
  return (
    <MockPhone className={className}>
      <div className="flex h-full flex-col bg-[#eef3fd] px-4 pb-4 pt-10 text-slate-900">
        <p className="text-[12px] text-slate-500">Appointment with</p>
        <p className="text-[20px] font-bold leading-tight tracking-tight">Dr. A. Verma</p>
        <div className="mt-4 flex gap-2">
          {[["Mon", "12"], ["Tue", "13"], ["Wed", "14"]].map(([day, date], index) => (
            <span key={day} className={`flex-1 rounded-xl py-2.5 text-center text-[12px] font-semibold ${index === 1 ? "bg-blue text-white" : "bg-white text-slate-600"}`}>{day}<span className="block text-[17px]">{date}</span></span>
          ))}
        </div>
        <p className="mt-5 text-[13px] font-semibold">Choose a time</p>
        <div className="mt-2.5 grid grid-cols-2 gap-2">
          {["10:00", "10:30", "11:00", "4:30", "5:00", "5:30"].map((slot, index) => <span key={slot} className={`rounded-lg border py-2.5 text-center text-[13px] font-medium ${index === 3 ? "border-blue bg-blue/10 text-blue" : "border-slate-200 bg-white"}`}>{slot}</span>)}
        </div>
        <span className="mt-auto rounded-xl bg-blue py-3.5 text-center text-[14px] font-semibold text-white">Request 4:30 pm</span>
      </div>
    </MockPhone>
  );
}

export function HeroConsole() {
  return (
    <div role="img" aria-label="Sample business software: a dashboard with revenue, orders and invoices, and an appointment app on a phone.">
      <Stage width={1320} height={760} className="hidden md:block">
        <div className="absolute left-[40px] top-[10px]"><Console width={1180} height={740} /></div>
        <PhoneApp className="float absolute left-[1064px] top-[236px] h-[500px] w-[250px]" />
        <MockToast className="float-late absolute left-0 top-[560px]" icon={<MessageSquareText className="size-[18px] text-cyan" />} title="New enquiry" text="Coaching institute, needs a website" />
      </Stage>
      <Stage width={460} height={560} className="md:hidden">
        <Console width={440} height={550} compact />
        <PhoneApp className="float absolute left-[262px] top-[196px] h-[366px] w-[196px] [&_*]:tracking-tight" />
      </Stage>
    </div>
  );
}
