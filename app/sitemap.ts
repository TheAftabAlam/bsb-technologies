import type { MetadataRoute } from "next";
import { projects } from "@/data/portfolio";
import { absoluteUrl } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["/", "/services/", "/industries/", "/portfolio/", "/about/", "/contact/", "/privacy/"];
  return [...pages, ...projects.map(({ slug }) => `/portfolio/${slug}/`)].map((path) => ({ url: absoluteUrl(path) }));
}
