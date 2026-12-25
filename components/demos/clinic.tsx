"use client";

import { useState } from "react";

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

export function ClinicDemo() {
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

  return (
    <div className="demo demo-light h-full">
      <div className="grid h-full grid-cols-1 @4xl:grid-cols-[15rem_1fr_19rem]">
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
                  onChange={(event) => setBookings(bookings.map((b) => (b === item ? { ...b, status: event.target.value as Status } : b)))}
                  className={`mt-2 min-h-9 w-full rounded-lg px-2.5 font-semibold ${tone[item.status]}`}
                >
                  {statuses.map((status) => <option key={status} className="bg-white text-slate-900">{status}</option>)}
                </select>
              </li>
            ))}
            {list.length === 0 && <li className="rounded-xl bg-slate-100 p-4 text-slate-700">No bookings yet. Choose an open slot to add one.</li>}
          </ul>
        </section>
      </div>
    </div>
  );
}
