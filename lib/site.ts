import type { Metadata } from "next";
import { company } from "@/config/company";

export const basePath = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(/\/+$/, "");
const origin = (process.env.NEXT_PUBLIC_SITE_ORIGIN || "http://localhost:3000").replace(/\/+$/, "");

/** Path to a file in /public. next/link adds the base path itself; plain tags need this. */
export const asset = (path: string) => `${basePath}${path}`;

/** Absolute URL, base path included. */
export const absoluteUrl = (path = "/") => `${origin}${basePath}${path}`;

export function pageMeta({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const url = absoluteUrl(path);
  const image = {
    url: absoluteUrl("/brand/og.png"),
    width: 1200,
    height: 630,
    alt: `${company.name}. ${company.tagline}`,
  };
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: "en_IN",
      siteName: company.name,
      title,
      description,
      url,
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description, images: [image.url] },
  };
}
