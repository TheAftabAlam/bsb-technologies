"use client";

import { Minus, Plus, Search } from "lucide-react";
import { useState } from "react";
import { DemoTabs, Stat, rupees } from "./kit";

type View = "billing" | "stock" | "alerts" | "sales";
type Item = { id: number; name: string; pack: string; price: number; stock: number; expiry: number };

const initial: Item[] = [
  { id: 1, name: "Paracetamol 500 mg", pack: "Strip of 10", price: 18, stock: 140, expiry: 410 },
  { id: 2, name: "ORS sachet", pack: "21 g", price: 21, stock: 64, expiry: 220 },
  { id: 3, name: "Cough syrup", pack: "100 ml", price: 92, stock: 9, expiry: 160 },
  { id: 4, name: "Antacid gel", pack: "170 ml", price: 118, stock: 22, expiry: 18 },
  { id: 5, name: "Vitamin C tablets", pack: "Strip of 15", price: 46, stock: 51, expiry: 41 },
  { id: 6, name: "Bandage roll", pack: "6 cm", price: 40, stock: 5, expiry: 900 },
  { id: 7, name: "Digital thermometer", pack: "1 piece", price: 210, stock: 14, expiry: 1200 },
  { id: 8, name: "Hand sanitiser", pack: "200 ml", price: 95, stock: 33, expiry: 300 },
];
const week = [["Mon", 8200], ["Tue", 7600], ["Wed", 9400], ["Thu", 8900], ["Fri", 10200], ["Sat", 12100]] as const;
const LOW = 10;
const SHORT = 60;

export function PharmacyDemo() {
  const [view, setView] = useState<View>("billing");
  const [items, setItems] = useState(initial);
  const [bill, setBill] = useState<Record<number, number>>({ 1: 2, 2: 5 });
  const [query, setQuery] = useState("");
  const [today, setToday] = useState({ sales: 6480, bills: 23 });
  const [done, setDone] = useState("");

  const found = items.filter((item) => item.name.toLowerCase().includes(query.trim().toLowerCase()));
  const lines = items.filter((item) => bill[item.id]);
  const total = lines.reduce((sum, item) => sum + item.price * bill[item.id], 0);
  const low = items.filter((item) => item.stock < LOW);
  const expiring = items.filter((item) => item.expiry < SHORT);
  const peak = Math.max(...week.map(([, value]) => value), today.sales);

  const change = (id: number, by: number) => {
    const stock = items.find((item) => item.id === id)?.stock ?? 0;
    const next = Math.min(stock, Math.max(0, (bill[id] ?? 0) + by));
    setBill({ ...bill, [id]: next });
    setDone("");
  };

  return (
    <div className="demo demo-light h-full">
      <div className="grid h-full grid-cols-1 grid-rows-[auto_1fr] @3xl:grid-cols-[11.5rem_1fr] @3xl:grid-rows-1">
        <div className="border-b border-slate-200 bg-emerald-50/70 p-2 @3xl:border-b-0 @3xl:border-r @3xl:p-3">
          <p className="hidden px-3 pb-5 pt-2 text-base font-bold leading-tight tracking-tight @3xl:block">Corner Medical<span className="block text-xs font-normal text-slate-600">Sample medical store</span></p>
          <DemoTabs
            label="Medical store sections"
            value={view}
            onChange={setView}
            activeClass="bg-emerald-700 text-white"
            items={[
              { id: "billing", label: "Billing" },
              { id: "stock", label: "Stock" },
              { id: "alerts", label: "Alerts", badge: low.length + expiring.length },
              { id: "sales", label: "Sales" },
            ]}
          />
        </div>

        <div className="min-h-[32rem] p-4 @3xl:p-6">
          {view === "billing" && (
            <div className="grid grid-cols-1 gap-5 @3xl:grid-cols-[1fr_17rem]">
              <section>
                <h3 className="text-xl font-bold">New bill</h3>
                <div className="relative mt-4">
                  <Search aria-hidden="true" className="absolute left-3 top-3 size-4 text-slate-500" />
                  <input className="demo-input pl-9!" aria-label="Search medicines" placeholder="Search medicines" value={query} onChange={(event) => setQuery(event.target.value)} />
                </div>
                <ul className="mt-3 divide-y divide-slate-200">
                  {found.map((item) => (
                    <li key={item.id} className="flex min-h-14 items-center gap-3 py-2">
                      <span className="flex-1 font-semibold leading-tight">{item.name}<span className="block text-[0.8rem] font-normal text-slate-600">{item.pack}, {item.stock} in stock</span></span>
                      <span className="tabular-nums">{rupees(item.price)}</span>
                      <button type="button" disabled={(bill[item.id] ?? 0) >= item.stock} onClick={() => change(item.id, 1)} className="min-h-10 rounded-lg border border-emerald-700 px-3 font-semibold text-emerald-800 hover:bg-emerald-50 disabled:opacity-40">
                        Add<span className="sr-only"> {item.name}</span>
                      </button>
                    </li>
                  ))}
                  {found.length === 0 && <li className="py-6 text-slate-700">No medicine matches that name. Try “para” or “syrup”.</li>}
                </ul>
              </section>
              <section className="flex flex-col rounded-xl border border-slate-200 bg-slate-50 p-4">
                <h3 className="text-base font-bold">Current bill</h3>
                <ul className="mt-2 divide-y divide-slate-200">
                  {lines.map((item) => (
                    <li key={item.id} className="py-3">
                      <p className="flex justify-between gap-2 font-medium"><span>{item.name}</span><span className="tabular-nums">{rupees(item.price * bill[item.id])}</span></p>
                      <div className="mt-1.5 flex items-center gap-1">
                        <button type="button" aria-label={`One less ${item.name}`} onClick={() => change(item.id, -1)} className="grid size-9 place-items-center rounded-lg border border-slate-300 bg-white"><Minus className="size-4" /></button>
                        <span className="w-9 text-center font-semibold tabular-nums">{bill[item.id]}</span>
                        <button type="button" aria-label={`One more ${item.name}`} disabled={bill[item.id] >= item.stock} onClick={() => change(item.id, 1)} className="grid size-9 place-items-center rounded-lg border border-slate-300 bg-white disabled:opacity-40"><Plus className="size-4" /></button>
                      </div>
                    </li>
                  ))}
                  {lines.length === 0 && <li className="py-4 text-slate-600">Add a medicine to start a bill.</li>}
                </ul>
                <div className="mt-auto pt-4">
                  <p className="flex items-baseline justify-between"><span className="font-semibold">Total</span><span className="text-2xl font-bold tabular-nums">{rupees(total)}</span></p>
                  <button
                    type="button"
                    disabled={!total}
                    onClick={() => {
                      setItems(items.map((item) => ({ ...item, stock: item.stock - (bill[item.id] ?? 0) })));
                      setToday({ sales: today.sales + total, bills: today.bills + 1 });
                      setDone(`Bill of ${rupees(total)} completed. Stock updated.`);
                      setBill({});
                    }}
                    className="mt-3 min-h-11 w-full rounded-lg bg-emerald-700 font-semibold text-white hover:bg-emerald-800 disabled:bg-slate-300 disabled:text-slate-600"
                  >
                    Complete bill
                  </button>
                  <p role="status" className="mt-2 font-medium text-emerald-800">{done}</p>
                </div>
              </section>
            </div>
          )}

          {view === "stock" && (
            <>
              <h3 className="text-xl font-bold">Medicine stock</h3>
              <div className="mt-4 overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="border-b border-slate-300 text-slate-600"><tr><th className="py-2 font-medium">Medicine</th><th className="py-2 text-right font-medium">In stock</th><th className="py-2 pl-4 text-right font-medium">Restock</th></tr></thead>
                  <tbody>
                    {items.map((item) => (
                      <tr key={item.id} className="border-b border-slate-200">
                        <td className="py-2.5 font-semibold">{item.name}<span className="block text-[0.8rem] font-normal text-slate-600">{item.pack}</span></td>
                        <td className={`text-right font-semibold tabular-nums ${item.stock < LOW ? "text-rose-700" : ""}`}>{item.stock}{item.stock < LOW && <span className="block text-xs">Low</span>}</td>
                        <td className="pl-4 text-right"><button type="button" onClick={() => setItems(items.map((i) => (i.id === item.id ? { ...i, stock: i.stock + 20 } : i)))} className="min-h-10 rounded-lg border border-slate-300 px-3 font-semibold hover:bg-slate-100">Add 20<span className="sr-only"> of {item.name}</span></button></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}

          {view === "alerts" && (
            <div className="grid gap-6 @2xl:grid-cols-2">
              <section>
                <h3 className="text-xl font-bold">Expiring soon</h3>
                <ul className="mt-4 space-y-2">
                  {expiring.map((item) => (
                    <li key={item.id} className="rounded-xl border border-amber-300 bg-amber-50 p-4">
                      <p className="font-semibold">{item.name}</p><p className="text-amber-900">Expires in {item.expiry} days, {item.stock} in stock</p>
                      <button type="button" onClick={() => setItems(items.map((i) => (i.id === item.id ? { ...i, stock: 0, expiry: 999 } : i)))} className="mt-2 min-h-10 rounded-lg bg-white px-3 font-semibold text-amber-950 ring-1 ring-amber-400">Return to supplier</button>
                    </li>
                  ))}
                  {expiring.length === 0 && <li className="rounded-xl bg-slate-100 p-4 text-slate-700">Nothing expires in the next {SHORT} days.</li>}
                </ul>
              </section>
              <section>
                <h3 className="text-xl font-bold">Low stock</h3>
                <ul className="mt-4 space-y-2">
                  {low.map((item) => (
                    <li key={item.id} className="flex items-center justify-between gap-3 rounded-xl border border-rose-200 bg-rose-50 p-4">
                      <p className="font-semibold">{item.name}<span className="block font-normal text-rose-800">{item.stock} left</span></p>
                      <button type="button" onClick={() => setItems(items.map((i) => (i.id === item.id ? { ...i, stock: i.stock + 20 } : i)))} className="min-h-10 rounded-lg bg-rose-700 px-3 font-semibold text-white">Reorder 20</button>
                    </li>
                  ))}
                  {low.length === 0 && <li className="rounded-xl bg-slate-100 p-4 text-slate-700">Every item is above {LOW} units.</li>}
                </ul>
              </section>
            </div>
          )}

          {view === "sales" && (
            <>
              <h3 className="text-xl font-bold">Sales</h3>
              <div className="mt-4 grid grid-cols-2 gap-3">
                <Stat label="Sales today" value={rupees(today.sales)} className="border-emerald-200 bg-emerald-50" />
                <Stat label="Bills today" value={`${today.bills}`} />
              </div>
              <section className="mt-4 rounded-xl border border-slate-200 p-4">
                <h4 className="font-semibold">This week</h4>
                <ul className="mt-4 flex h-52 items-stretch gap-1.5 @md:gap-3">
                  {[...week, ["Today", today.sales] as const].map(([name, value]) => (
                    <li key={name} className="flex min-w-0 flex-1 flex-col items-center gap-1.5 text-[0.7rem] @md:text-xs">
                      <span className="flex w-full flex-1 flex-col items-center justify-end">
                        <span className="mb-1 tabular-nums text-slate-600">{(value / 1000).toFixed(1)}k</span>
                        <span className={`w-full max-w-14 rounded-t ${name === "Today" ? "bg-emerald-700" : "bg-emerald-300"}`} style={{ height: `${(value / peak) * 82}%` }} />
                      </span>
                      <span>{name}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
