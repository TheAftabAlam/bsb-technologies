"use client";

import { useState } from "react";
import { Stat, rupees } from "./kit";

type Period = "week" | "month" | "quarter";
const data: Record<Period, { name: string; points: [string, number][]; orders: number; fresh: number; returning: number }> = {
  week: {
    name: "Week",
    points: [["Mon", 42], ["Tue", 38], ["Wed", 51], ["Thu", 47], ["Fri", 63], ["Sat", 88], ["Sun", 74]],
    orders: 164,
    fresh: 38,
    returning: 71,
  },
  month: {
    name: "Month",
    points: [["Week 1", 318], ["Week 2", 352], ["Week 3", 403], ["Week 4", 441]],
    orders: 612,
    fresh: 143,
    returning: 226,
  },
  quarter: {
    name: "Quarter",
    points: [["January", 1284], ["February", 1391], ["March", 1514]],
    orders: 1786,
    fresh: 402,
    returning: 588,
  },
};
const orders = [
  { id: "1048", customer: "Office supplies, 12 items", amount: 14200, status: "Packed" },
  { id: "1047", customer: "Ceiling fans, 4 pieces", amount: 9880, status: "Delivered" },
  { id: "1046", customer: "LED panels, 20 pieces", amount: 21400, status: "Pending" },
  { id: "1045", customer: "Extension boards, 30", amount: 7350, status: "Delivered" },
  { id: "1044", customer: "Wiring bundle", amount: 5120, status: "Pending" },
];
const activity = [
  ["2 min ago", "Payment received for order 1047"],
  ["18 min ago", "Stock updated: LED panels"],
  ["1 hr ago", "New customer added by the sales desk"],
  ["3 hrs ago", "Order 1045 marked as delivered"],
];
const filters = ["All", "Pending", "Packed", "Delivered"];
const dot: Record<string, string> = { Pending: "bg-amber-400", Packed: "bg-cyan", Delivered: "bg-ok" };

export function AnalyticsDemo() {
  const [period, setPeriod] = useState<Period>("week");
  const [picked, setPicked] = useState<number | null>(null);
  const [filter, setFilter] = useState("All");

  const current = data[period];
  const total = current.points.reduce((sum, [, value]) => sum + value, 0) * 1000;
  const top = Math.ceil((Math.max(...current.points.map(([, value]) => value)) * 1.1) / 20) * 20;
  const best = current.points.reduce((a, b, i) => (b[1] > current.points[a][1] ? i : a), 0);
  const shown = current.points[picked ?? best];
  const customers = current.fresh + current.returning;
  const panel = "rounded-xl border border-line bg-white/[0.035] p-4";

  return (
    <div className="demo h-full bg-[#0c1429] text-fg">
      <div className="p-4 @3xl:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-xl font-bold">Business overview<span className="block text-xs font-normal tracking-normal text-mist">Sample electrical wholesaler</span></h3>
          <div role="group" aria-label="Period" className="flex gap-1 rounded-xl border border-line p-1">
            {(Object.keys(data) as Period[]).map((key) => (
              <button key={key} type="button" aria-pressed={period === key} onClick={() => { setPeriod(key); setPicked(null); }} className="min-h-9 rounded-lg px-3 font-semibold text-mist aria-pressed:bg-blue aria-pressed:text-white">{data[key].name}</button>
            ))}
          </div>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3 @3xl:grid-cols-4">
          <Stat className="border-line bg-white/[0.035]" label="Revenue" value={rupees(total)} />
          <Stat className="border-line bg-white/[0.035]" label="Orders" value={current.orders.toLocaleString("en-IN")} />
          <Stat className="border-line bg-white/[0.035]" label="Average order" value={rupees(Math.round(total / current.orders))} />
          <Stat className="border-line bg-white/[0.035]" label="Customers" value={customers.toLocaleString("en-IN")} />
        </div>

        <div className="mt-3 grid grid-cols-1 gap-3 @3xl:grid-cols-[1.7fr_1fr]">
          <section className={panel}>
            <div className="flex items-baseline justify-between">
              <h4 className="font-semibold">Revenue</h4>
              <p role="status" className="text-mist">{shown[0]}: <span className="font-semibold text-fg">{rupees(shown[1] * 1000)}</span></p>
            </div>
            <div className="relative mt-4 h-48 border-b border-line-strong pl-10">
              {[1, 0.5].map((level) => (
                <span key={level} aria-hidden="true" className="absolute inset-x-0 border-t border-line" style={{ bottom: `${level * 92}%` }}>
                  <span className="absolute -top-2 bg-[#101830] pr-2 text-xs tabular-nums text-mist">{(top * level).toLocaleString("en-IN")}k</span>
                </span>
              ))}
              <div className="relative flex h-full items-end justify-around gap-2">
                {current.points.map(([name, value], index) => (
                  <button
                    key={name}
                    type="button"
                    aria-label={`${name}, ${rupees(value * 1000)}`}
                    onMouseEnter={() => setPicked(index)}
                    onFocus={() => setPicked(index)}
                    onClick={() => setPicked(index)}
                    className="flex h-full max-w-20 flex-1 items-end"
                  >
                    <span className={`block w-full rounded-t-md transition-[height,background-color] duration-500 ease-glide ${index === (picked ?? best) ? "bg-blue-lit" : "bg-blue"}`} style={{ height: `${(value / top) * 92}%` }} />
                  </button>
                ))}
              </div>
            </div>
            <div aria-hidden="true" className="mt-2 flex justify-around gap-2 pl-10 text-xs text-mist">
              {current.points.map(([name]) => <span key={name} className="max-w-20 flex-1 text-center">{name}</span>)}
            </div>
          </section>
          <section className={panel}>
            <h4 className="font-semibold">Customers</h4>
            <div className="mt-5 flex h-3 gap-0.5 overflow-hidden rounded-full" aria-hidden="true">
              <span className="bg-violet transition-[width] duration-500" style={{ width: `${(current.returning / customers) * 100}%` }} />
              <span className="flex-1 bg-cyan" />
            </div>
            <dl className="mt-4 space-y-2">
              <div className="flex items-center gap-2"><dt className="flex items-center gap-2"><span className="size-2.5 rounded-sm bg-violet" />Returning</dt><dd className="ml-auto font-semibold">{current.returning}</dd></div>
              <div className="flex items-center gap-2"><dt className="flex items-center gap-2"><span className="size-2.5 rounded-sm bg-cyan" />New</dt><dd className="ml-auto font-semibold">{current.fresh}</dd></div>
            </dl>
            <p className="mt-5 border-t border-line pt-4 text-mist">{Math.round((current.returning / customers) * 100)}% of customers in this period had bought before.</p>
          </section>
          <section className={panel}>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h4 className="font-semibold">Recent orders</h4>
              <div role="group" aria-label="Order status" className="flex flex-wrap gap-1">
                {filters.map((item) => <button key={item} type="button" aria-pressed={filter === item} onClick={() => setFilter(item)} className="min-h-9 rounded-lg px-2.5 text-mist aria-pressed:bg-white/12 aria-pressed:font-semibold aria-pressed:text-fg">{item}</button>)}
              </div>
            </div>
            <ul className="mt-2 divide-y divide-line">
              {orders.filter((item) => filter === "All" || item.status === filter).map((item) => (
                <li key={item.id} className="flex items-center gap-3 py-2.5">
                  <span className="tabular-nums text-mist">{item.id}</span>
                  <span className="min-w-0 flex-1 font-medium">{item.customer}<span className="flex items-center gap-1.5 font-normal text-mist"><span className={`size-1.5 rounded-full ${dot[item.status]}`} />{item.status}</span></span>
                  <span className="font-semibold tabular-nums">{rupees(item.amount)}</span>
                </li>
              ))}
            </ul>
          </section>
          <section className={panel}>
            <h4 className="font-semibold">Activity</h4>
            <ol className="mt-3 space-y-4 border-l border-line-strong pl-4">
              {activity.map(([time, text]) => <li key={text} className="relative"><span className="absolute -left-[1.2rem] top-1.5 size-2 rounded-full bg-violet-lit" />{text}<span className="block text-mist">{time}</span></li>)}
            </ol>
          </section>
        </div>
      </div>
    </div>
  );
}
