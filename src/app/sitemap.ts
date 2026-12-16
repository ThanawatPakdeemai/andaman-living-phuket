import type { MetadataRoute } from "next";
import { properties } from "@/data/properties";
import { abs } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["/", "/loan-calculator", "/contact-us", "/book-viewing"].map((p) => ({ url: abs(p), changeFrequency: "weekly" as const, priority: p === "/" ? 1 : 0.7 }));
  const items = properties.filter((p) => p.slug).map((p) => ({ url: abs(`/${p.slug}`), lastModified: p.postedISO, changeFrequency: "weekly" as const, priority: 0.8 }));
  return [...pages, ...items];
}
