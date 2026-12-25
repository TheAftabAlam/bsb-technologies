"use client";

import { useState } from "react";
import { Stat } from "./kit";

const doctors = [
  { id: "verma", name: "Dr. A. Verma", role: "General physician", initials: "AV", color: "bg-teal-700" },
  { id: "rizvi", name: "Dr. S. Rizvi", role: "Child specialist", initials: "SR", color: "bg-sky-700" },
  { id: "tiwari", name: "Dr. N. Tiwari", role: "Skin specialist", initials: "NT", color: "bg-fuchsia-800" },
];
const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const times = ["10:00", "10:30", "11:00", "11:30", "12:00", "4:30", "5:00", "5:30"];
const statuses = ["Booked", "Checked in", "Completed", "Cancelled"] as const;
type Status = (typeof statuses)[number];
type Booking = { doctor: string; day: string; time: string; patient: string; status: Status };

const tone: Record<Status, string> = {
  Booked: "bg-sky-100 text-sky-900",
  "Checked in": "bg-amber-100 text-amber-900",
  Completed: "bg-emerald-100 text-emerald-900",
  Cancelled: "bg-slate-200 text-slate-700",
};

const start: Booking[] = [
  { doctor: "verma", day: "Mon", time: "10:00", patient: "Rahul S.", status: "Completed" },
  { doctor: "verma", day: "Mon", time: "10:30", patient: "Meena D.", status: "Checked in" },
  { doctor: "verma", day: "Mon", time: "11:30", patient: "Imran K.", status: "Booked" },
  { doctor: "verma", day: "Mon", time: "5:00", patient: "Kavita P.", status: "Booked" },
  { doctor: "verma", day: "Tue", time: "11:00", patient: "Suresh B.", status: "Booked" },
  { doctor: "rizvi", day: "Mon", time: "10:00", patient: "Baby Aisha", status: "Checked in" },
  { doctor: "rizvi", day: "Mon", time: "4:30", patient: "Yash T.", status: "Booked" },
  { doctor: "tiwari", day: "Mon", time: "12:00", patient: "Neha R.", status: "Booked" },
  { doctor: "tiwari", day: "Wed", time: "10:30", patient: "Farah N.", status: "Booked" },
];

const views = [["calendar", "Appointments"], ["today", "Dashboard"], ["patients", "Patients"]] as const;
type View = (typeof views)[number][0];

export function ClinicDemo() {
  const [view, setView] = useState<View>("calendar");
  const [search, setSearch] = useState("");
  const [doctor, setDoctor] = useState("verma");
  const [day, setDay] = useState("Mon");
  const [bookings, setBookings] = useState(start);
  const [slot, setSlot] = useState<string | null>(null);
  const [patient, setPatient] = useState("");

  const current = doctors.find((item) => item.id === doctor) ?? doctors[0];
  const list = bookings
    .filter((item) => item.doctor === doctor && item.day === day)
    .sort((a, b) => times.indexOf(a.time) - times.indexOf(b.time));
  const taken = (time: string) => list.find((item) => item.time === time && item.status !== "Cancelled");
  const open = times.filter((time) => !taken(time)).length;

  const count = (status: Status) => bookings.filter((item) => item.day === day && item.status === status).length;
  const doctorName = (id: string) => doctors.find((item) => item.id === id)?.name ?? "";
  const update = (target: Booking, status: Status) => setBookings(bookings.map((item) => (item === target ? { ...item, status } : item)));

  return (
    <div className="demo demo-light flex h-full flex-col">
      <div className="flex min-w-0 flex-wrap items-center gap-x-6 gap-y-1 border-b border-slate-200 px-4 py-2 @4xl:px-5">
        <p className="text-base font-bold tracking-tight max-sm:hidden">Lakeview Clinic</p>
        <div role="group" aria-label="Clinic sections" className="demo-scroll flex max-w-full gap-1 overflow-x-auto p-0.5">
          {views.map(([id, label]) => <button key={id} type="button" aria-pressed={view === id} onClick={() => setView(id)} className="min-h-10 rounded-lg px-3 font-semibold text-slate-600 hover:bg-slate-100 aria-pressed:bg-teal-700 aria-pressed:text-white">{label}</button>)}
        </div>
      </div>

      {view === "today" && (
        <div className="min-h-[30rem] p-4 @3xl:p-6">
          <h3 className="text-xl font-bold">{day} at a glance</h3>
          <div className="mt-4 grid grid-cols-2 gap-3 @3xl:grid-cols-4">
            <Stat label="Waiting now" value={`${count("Checked in")}`} note="checked in" className="border-teal-200 bg-teal-50" />
            <Stat label="Still to come" value={`${count("Booked")}`} note="booked" />
            <Stat label="Completed" value={`${count("Completed")}`} note="seen today" />
            <Stat label="Cancelled" value={`${count("Cancelled")}`} note="slots reopened" />
          </div>
          <section className="mt-4 rounded-xl border border-slate-200 p-4">
            <h4 className="font-semibold">Bookings by doctor</h4>
            <ul className="mt-4 space-y-4">
              {doctors.map((item) => {
                const booked = bookings.filter((b) => b.doctor === item.id && b.day === day && b.status !== "Cancelled").length;
                return (
                  <li key={item.id} className="grid grid-cols-[6.5rem_1fr_auto] items-center gap-3">
                    <span className="font-medium">{item.name}</span>
                    <span className="h-2.5 overflow-hidden rounded-full bg-teal-100"><span className="block h-full rounded-full bg-teal-700 transition-[width] duration-500" style={{ width: `${(booked / times.length) * 100}%` }} /></span>
                    <span className="tabular-nums text-slate-600">{booked} of {times.length}</span>
                  </li>
                );
              })}
            </ul>
          </section>
          <button type="button" onClick={() => setView("calendar")} className="mt-4 min-h-10 rounded-lg bg-teal-700 px-4 font-semibold text-white hover:bg-teal-800">Open the calendar</button>
        </div>
      )}

      {view === "patients" && (
        <div className="min-h-[30rem] p-4 @3xl:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-xl font-bold">Patient appointments</h3>
            <input className="demo-input max-w-60" aria-label="Search patients" placeholder="Search by name" value={search} onChange={(event) => setSearch(event.target.value)} />
          </div>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left">
              <thead className="border-b border-slate-300 text-slate-600"><tr><th className="py-2.5 font-medium">Patient</th><th className="font-medium max-sm:hidden">Doctor</th><th className="font-medium">When</th><th className="font-medium">Status</th></tr></thead>
              <tbody>
                {bookings.filter((item) => item.patient.toLowerCase().includes(search.trim().toLowerCase())).map((item, index) => (
                  <tr key={index} className="border-b border-slate-200">
                    <td className="py-2.5 font-semibold">{item.patient}</td><td className="max-sm:hidden">{doctorName(item.doctor)}</td><td className="tabular-nums">{item.day} {item.time}</td>
                    <td><select aria-label={`Status for ${item.patient}, ${item.day} ${item.time}`} value={item.status} onChange={(event) => update(item, event.target.value as Status)} className={`min-h-9 rounded-lg px-2 font-semibold ${tone[item.status]}`}>{statuses.map((status) => <option key={status} className="bg-white text-slate-900">{status}</option>)}</select></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {view === "calendar" && <div className="grid flex-1 grid-cols-1 @4xl:grid-cols-[15rem_1fr_19rem]">
        <section className="border-b border-slate-200 bg-teal-50/60 p-4 @4xl:border-b-0 @4xl:border-r">
          <h3 className="text-base font-bold">Doctors</h3>
          <div className="demo-scroll mt-3 flex gap-2 overflow-x-auto p-0.5 @4xl:flex-col">
            {doctors.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={doctor === item.id}
                onClick={() => { setDoctor(item.id); setSlot(null); }}
                className="flex min-w-52 items-center gap-3 rounded-xl border border-transparent p-2.5 text-left hover:bg-white aria-pressed:border-teal-600 aria-pressed:bg-white @4xl:min-w-0"
              >
                <span aria-hidden="true" className={`grid size-11 shrink-0 place-items-center rounded-lg font-bold text-white ${item.color}`}>{item.initials}</span>
                <span className="font-semibold leading-tight">{item.name}<span className="mt-0.5 block text-[0.8rem] font-normal text-slate-600">{item.role}</span></span>
              </button>
            ))}
          </div>
        </section>

        <section className="p-4 @4xl:p-5">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <h3 className="text-xl font-bold">{current.name}</h3>
            <p role="status" className="text-slate-600">{open} open slots</p>
          </div>
          <div role="group" aria-label="Day" className="mt-4 grid grid-cols-6 gap-1 rounded-xl bg-slate-100 p-1">
            {days.map((item) => (
              <button key={item} type="button" aria-pressed={day === item} onClick={() => { setDay(item); setSlot(null); }} className="min-h-10 rounded-lg font-semibold text-slate-600 aria-pressed:bg-white aria-pressed:text-teal-800 aria-pressed:shadow-sm">{item}</button>
            ))}
          </div>
          <div className="mt-4 grid grid-cols-2 gap-2">
            {times.map((time) => {
              const booking = taken(time);
              return booking ? (
                <div key={time} className="min-h-16 rounded-xl bg-slate-100 px-3.5 py-2.5"><span className="block tabular-nums text-slate-600">{time}</span><span className="font-semibold">{booking.patient}</span></div>
              ) : (
                <button key={time} type="button" aria-pressed={slot === time} onClick={() => setSlot(time)} className="min-h-16 rounded-xl border border-dashed border-teal-600 px-3.5 py-2.5 text-left text-teal-800 hover:bg-teal-50 aria-pressed:border-solid aria-pressed:bg-teal-700 aria-pressed:text-white">
                  <span className="block tabular-nums">{time}</span><span className="font-semibold">Open</span>
                </button>
              );
            })}
          </div>
          {slot && (
            <form
              className="mt-4 rounded-xl border border-teal-600 bg-teal-50 p-3.5"
              onSubmit={(event) => {
                event.preventDefault();
                setBookings([...bookings, { doctor, day, time: slot, patient: patient.trim() || "Sample patient", status: "Booked" }]);
                setSlot(null);
                setPatient("");
              }}
            >
              <label className="font-semibold">
                Book {day} at {slot}
                <input className="demo-input mt-2 font-normal" placeholder="Sample patient" maxLength={24} value={patient} onChange={(event) => setPatient(event.target.value)} />
              </label>
              <div className="mt-2.5 flex gap-2">
                <button type="submit" className="min-h-10 rounded-lg bg-teal-700 px-4 font-semibold text-white hover:bg-teal-800">Book slot</button>
                <button type="button" onClick={() => setSlot(null)} className="min-h-10 rounded-lg px-3 font-semibold text-slate-700 hover:bg-white">Cancel</button>
              </div>
            </form>
          )}
        </section>

        <section className="border-t border-slate-200 p-4 @4xl:border-l @4xl:border-t-0 @4xl:p-5">
          <h3 className="text-base font-bold">Patients on {day}</h3>
          <ul className="mt-3 space-y-2">
            {list.map((item) => (
              <li key={`${item.time}${item.patient}${item.status === "Cancelled"}`} className="rounded-xl border border-slate-200 p-3">
                <div className="flex justify-between font-semibold"><span>{item.patient}</span><span className="tabular-nums text-slate-600">{item.time}</span></div>
                <select
                  aria-label={`Status for ${item.patient}`}
                  value={item.status}
                  onChange={(event) => update(item, event.target.value as Status)}
                  className={`mt-2 min-h-9 w-full rounded-lg px-2.5 font-semibold ${tone[item.status]}`}
                >
                  {statuses.map((status) => <option key={status} className="bg-white text-slate-900">{status}</option>)}
                </select>
              </li>
            ))}
            {list.length === 0 && <li className="rounded-xl bg-slate-100 p-4 text-slate-700">No bookings yet. Choose an open slot to add one.</li>}
          </ul>
        </section>
      </div>}
    </div>
  );
}
