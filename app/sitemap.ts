import type { MetadataRoute } from "next";
import { projects } from "@/data/products";
import { absoluteUrl } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["/", "/solutions/", "/industries/", "/products/", "/about/", "/contact/", "/privacy/"];
  return [...pages, ...projects.map(({ slug }) => `/products/${slug}/`)].map((path) => ({ url: absoluteUrl(path) }));
}
