"use client";

import { useState } from "react";
import { DemoTabs, Stat, rupees } from "./kit";

type View = "overview" | "students" | "attendance" | "fees" | "admissions" | "notices";
const stages = ["Enquiry", "Visit arranged", "Documents", "Admitted"];

const students = ["Aarav Mishra", "Anaya Siddiqui", "Dev Pathak", "Ishita Verma", "Kabir Yadav", "Mehak Fatima", "Rohan Gupta", "Saanvi Tripathi"];
const classes = [
  { name: "Class 6", present: 86, total: 92 },
  { name: "Class 8", present: 81, total: 84 },
  { name: "Class 9", present: 78, total: 88 },
  { name: "Class 10", present: 70, total: 79 },
];

export function SchoolDemo() {
  const [view, setView] = useState<View>("overview");
  const [absent, setAbsent] = useState<string[]>(["Dev Pathak"]);
  const [fees, setFees] = useState([
    { name: "Aarav Mishra", amount: 3200, paid: true },
    { name: "Ishita Verma", amount: 3200, paid: false },
    { name: "Kabir Yadav", amount: 6400, paid: false },
    { name: "Mehak Fatima", amount: 3200, paid: true },
    { name: "Rohan Gupta", amount: 3200, paid: false },
  ]);
  const [admissions, setAdmissions] = useState([
    { name: "Vihaan S.", grade: "Class 6", stage: 0 },
    { name: "Zoya A.", grade: "Class 1", stage: 1 },
    { name: "Nitya P.", grade: "Class 9", stage: 2 },
  ]);
  const [notices, setNotices] = useState(["Sports day is on Friday. Please send water bottles.", "Unit test timetable is now available for classes 6 to 10."]);
  const [draft, setDraft] = useState("");
  const [search, setSearch] = useState("");

  const present = students.length - absent.length;
  const pending = fees.filter((fee) => !fee.paid);
  const pendingTotal = pending.reduce((sum, fee) => sum + fee.amount, 0);
  const openAdmissions = admissions.filter((item) => item.stage < stages.length - 1).length;
  const allPresent = classes.reduce((sum, item) => sum + item.present, 0) + present;
  const all = classes.reduce((sum, item) => sum + item.total, 0) + students.length;

  return (
    <div className="demo demo-light h-full">
      <div className="grid h-full grid-cols-1 grid-rows-[auto_1fr] @3xl:grid-cols-[13rem_1fr] @3xl:grid-rows-1">
        <div className="border-b border-slate-200 bg-slate-50 p-2 @3xl:border-b-0 @3xl:border-r @3xl:p-3">
          <p className="hidden px-3 pb-5 pt-2 text-base font-bold leading-tight tracking-tight @3xl:block">Greenfield School<span className="block text-xs font-normal text-slate-500">Sample school office</span></p>
          <DemoTabs
            label="School office sections"
            value={view}
            onChange={setView}
            activeClass="bg-blue-600 text-white"
            items={[
              { id: "overview", label: "Overview" },
              { id: "students", label: "Students" },
              { id: "attendance", label: "Attendance" },
              { id: "fees", label: "Fees", badge: pending.length },
              { id: "admissions", label: "Admissions" },
              { id: "notices", label: "Notices" },
            ]}
          />
        </div>

        <div className="min-h-[30rem] p-4 @3xl:p-6">
          {view === "overview" && (
            <>
              <h3 className="text-xl font-bold">Student overview</h3>
              <div className="mt-4 grid grid-cols-2 gap-3 @3xl:grid-cols-4">
                <Stat label="Present today" value={`${allPresent}`} note={`of ${all} students`} className="border-blue-200 bg-blue-50" />
                <Stat label="Fees pending" value={rupees(pendingTotal)} note={`${pending.length} students`} />
                <Stat label="Open admissions" value={`${openAdmissions}`} note="being followed up" />
                <Stat label="Notices" value={`${notices.length}`} note="published" />
              </div>
              <div className="mt-4 grid grid-cols-1 gap-4 @3xl:grid-cols-[1.4fr_1fr]">
                <section className="rounded-xl border border-slate-200 p-4">
                  <h4 className="font-semibold">Attendance by class</h4>
                  <ul className="mt-4 space-y-3.5">
                    {[...classes.slice(0, 1), { name: "Class 7-A", present, total: students.length }, ...classes.slice(1)].map((item) => {
                      const percent = Math.round((item.present / item.total) * 100);
                      return (
                        <li key={item.name} className="grid grid-cols-[4.8rem_1fr_2.8rem] items-center gap-3">
                          <span>{item.name}</span>
                          <span className="h-2.5 overflow-hidden rounded-full bg-blue-100"><span className="block h-full rounded-full bg-blue-600 transition-[width] duration-500" style={{ width: `${percent}%` }} /></span>
                          <span className="text-right font-semibold tabular-nums">{percent}%</span>
                        </li>
                      );
                    })}
                  </ul>
                </section>
                <section className="rounded-xl border border-slate-200 p-4">
                  <h4 className="font-semibold">Latest notice</h4>
                  <p className="mt-3 leading-relaxed text-slate-700">{notices[0]}</p>
                  <button type="button" onClick={() => setView("notices")} className="mt-4 min-h-10 font-semibold text-blue-700 underline underline-offset-4">Write a notice</button>
                </section>
              </div>
            </>
          )}

          {view === "students" && (
            <>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-xl font-bold">Students, Class 7-A</h3>
                <input className="demo-input max-w-60" aria-label="Search students" placeholder="Search by name" value={search} onChange={(event) => setSearch(event.target.value)} />
              </div>
              <div className="mt-4 overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="border-b border-slate-300 text-slate-600"><tr><th className="py-2.5 font-medium">Student</th><th className="font-medium max-sm:hidden">Roll no.</th><th className="font-medium">Today</th><th className="text-right font-medium">Fees</th></tr></thead>
                  <tbody>
                    {students.map((name, roll) => ({ name, roll: roll + 1, fee: fees.find((fee) => fee.name === name) })).filter(({ name }) => name.toLowerCase().includes(search.trim().toLowerCase())).map(({ name, roll, fee }) => (
                      <tr key={name} className="border-b border-slate-200">
                        <td className="py-3 font-semibold">{name}</td>
                        <td className="tabular-nums text-slate-600 max-sm:hidden">{roll}</td>
                        <td>{absent.includes(name) ? <span className="font-medium text-rose-700">Absent</span> : "Present"}</td>
                        <td className="text-right">{fee && !fee.paid ? <button type="button" onClick={() => setView("fees")} className="min-h-9 font-semibold text-blue-700 underline underline-offset-4">{rupees(fee.amount)} due</button> : <span className="text-emerald-800">Paid</span>}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}

          {view === "attendance" && (
            <>
              <div className="flex flex-wrap items-end justify-between gap-2">
                <h3 className="text-xl font-bold">Attendance, Class 7-A</h3>
                <p role="status" className="font-semibold text-blue-700">{present} of {students.length} present</p>
              </div>
              <ul className="mt-4 grid gap-2 @2xl:grid-cols-2">
                {students.map((name) => {
                  const away = absent.includes(name);
                  return (
                    <li key={name}>
                      <button
                        type="button"
                        aria-pressed={!away}
                        aria-label={`${name}, ${away ? "absent" : "present"}`}
                        onClick={() => setAbsent(away ? absent.filter((item) => item !== name) : [...absent, name])}
                        className="flex min-h-12 w-full items-center justify-between rounded-xl border border-slate-200 px-4 hover:border-blue-400"
                      >
                        <span className="font-medium">{name}</span>
                        <span className={`rounded-md px-2.5 py-1 text-xs font-bold ${away ? "bg-rose-100 text-rose-800" : "bg-emerald-100 text-emerald-900"}`}>{away ? "Absent" : "Present"}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
              <p className="mt-4 text-slate-600">Select a student to switch between present and absent.</p>
            </>
          )}

          {view === "fees" && (
            <>
              <div className="flex flex-wrap items-end justify-between gap-2">
                <h3 className="text-xl font-bold">Fee summary</h3>
                <p role="status" className="font-semibold text-blue-700">{rupees(pendingTotal)} pending</p>
              </div>
              <ul className="mt-4 divide-y divide-slate-200 rounded-xl border border-slate-200">
                {fees.map((fee, index) => (
                  <li key={fee.name} className="flex min-h-14 items-center gap-3 px-4 py-2">
                    <span className="flex-1 font-medium">{fee.name}<span className="block text-slate-600 tabular-nums">{rupees(fee.amount)}</span></span>
                    {fee.paid ? (
                      <span className="rounded-md bg-emerald-100 px-2.5 py-1 text-xs font-bold text-emerald-900">Paid</span>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setFees(fees.map((item, i) => (i === index ? { ...item, paid: true } : item)))}
                        className="min-h-10 rounded-lg bg-blue-600 px-3 font-semibold text-white hover:bg-blue-700"
                      >
                        Record payment<span className="sr-only"> for {fee.name}</span>
                      </button>
                    )}
                  </li>
                ))}
              </ul>
            </>
          )}

          {view === "admissions" && (
            <>
              <h3 className="text-xl font-bold">Admission enquiries</h3>
              <ul className="mt-4 space-y-3">
                {admissions.map((item, index) => (
                  <li key={item.name} className="rounded-xl border border-slate-200 p-4">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <p className="font-semibold">{item.name}<span className="ml-2 font-normal text-slate-600">{item.grade}</span></p>
                      {item.stage < stages.length - 1 ? (
                        <button
                          type="button"
                          onClick={() => setAdmissions(admissions.map((a, i) => (i === index ? { ...a, stage: a.stage + 1 } : a)))}
                          className="min-h-10 rounded-lg border border-blue-300 px-3 font-semibold text-blue-700 hover:bg-blue-50"
                        >
                          Move to {stages[item.stage + 1].toLowerCase()}
                        </button>
                      ) : (
                        <span className="rounded-md bg-emerald-100 px-2.5 py-1 text-xs font-bold text-emerald-900">Admitted</span>
                      )}
                    </div>
                    <div className="mt-3 grid grid-cols-4 gap-1.5" aria-hidden="true">
                      {stages.map((stage, i) => <span key={stage} className={`h-1.5 rounded-full ${i <= item.stage ? "bg-blue-600" : "bg-slate-200"}`} />)}
                    </div>
                    <p className="mt-2 text-slate-600">Stage: {stages[item.stage]}</p>
                  </li>
                ))}
              </ul>
            </>
          )}

          {view === "notices" && (
            <>
              <h3 className="text-xl font-bold">Notices to parents</h3>
              <form
                className="mt-4 flex flex-col gap-2 @xl:flex-row"
                onSubmit={(event) => {
                  event.preventDefault();
                  if (!draft.trim()) return;
                  setNotices([draft.trim(), ...notices]);
                  setDraft("");
                }}
              >
                <input className="demo-input" aria-label="Notice text" placeholder="School closes at 12:30 pm on Saturday" maxLength={140} value={draft} onChange={(event) => setDraft(event.target.value)} />
                <button type="submit" className="min-h-10 shrink-0 rounded-lg bg-blue-600 px-4 font-semibold text-white hover:bg-blue-700">Publish notice</button>
              </form>
              <ul className="mt-4 space-y-2" aria-live="polite">
                {notices.map((notice, index) => <li key={`${notices.length - index}`} className="rounded-xl border border-slate-200 p-4 leading-relaxed">{notice}</li>)}
              </ul>
              <p className="mt-4 text-slate-600">This stays in your browser. Nothing is sent.</p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
