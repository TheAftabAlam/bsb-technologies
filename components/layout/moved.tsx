import type { Metadata } from "next";
import Link from "next/link";
import { absoluteUrl } from "@/lib/site";

/** GitHub Pages can't redirect, so pages that moved send visitors on themselves. */
export const movedMeta = (to: string): Metadata => ({
  title: { absolute: "This page has moved | BSB Technologies" },
  robots: { index: false },
  alternates: { canonical: absoluteUrl(to) },
});

export function Moved({ to }: { to: string }) {
  return (
    <div className="shell grid min-h-[60vh] content-center">
      <meta httpEquiv="refresh" content={`0; url=${absoluteUrl(to)}`} />
      <h1 className="title-lg">This page has moved</h1>
      <Link href={to} className="btn btn-primary mt-8 justify-self-start">Go to the new page</Link>
    </div>
  );
}
