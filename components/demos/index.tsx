"use client";

import { RotateCcw } from "lucide-react";
import { useState } from "react";
import { Stage } from "@/components/ui/stage";
import type { Project } from "@/data/products";
import { AnalyticsDemo } from "./analytics";
import { ClinicDemo } from "./clinic";
import { MobileDemo, MobilePreview } from "./mobile";
import { PharmacyDemo } from "./pharmacy";
import { SchoolDemo } from "./school";
import { StoreDemo } from "./store";

type DemoName = NonNullable<Project["demo"]>;

/** Register a new interactive demo here, then use its key in data/products.ts. */
const demos: Record<DemoName, { live: React.ComponentType; preview?: React.ComponentType }> = {
  school: { live: SchoolDemo },
  clinic: { live: ClinicDemo },
  pharmacy: { live: PharmacyDemo },
  analytics: { live: AnalyticsDemo },
  store: { live: StoreDemo },
  mobile: { live: MobileDemo, preview: MobilePreview },
};

/** The real demo, drawn small and switched off, as the picture on a project card. */
export function DemoPreview({ name, height = 510 }: { name: DemoName; height?: number }) {
  const Preview = demos[name].preview ?? demos[name].live;
  return (
    <Stage width={1000} height={height} className="overflow-hidden">
      <Preview />
    </Stage>
  );
}

export function LiveDemo({ name, title, label, heading: Heading = "h2" }: { name: DemoName; title: string; label: string; heading?: "h2" | "h3" }) {
  const [run, setRun] = useState(0);
  const Demo = demos[name].live;
  return (
    <section aria-label={`${title}, interactive demo`} className="overflow-hidden rounded-2xl border border-line-strong shadow-[0_50px_100px_-40px_rgb(0_113_178/0.8)]">
      <div className="flex items-center justify-between gap-3 border-b border-line bg-panel py-1.5 pl-4 pr-1.5 text-sm">
        <p><span className="font-semibold">{label}.</span> <span className="text-mist">All names and figures are invented.</span></p>
        <button type="button" onClick={() => setRun(run + 1)} className="inline-flex min-h-10 shrink-0 items-center gap-2 rounded-lg px-3 font-medium text-mist hover:bg-raised hover:text-fg">
          <RotateCcw aria-hidden="true" className="size-4" />Reset
        </button>
      </div>
      <Heading className="sr-only">{title}, interactive demo</Heading>
      <Demo key={run} />
    </section>
  );
}
