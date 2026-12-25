import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: { absolute: "Page not found | BSB Technologies" }, robots: { index: false } };

export default function NotFound() {
  return (
    <div className="shell grid min-h-[60vh] content-center py-24">
      <h1 className="title-lg">This page doesn&apos;t exist</h1>
      <p className="mt-4 max-w-lg text-lg leading-relaxed text-mist">The link may be old or mistyped. Start from the home page, or tell us what you were looking for.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/" className="btn btn-primary">Go to the home page</Link>
        <Link href="/contact/" className="btn btn-ghost">Contact us</Link>
      </div>
    </div>
  );
}
