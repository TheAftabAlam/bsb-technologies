"use client";

import { Bell, ChevronLeft, Droplets, Fan, House, PaintRoller, Zap } from "lucide-react";
import { useState } from "react";
import { MockPhone } from "@/components/ui/mock";

type Screen = "login" | "home" | "notifications" | "booking" | "requested";
const services = [
  { name: "Electrician", icon: Zap, color: "bg-amber-100 text-amber-800" },
  { name: "Plumber", icon: Droplets, color: "bg-sky-100 text-sky-800" },
  { name: "AC and fan", icon: Fan, color: "bg-cyan-100 text-cyan-900" },
  { name: "Painter", icon: PaintRoller, color: "bg-rose-100 text-rose-800" },
];
const slots = ["Today, 5 pm", "Tomorrow, 10 am", "Tomorrow, 3 pm"];
const steps: { id: Screen; title: string; text: string }[] = [
  { id: "login", title: "Login", text: "Phone number sign-in, with no password to forget." },
  { id: "home", title: "Home", text: "Services first, and the current request underneath." },
  { id: "notifications", title: "Notifications", text: "Updates people care about: who's coming and when." },
  { id: "booking", title: "Service booking", text: "Choose a service and a time, then send the request." },
];

function useApp(start: Screen) {
  const [screen, setScreen] = useState<Screen>(start);
  const [service, setService] = useState("Electrician");
  const [slot, setSlot] = useState(slots[1]);
  const [unread, setUnread] = useState(2);
  const [request, setRequest] = useState<string | null>(null);
  return { screen, setScreen, service, setService, slot, setSlot, unread, setUnread, request, setRequest };
}

function App({ app }: { app: ReturnType<typeof useApp> }) {
  const { screen, setScreen } = app;
  const main = "min-h-12 w-full rounded-xl bg-blue font-semibold text-white active:bg-[#2457e2]";
  const top = (title: string) => (
    <div className="flex items-center gap-1">
      <button type="button" aria-label="Back to home" onClick={() => setScreen("home")} className="-ml-2 grid size-10 place-items-center rounded-lg"><ChevronLeft className="size-5" /></button>
      <h3 className="text-lg font-bold">{title}</h3>
    </div>
  );
  return (
    <div className="demo-light flex h-full flex-col bg-[#f3f5fc]! px-4 pb-4 pt-9 text-sm">
      {screen === "login" && (
        <div className="flex h-full flex-col">
          <span className="mt-8 grid size-14 place-items-center rounded-2xl bg-blue text-white"><House className="size-7" /></span>
          <h3 className="mt-5 text-[1.65rem] font-bold leading-tight">Home repairs, sorted</h3>
          <p className="mt-2 text-slate-600">Sign in to book a visit.</p>
          <p className="mt-8 font-semibold">Phone number</p>
          <p className="mt-1.5 rounded-xl border border-slate-300 bg-white px-4 py-3 text-base tabular-nums">00000 00000</p>
          <p className="mt-2 text-xs text-slate-600">Sample number, already filled in</p>
          <button type="button" onClick={() => setScreen("home")} className={`${main} mt-auto`}>Continue</button>
        </div>
      )}
      {screen === "home" && (
        <>
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-bold leading-tight">Hello, Sample<span className="block text-xs font-normal tracking-normal text-slate-600">What needs fixing?</span></h3>
            <button type="button" onClick={() => setScreen("notifications")} aria-label={`Notifications, ${app.unread} unread`} className="relative grid size-11 place-items-center rounded-xl bg-white"><Bell className="size-5" />{app.unread > 0 && <span className="absolute -right-1 -top-1 grid size-5 place-items-center rounded-full bg-rose-600 text-[11px] font-bold text-white">{app.unread}</span>}</button>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-2.5">
            {services.map(({ name, icon: Icon, color }) => (
              <button key={name} type="button" onClick={() => { app.setService(name); setScreen("booking"); }} className="rounded-2xl bg-white p-3.5 text-left font-semibold"><span className={`mb-3 grid size-10 place-items-center rounded-xl ${color}`}><Icon className="size-5" /></span>{name}</button>
            ))}
          </div>
          <div className="mt-3 rounded-2xl bg-slate-900 p-4 text-white">
            <p className="text-xs text-slate-300">{app.request ? "Visit requested" : "Last visit"}</p>
            <p className="mt-0.5 font-semibold">{app.request ?? "Plumber, completed"}</p>
          </div>
        </>
      )}
      {screen === "notifications" && (
        <>
          {top("Notifications")}
          <ul className="mt-3 space-y-2">
            {[["Technician assigned", "Your electrician will call before arriving."], ["Rate your last visit", "How was the plumbing repair?"]].map(([title, text]) => (
              <li key={title} className={`rounded-2xl p-3.5 ${app.unread ? "bg-blue/12" : "bg-white"}`}><p className="font-semibold">{title}</p><p className="mt-0.5 text-slate-600">{text}</p></li>
            ))}
          </ul>
          <button type="button" disabled={!app.unread} onClick={() => app.setUnread(0)} className="mt-3 min-h-11 font-semibold text-blue disabled:text-slate-600">{app.unread ? "Mark all as read" : "You're all caught up"}</button>
        </>
      )}
      {screen === "booking" && (
        <>
          {top("Book a visit")}
          <p className="mt-2 font-semibold">Service</p>
          <div className="mt-1.5 grid grid-cols-2 gap-1.5">
            {services.map(({ name }) => <button key={name} type="button" aria-pressed={app.service === name} onClick={() => app.setService(name)} className="min-h-11 rounded-xl bg-white font-medium aria-pressed:bg-slate-900 aria-pressed:text-white">{name}</button>)}
          </div>
          <p className="mt-4 font-semibold">Time</p>
          <div className="mt-1.5 grid gap-1.5">
            {slots.map((slot) => <button key={slot} type="button" aria-pressed={app.slot === slot} onClick={() => app.setSlot(slot)} className="min-h-11 rounded-xl bg-white px-3.5 text-left font-medium aria-pressed:bg-blue/12 aria-pressed:text-blue aria-pressed:ring-2 aria-pressed:ring-blue">{slot}</button>)}
          </div>
          <button type="button" onClick={() => { app.setRequest(`${app.service}, ${app.slot.toLowerCase()}`); setScreen("requested"); }} className={`${main} mt-auto`}>Request visit</button>
        </>
      )}
      {screen === "requested" && (
        <div role="status" className="flex h-full flex-col justify-center">
          <h3 className="text-2xl font-bold leading-tight">Visit requested</h3>
          <p className="mt-2 leading-relaxed text-slate-700">{app.request}. You&apos;ll be notified when a technician accepts.</p>
          <button type="button" onClick={() => setScreen("home")} className={`${main} mt-6`}>Back to home</button>
        </div>
      )}
    </div>
  );
}

export function MobileDemo() {
  const app = useApp("login");
  return (
    <div className="demo h-full bg-[radial-gradient(40rem_28rem_at_30%_20%,#24408f,#101a3c_70%)]">
      <div className="grid items-center justify-items-center gap-8 px-4 py-9 @3xl:grid-cols-[auto_1fr] @3xl:justify-items-start @3xl:gap-14 @3xl:px-16">
        <MockPhone className="h-[35rem] w-[17.5rem] max-w-full"><App app={app} /></MockPhone>
        <div role="group" aria-label="App screens" className="w-full max-w-md">
          {steps.map((step) => (
            <button key={step.id} type="button" aria-pressed={app.screen === step.id} onClick={() => app.setScreen(step.id)} className="block w-full border-t border-white/20 px-1 py-4 text-left text-base text-white/75 transition-colors last:border-b hover:text-white aria-pressed:text-white">
              <span className="block text-lg font-semibold">{step.title}</span>{step.text}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function StaticPhone({ screen, className }: { screen: Screen; className: string }) {
  return <MockPhone className={`h-[35rem] w-[17.5rem] shrink-0 ${className}`}><App app={useApp(screen)} /></MockPhone>;
}

/** Three screens side by side, for the project card. */
export function MobilePreview() {
  return (
    <div className="flex h-full justify-center gap-8 bg-[radial-gradient(46rem_30rem_at_40%_10%,#2f55bd,#101a3c_75%)] pt-12">
      <StaticPhone screen="login" className="mt-14" />
      <StaticPhone screen="home" className="" />
      <StaticPhone screen="booking" className="mt-14" />
    </div>
  );
}
