"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { LiveDemo } from "@/components/demos";
import { getProject } from "@/data/products";
import { enquiryHref } from "@/lib/enquiry";

const tabs = [
  { slug: "school-management", label: "School Management", hint: "Mark attendance, record a fee" },
  { slug: "clinic-appointments", label: "Clinic Management", hint: "Book a slot, check a patient in" },
  { slug: "medical-store", label: "Medical Store", hint: "Make a bill, watch stock fall" },
];

export function ProductExperience() {
  const [index, setIndex] = useState(0);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const project = getProject(tabs[index].slug);
  if (!project?.demo) return null;

  const onKeyDown = (event: React.KeyboardEvent) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
    if (!step) return;
    event.preventDefault();
    const next = (index + step + tabs.length) % tabs.length;
    setIndex(next);
    buttons.current[next]?.focus();
  };

  return (
    <div>
      <div role="tablist" aria-label="Product demos" onKeyDown={onKeyDown} className="mx-auto grid max-w-5xl grid-cols-3">
        {tabs.map((tab, i) => (
          <button
            key={tab.slug}
            ref={(node) => { buttons.current[i] = node; }}
            type="button"
            role="tab"
            id={`product-tab-${tab.slug}`}
            aria-selected={i === index}
            aria-controls="product-panel"
            tabIndex={i === index ? 0 : -1}
            onClick={() => setIndex(i)}
            className="self-stretch px-2 py-4 text-center text-mist transition-colors hover:text-fg aria-selected:bg-[#141414] aria-selected:text-fg md:px-6 md:py-7"
          >
            <span className="block text-sm font-semibold md:text-lg">{tab.label}</span>
            <span className="mt-1.5 hidden text-sm md:block">{tab.hint}</span>
          </button>
        ))}
      </div>
      <div id="product-panel" role="tabpanel" aria-labelledby={`product-tab-${project.slug}`} className="mx-auto mt-8 max-w-[72rem]">
        <LiveDemo key={project.slug} name={project.demo} title={project.title} label={project.label} heading="h3" />
      </div>
      <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
        <Link href={enquiryHref({ service: project.formService, category: project.formCategory, about: `something like the ${project.title}` })} className="btn btn-primary">Build Something Similar</Link>
        <Link href="/products/" className="btn btn-ghost">See all product demos</Link>
      </div>
    </div>
  );
}
