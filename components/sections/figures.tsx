"use client";

import { useEffect, useRef, useState } from "react";
import { industries } from "@/data/industries";
import { solutions } from "@/data/solutions";

/** Only facts that this website itself can prove. Never add client counts here unless they are real. */
const figures = [
  { prefix: "₹", value: 0, label: "Upfront development fee" },
  { prefix: "", value: solutions.length, label: "Digital solutions" },
  { prefix: "", value: industries.length, label: "Industry verticals" },
];

function Count({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [value, setValue] = useState(to);
  useEffect(() => {
    if (!ref.current || !to || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer: ReturnType<typeof setInterval>;
    const watcher = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      watcher.disconnect();
      let step = 0;
      setValue(0);
      timer = setInterval(() => {
        step += 1;
        setValue(step);
        if (step >= to) clearInterval(timer);
      }, 1200 / to);
    });
    watcher.observe(ref.current);
    return () => { watcher.disconnect(); clearInterval(timer); };
  }, [to]);
  return <span ref={ref}>{value}</span>;
}

export function Figures() {
  return (
    <section className="py-16 md:py-24" aria-label="At a glance">
      <dl className="mx-auto flex max-w-[60rem] justify-between gap-4 px-4 py-6 md:pb-6 md:pt-20 lg:px-0">
        {figures.map((item) => (
          <div key={item.label} className="flex flex-col-reverse">
            <dt className="text-metal text-xs md:text-base">{item.label}</dt>
            <dd className="figure text-metal w-fit"><span aria-hidden="true">{item.prefix}<Count to={item.value} /></span><span className="sr-only">{item.prefix}{item.value}</span></dd>
          </div>
        ))}
      </dl>
      <p className="mt-4 px-4 text-center text-xs text-mist">The project itself has a price. Scope and payment terms are agreed before development.</p>
    </section>
  );
}
