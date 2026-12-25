import { Bell, CalendarCheck, IndianRupee, LayoutDashboard, MessageSquareText, Package, Users } from "lucide-react";
import { MockPhone, MockToast, MockWindow } from "@/components/ui/mock";
import { Stage } from "@/components/ui/stage";

const bars = [38, 52, 45, 66, 58, 81, 94];
const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

function Figures({ compact }: { compact?: boolean }) {
  const items = [
    { label: "Sales today", value: "₹18,460", note: "42 bills" },
    { label: "New enquiries", value: "9", note: "3 need a reply" },
    { label: "Appointments", value: "14", note: "Next at 4:30 pm" },
  ];
  return (
    <div className={`grid gap-3 ${compact ? "grid-cols-2" : "grid-cols-3"}`}>
      {items.slice(0, compact ? 2 : 3).map((item) => (
        <div key={item.label} className="rounded-xl border border-line bg-white/[0.035] p-3.5">
          <p className="text-[12px] text-mist">{item.label}</p>
          <p className="mt-1 text-[22px] font-bold leading-none tracking-tight">{item.value}</p>
          <p className="mt-2 text-[11px] text-mist">{item.note}</p>
        </div>
      ))}
    </div>
  );
}

function SalesChart({ height }: { height: number }) {
  return (
    <div className="rounded-xl border border-line bg-white/[0.035] p-3.5">
      <p className="text-[13px] font-semibold">Sales this week</p>
      <div className="mt-3 flex items-end gap-2.5" style={{ height }}>
        {bars.map((bar, index) => (
          <div key={days[index]} className="flex h-full flex-1 flex-col justify-end">
            <div
              className={`grow rounded-t-md ${index === 6 ? "bg-linear-to-b from-violet-lit to-violet" : "bg-linear-to-b from-blue-lit to-blue"}`}
              style={{ flexGrow: 0, height: `${bar}%`, animationDelay: `${index * 70}ms` }}
            />
          </div>
        ))}
      </div>
      <div className="mt-2 flex gap-2.5 text-center text-[10.5px] text-mist">
        {days.map((day) => (
          <span key={day} className="flex-1">{day}</span>
        ))}
      </div>
    </div>
  );
}

function Dashboard({ className }: { className: string }) {
  const menu = [LayoutDashboard, IndianRupee, Package, Users, CalendarCheck];
  const orders = [
    ["School website", "In design", "bg-violet"],
    ["Clinic bookings", "Testing", "bg-cyan"],
    ["Billing software", "Live", "bg-ok"],
  ];
  return (
    <MockWindow title="Business dashboard" className={className}>
      <div className="flex h-full">
        <div className="flex w-14 shrink-0 flex-col items-center gap-2 border-r border-line py-4">
          {menu.map((Icon, index) => (
            <span key={index} className={`grid size-9 place-items-center rounded-lg ${index === 0 ? "bg-blue text-white" : "text-mist"}`}>
              <Icon className="size-[18px]" strokeWidth={1.8} />
            </span>
          ))}
        </div>
        <div className="flex-1 p-4.5">
          <p className="text-[17px] font-semibold tracking-tight">Good afternoon</p>
          <div className="mt-3.5"><Figures /></div>
          <div className="mt-3 grid grid-cols-[1.45fr_1fr] gap-3">
            <SalesChart height={122} />
            <div className="rounded-xl border border-line bg-white/[0.035] p-3.5">
              <p className="text-[13px] font-semibold">Projects</p>
              <ul className="mt-3 space-y-3.5">
                {orders.map(([name, state, color]) => (
                  <li key={name} className="text-[12px]">
                    <span className="block font-medium">{name}</span>
                    <span className="mt-1 flex items-center gap-1.5 text-mist">
                      <span className={`size-1.5 rounded-full ${color}`} />
                      {state}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </MockWindow>
  );
}

function WebsitePreview({ className }: { className: string }) {
  return (
    <MockWindow light title="sunrise-dental.example" className={className}>
      <div className="flex items-center justify-between px-5 py-3 text-[11px] font-medium text-slate-600">
        <span className="text-[14px] font-bold text-slate-900">Sunrise Dental</span>
        <span className="flex items-center gap-4">
          <span>Treatments</span><span>Doctors</span>
          <span className="rounded-full bg-teal-700 px-3 py-1.5 text-white">Book a visit</span>
        </span>
      </div>
      <div className="mx-4 flex h-44 overflow-hidden rounded-xl bg-teal-900 text-white">
        <div className="p-6">
          <p className="w-52 text-[24px] font-bold leading-[1.1] tracking-tight">Gentle dental care, close to home</p>
        </div>
        <svg viewBox="0 0 200 176" className="ml-auto h-full" aria-hidden="true">
          <circle cx="130" cy="100" r="92" fill="#0f766e" />
          <circle cx="150" cy="110" r="62" fill="#5eead4" opacity=".55" />
          <path d="M118 72c12-10 20 0 30 0s20-10 31 1c12 13 1 34-3 46-4 11-4 30-12 30-9 0-6-24-16-24s-7 24-16 24c-8 0-8-19-12-30-4-12-14-34-2-47Z" fill="#fff" />
        </svg>
      </div>
    </MockWindow>
  );
}

function PhoneApp({ className }: { className: string }) {
  const slots = ["10:00", "10:30", "11:00", "4:30", "5:00", "5:30"];
  return (
    <MockPhone className={className}>
      <div className="flex h-full flex-col bg-[#f4f6fd] px-3.5 pb-3.5 pt-8 text-slate-900">
        <p className="text-[11px] text-slate-500">Appointment with</p>
        <p className="text-[17px] font-bold leading-tight tracking-tight">Dr. A. Verma</p>
        <div className="mt-3 flex gap-1.5">
          {["Mon 12", "Tue 13", "Wed 14"].map((day, index) => (
            <span key={day} className={`flex-1 rounded-xl py-2 text-center text-[11px] font-semibold ${index === 1 ? "bg-blue text-white" : "bg-white text-slate-600"}`}>
              {day.split(" ")[0]}
              <span className="block text-[15px]">{day.split(" ")[1]}</span>
            </span>
          ))}
        </div>
        <p className="mt-4 text-[12px] font-semibold">Choose a time</p>
        <div className="mt-2 grid grid-cols-2 gap-1.5">
          {slots.map((slot, index) => (
            <span key={slot} className={`rounded-lg border py-2 text-center text-[12px] font-medium ${index === 3 ? "border-blue bg-blue/10 text-blue" : "border-slate-200 bg-white"}`}>
              {slot}
            </span>
          ))}
        </div>
        <span className="mt-auto rounded-xl bg-blue py-3 text-center text-[13px] font-semibold text-white">Request 4:30 pm</span>
      </div>
    </MockPhone>
  );
}

const enquiryToast = (className: string) => (
  <MockToast
    className={className}
    icon={<MessageSquareText className="size-[18px] text-cyan" />}
    title="New enquiry"
    text="Coaching institute, needs a website"
  />
);

/** The hero picture: one business seen as a dashboard, a website and an app at the same time. */
export function HeroVisual() {
  return (
    <div role="img" aria-label="Sample screens: a business dashboard, a clinic website and an appointment app.">
      <Stage width={840} height={640} className="hidden sm:block">
        <WebsitePreview className="absolute left-[352px] top-0 h-[290px] w-[488px]" />
        <Dashboard className="absolute left-0 top-[132px] h-[414px] w-[650px]" />
        <PhoneApp className="float absolute left-[606px] top-[208px] h-[424px] w-[216px]" />
        {enquiryToast("float-late absolute left-[56px] top-[536px]")}
        <MockToast
          className="float-late absolute left-[118px] top-[84px]"
          icon={<Bell className="size-[18px] text-violet-lit" />}
          title="Payment received"
          text="₹4,200 from table 6"
        />
      </Stage>
      <Stage width={400} height={452} className="sm:hidden">
        <MockWindow title="Business dashboard" className="absolute left-0 top-0 h-[350px] w-[372px]">
          <div className="space-y-3 p-4">
            <Figures compact />
            <SalesChart height={128} />
          </div>
        </MockWindow>
        <PhoneApp className="float absolute left-[212px] top-[78px] h-[368px] w-[186px]" />
        {enquiryToast("float-late absolute left-[2px] top-[372px] pr-3! max-w-[238px] whitespace-normal!")}
      </Stage>
    </div>
  );
}
