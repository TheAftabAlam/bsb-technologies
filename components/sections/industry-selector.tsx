"use client";

import { AnimatePresence, m } from "framer-motion";
import { useRef, useState } from "react";
import { industries } from "@/data/industries";
import { IndustryDetail } from "./industry-detail";

export function IndustrySelector() {
  const [index, setIndex] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const industry = industries[index];

  const onKeyDown = (event: React.KeyboardEvent) => {
    const last = industries.length - 1;
    const next = {
      ArrowRight: index === last ? 0 : index + 1,
      ArrowDown: index === last ? 0 : index + 1,
      ArrowLeft: index === 0 ? last : index - 1,
      ArrowUp: index === 0 ? last : index - 1,
      Home: 0,
      End: last,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    setIndex(next);
    tabs.current[next]?.focus();
  };

  return (
    <div>
      <div
        role="tablist"
        aria-label="Choose your industry"
        onKeyDown={onKeyDown}
        className="grid grid-cols-2 gap-1.5 rounded-2xl border border-line bg-night p-1.5 sm:grid-cols-3 xl:grid-cols-6"
      >
        {industries.map((item, i) => (
          <button
            key={item.slug}
            ref={(node) => { tabs.current[i] = node; }}
            type="button"
            role="tab"
            id={`industry-tab-${item.slug}`}
            aria-selected={i === index}
            aria-controls="industry-panel"
            tabIndex={i === index ? 0 : -1}
            onClick={() => setIndex(i)}
            className="min-h-12 rounded-xl px-3 py-2 text-[0.93rem] font-semibold leading-tight text-mist transition-colors duration-200 hover:text-fg aria-selected:bg-raised aria-selected:text-fg aria-selected:shadow-[inset_0_1px_0_rgb(200_215_255/0.16)]"
          >
            {item.label}
          </button>
        ))}
      </div>
      <div
        id="industry-panel"
        role="tabpanel"
        aria-labelledby={`industry-tab-${industry.slug}`}
        className="glass mt-4 overflow-hidden rounded-3xl p-5 sm:p-10 lg:min-h-[35rem] lg:content-center"
      >
        <AnimatePresence mode="wait" initial={false}>
          <m.div
            key={industry.slug}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.24, ease: [0.22, 0.8, 0.24, 1] }}
          >
            <IndustryDetail industry={industry} />
          </m.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
