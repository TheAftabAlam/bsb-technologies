"use client";

import { m } from "framer-motion";
import { Plus } from "lucide-react";
import { useState } from "react";
import { faqs } from "@/data/content";

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="border-b border-line">
      {faqs.map((faq, index) => {
        const expanded = open === index;
        return (
          <div key={faq.question} className="border-t border-line">
            <h3>
              <button
                type="button"
                id={`faq-${index}`}
                aria-expanded={expanded}
                aria-controls={`faq-answer-${index}`}
                onClick={() => setOpen(expanded ? null : index)}
                className="flex w-full items-center justify-between gap-6 py-5 text-left text-lg font-semibold tracking-tight transition-colors hover:text-blue-lit"
              >
                {faq.question}
                <Plus aria-hidden="true" className={`size-5 shrink-0 text-blue-lit transition-transform duration-300 ${expanded ? "rotate-45" : ""}`} />
              </button>
            </h3>
            <m.div
              id={`faq-answer-${index}`}
              role="region"
              aria-labelledby={`faq-${index}`}
              inert={!expanded}
              initial={false}
              animate={{ height: expanded ? "auto" : 0, opacity: expanded ? 1 : 0 }}
              transition={{ duration: 0.3, ease: [0.22, 0.8, 0.24, 1] }}
              className="overflow-hidden"
            >
              <p className="max-w-2xl pb-6 leading-relaxed text-mist">{faq.answer}</p>
            </m.div>
          </div>
        );
      })}
    </div>
  );
}
