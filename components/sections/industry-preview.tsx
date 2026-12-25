import { AlarmClock, Backpack, Bed, Bell, BedDouble, Check, CupSoda, FileImage, Gift, Lamp, MessageCircle, Shirt, Stethoscope } from "lucide-react";
import { MockPhone, MockToast, MockWindow } from "@/components/ui/mock";
import { Stage } from "@/components/ui/stage";
import type { Industry } from "@/data/industries";

const W = 600;
const H = 440;
const label = "text-[12px] text-slate-500";

function School() {
  const classes = [["Class 6", 94], ["Class 7", 88], ["Class 8", 97], ["Class 9", 91], ["Class 10", 85]] as const;
  return (
    <>
      <MockWindow light title="Attendance today" className="absolute left-0 top-0 h-[340px] w-[408px]">
        <div className="p-5">
          <p className="text-[30px] font-bold leading-none tracking-tight">412 <span className="text-[14px] font-medium text-slate-500">of 451 present</span></p>
          <ul className="mt-5 space-y-3.5">
            {classes.map(([name, value]) => (
              <li key={name} className="grid grid-cols-[64px_1fr_38px] items-center gap-3 text-[13px] font-medium">
                {name}
                <span className="h-2.5 overflow-hidden rounded-full bg-indigo-100"><span className="block h-full rounded-full bg-indigo-600" style={{ width: `${value}%` }} /></span>
                <span className="text-right tabular-nums">{value}%</span>
              </li>
            ))}
          </ul>
          <p className="mt-6 rounded-lg bg-amber-100 px-3 py-2.5 text-[12.5px] font-medium text-amber-900">Class 10-B attendance not marked yet</p>
        </div>
      </MockWindow>
      <MockPhone className="absolute left-[398px] top-[54px] h-[386px] w-[200px]">
        <div className="h-full bg-indigo-50 px-3.5 pt-8 text-slate-900">
          <p className={label}>Parent portal</p>
          <p className="text-[17px] font-bold tracking-tight">Anaya, Class 7-A</p>
          <div className="mt-3 rounded-xl bg-indigo-600 p-3 text-white">
            <p className="text-[11.5px] opacity-85">Fee due 10 April</p>
            <p className="text-[20px] font-bold leading-tight">₹3,200</p>
            <span className="mt-2 block rounded-lg bg-white py-1.5 text-center text-[12px] font-semibold text-indigo-700">Pay now</span>
          </div>
          {[["Homework", "Maths, exercise 4.2"], ["Notice", "Sports day on Friday"]].map(([a, b]) => (
            <div key={a} className="mt-2 rounded-xl bg-white p-2.5"><p className="text-[12px] font-semibold">{a}</p><p className="text-[11.5px] text-slate-500">{b}</p></div>
          ))}
        </div>
      </MockPhone>
    </>
  );
}

function Clinic() {
  const doctors = [["Dr. A. Verma", "General physician", "6 slots open", "bg-teal-600"], ["Dr. S. Rizvi", "Child specialist", "2 slots open", "bg-sky-600"], ["Dr. N. Tiwari", "Skin specialist", "Full today", "bg-slate-400"]];
  return (
    <>
      <MockWindow light title="Find a doctor" className="absolute left-0 top-[18px] h-[376px] w-[370px]">
        <ul className="space-y-3 p-4">
          {doctors.map(([name, role, open, color]) => (
            <li key={name} className="flex items-center gap-3.5 rounded-xl border border-slate-200 p-3.5">
              <span className={`grid size-14 place-items-center rounded-xl text-white ${color}`}><Stethoscope className="size-6" /></span>
              <span className="flex-1">
                <span className="block text-[15px] font-bold tracking-tight">{name}</span>
                <span className={label}>{role}</span>
                <span className="block text-[12px] font-semibold text-teal-700">{open}</span>
              </span>
            </li>
          ))}
        </ul>
      </MockWindow>
      <MockWindow light title="Front desk" className="absolute left-[316px] top-[96px] h-[318px] w-[284px]">
        <div className="p-4 text-[13px]">
          {[["9:30", "Rahul S.", "Completed", "bg-slate-100 text-slate-600"], ["10:00", "Meena D.", "With doctor", "bg-teal-100 text-teal-900"], ["10:30", "Imran K.", "Waiting", "bg-amber-100 text-amber-900"], ["11:00", "Open", "", ""], ["11:30", "Kavita P.", "Booked", "bg-sky-100 text-sky-900"]].map(([time, name, state, color]) => (
            <div key={time} className="flex items-center gap-3 border-b border-slate-100 py-3 last:border-0">
              <span className="w-10 tabular-nums text-slate-500">{time}</span>
              <span className={`flex-1 font-semibold ${state ? "" : "text-teal-700"}`}>{name}</span>
              {state && <span className={`rounded-md px-2 py-1 text-[11px] font-semibold ${color}`}>{state}</span>}
            </div>
          ))}
        </div>
      </MockWindow>
    </>
  );
}

function Pharmacy() {
  return (
    <>
      <MockWindow light title="Billing counter" className="absolute left-0 top-0 h-[372px] w-[372px]">
        <div className="flex h-full flex-col p-5 text-[13.5px]">
          <p className="rounded-lg border border-slate-300 px-3 py-2.5 text-slate-500">Search medicine or scan barcode</p>
          {[["Paracetamol 500 mg", "2", "₹36"], ["ORS sachet", "5", "₹105"], ["Cough syrup 100 ml", "1", "₹92"], ["Bandage roll", "1", "₹40"]].map(([name, qty, price]) => (
            <div key={name} className="grid grid-cols-[1fr_36px_52px] border-b border-slate-100 py-3 font-medium"><span>{name}</span><span className="text-slate-500">× {qty}</span><span className="text-right tabular-nums">{price}</span></div>
          ))}
          <div className="mt-auto flex items-center justify-between rounded-xl bg-emerald-700 px-4 py-3.5 text-white"><span className="text-[22px] font-bold">₹273</span><span className="font-semibold">Print bill</span></div>
        </div>
      </MockWindow>
      <MockWindow light title="Expiry tracking" className="absolute left-[360px] top-[40px] h-[214px] w-[240px]">
        <div className="p-4 text-[13px]">
          {[["Antacid gel", "18 days", "bg-rose-100 text-rose-900"], ["Vitamin C tablets", "41 days", "bg-amber-100 text-amber-900"], ["Eye drops 10 ml", "56 days", "bg-amber-100 text-amber-900"]].map(([a, b, c]) => (
            <div key={a} className="flex items-center justify-between border-b border-slate-100 py-3 last:border-0"><span className="font-medium">{a}</span><span className={`rounded-md px-2 py-1 text-[11.5px] font-semibold ${c}`}>{b}</span></div>
          ))}
        </div>
      </MockWindow>
      <MockToast className="absolute left-[366px] top-[276px]" icon={<FileImage className="size-[18px] text-cyan" />} title="Prescription uploaded" text="Delivery requested for 6 pm" />
      <MockToast className="absolute left-[366px] top-[350px]" icon={<Gift className="size-[18px] text-violet-lit" />} title="120 reward points" text="Regular customer" />
    </>
  );
}

function Restaurant() {
  const tables = [["1", "free"], ["2", "busy"], ["3", "busy"], ["4", "held"], ["5", "free"], ["6", "busy"], ["7", "free"], ["8", "held"], ["9", "free"]];
  const tone: Record<string, string> = { free: "border-2 border-dashed border-line-strong text-mist", busy: "bg-orange-400 text-orange-950", held: "bg-violet text-white" };
  const name: Record<string, string> = { free: "Open", busy: "Seated", held: "Reserved" };
  return (
    <>
      <MockWindow title="Tables, dinner service" className="absolute left-[162px] top-0 h-[368px] w-[438px]">
        <div className="grid grid-cols-3 gap-3.5 p-5 pl-16">
          {tables.map(([n, s]) => (
            <div key={n} className={`grid h-[88px] place-content-center rounded-2xl text-center ${tone[s]}`}>
              <span className="text-[24px] font-bold leading-none">{n}</span><span className="mt-1 text-[12px] font-medium">{name[s]}</span>
            </div>
          ))}
        </div>
      </MockWindow>
      <MockPhone className="absolute left-0 top-[30px] h-[408px] w-[212px]">
        <div className="flex h-full flex-col bg-[#fff8f0] px-3.5 pb-3.5 pt-8 text-stone-900">
          <p className="text-[19px] font-bold tracking-tight">Dinner menu</p>
          {[["Paneer tikka", "₹240", "#f97316"], ["Vegetable biryani", "₹210", "#eab308"], ["Dal makhani", "₹190", "#9a3412"], ["Phirni", "₹90", "#f5d0a9"]].map(([a, b, c]) => (
            <div key={a} className="mt-2.5 flex items-center gap-2.5 rounded-xl bg-white p-2">
              <svg viewBox="0 0 40 40" className="size-10"><circle cx="20" cy="20" r="19" fill="#e7e5e4" /><circle cx="20" cy="20" r="13" fill={c} /></svg>
              <span className="text-[12.5px] font-semibold leading-tight">{a}<span className="block font-medium text-stone-500">{b}</span></span>
            </div>
          ))}
          <span className="mt-auto rounded-xl bg-orange-700 py-2.5 text-center text-[13px] font-semibold text-white">Order for table 6</span>
        </div>
      </MockPhone>
      <MockToast className="absolute left-[330px] top-[374px]" icon={<BedDouble className="size-[18px] text-cyan" />} title="Room enquiry" text="Two nights, family of four" />
    </>
  );
}

function Retail() {
  const items = [["Cotton kurta", "₹899", 24, "#4f46e5", Shirt], ["Steel bottle", "₹349", 6, "#0e7490", CupSoda], ["Table lamp", "₹1,150", 13, "#b45309", Lamp], ["School bag", "₹780", 3, "#be123c", Backpack], ["Wall clock", "₹520", 19, "#15803d", AlarmClock], ["Bedsheet set", "₹1,299", 11, "#7e22ce", Bed]] as const;
  return (
    <>
      <MockWindow light title="Products and stock" className="absolute left-0 top-0 h-[392px] w-[448px]">
        <div className="grid grid-cols-3 gap-3 p-4">
          {items.map(([name, price, stock, color, Icon]) => (
            <div key={name}>
              <span className="grid h-[92px] place-items-center rounded-lg text-white" style={{ background: color }}><Icon className="size-11" strokeWidth={1.4} /></span>
              <p className="mt-2 text-[13px] font-semibold leading-tight">{name}</p>
              <p className="flex justify-between text-[12px] text-slate-600"><span>{price}</span><span className={stock < 8 ? "font-semibold text-rose-700" : ""}>{stock} left</span></p>
            </div>
          ))}
        </div>
      </MockWindow>
      <div className="absolute left-[372px] top-[150px] w-[228px] rounded-2xl border border-white/20 bg-[#0d2a24] p-3.5 text-[13px] text-emerald-50 shadow-[0_40px_80px_-24px_rgb(0_0_0/0.9)]">
        <p className="flex items-center gap-2 font-semibold"><MessageCircle className="size-4" />Customer enquiry</p>
        <p className="mt-3 w-fit rounded-xl rounded-tl-sm bg-white/12 px-3 py-2">Is the school bag available in blue?</p>
        <p className="ml-auto mt-2 w-fit rounded-xl rounded-tr-sm bg-emerald-700 px-3 py-2">Yes, 3 pieces left. Shall I keep one?</p>
        <p className="mt-2 w-fit rounded-xl rounded-tl-sm bg-white/12 px-3 py-2">Yes please</p>
        <p className="mt-3 rounded-lg bg-white py-2 text-center font-semibold text-emerald-900">Create order</p>
      </div>
    </>
  );
}

function Startup() {
  const columns = [["New", ["Interior studio", "Tax consultant"]], ["Talking", ["Tutoring centre"]], ["Won", ["Travel desk", "Yoga studio"]]] as const;
  return (
    <>
      <MockWindow light title="yourproduct.example" className="absolute left-[52px] top-0 h-[250px] w-[548px]">
        <div className="relative h-full overflow-hidden bg-[#edeaff] p-7">
          <p className="w-72 text-[29px] font-bold leading-[1.08] tracking-tight">Accounts your clients can follow</p>
          <span className="mt-4 inline-block rounded-lg bg-violet-700 px-4 py-2.5 text-[13px] font-semibold text-white">Request a demo</span>
          <svg viewBox="0 0 200 200" className="absolute -right-5 -top-2 w-60"><circle cx="100" cy="100" r="86" fill="#c4b5fd" /><path d="M42 126c24-50 52 6 74-26s22-30 44-34" stroke="#5b21b6" strokeWidth="9" fill="none" strokeLinecap="round" /></svg>
        </div>
      </MockWindow>
      <MockWindow title="Leads" className="absolute left-0 top-[194px] h-[246px] w-[452px]">
        <div className="grid grid-cols-3 gap-3 p-4">
          {columns.map(([name, cards]) => (
            <div key={name}>
              <p className="text-[12.5px] font-semibold text-mist">{name}</p>
              {cards.map((card) => <p key={card} className="mt-2.5 rounded-lg border border-line bg-white/[0.06] p-3 text-[13px] font-medium leading-tight">{card}</p>)}
            </div>
          ))}
        </div>
      </MockWindow>
      <MockToast className="absolute left-[424px] top-[356px]" icon={<Bell className="size-[18px] text-cyan" />} title="Call booked" text="Thursday, 11:30 am" />
      <span className="absolute left-[424px] top-[284px] flex whitespace-nowrap items-center gap-2 rounded-full bg-ok px-4 py-2 text-[13px] font-semibold text-emerald-950"><Check className="size-4" />Proposal accepted</span>
    </>
  );
}

const previews: Record<Industry["preview"], () => React.ReactNode> = {
  school: School,
  clinic: Clinic,
  pharmacy: Pharmacy,
  restaurant: Restaurant,
  retail: Retail,
  startup: Startup,
};

export function IndustryPreview({ name, title }: { name: Industry["preview"]; title: string }) {
  const Preview = previews[name];
  return (
    <div role="img" aria-label={`Sample software screens for ${title.toLowerCase()}`}>
      <Stage width={W} height={H}><Preview /></Stage>
    </div>
  );
}
