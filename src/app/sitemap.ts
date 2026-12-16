import type { MetadataRoute } from "next";
import { properties, propertyHref } from "@/data/properties";
import { abs } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["/", "/home", "/condominium", "/land", "/loan-calculator", "/contact-us", "/book-viewing"].map((p) => ({ url: abs(p), changeFrequency: "weekly" as const, priority: p === "/" ? 1 : 0.7 }));
  const items = properties.map((p) => ({ url: abs(propertyHref(p)), changeFrequency: "weekly" as const, priority: 0.8 }));
  return [...pages, ...items];
}
