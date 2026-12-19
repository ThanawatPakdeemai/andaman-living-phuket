import type { MetadataRoute } from "next";
import { propertyHref } from "@/data/properties";
import { getProperties } from "@/lib/catalog";
import { abs } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages = ["/", "/home", "/condominium", "/land", "/loan-calculator", "/contact-us", "/book-viewing"].map((p) => ({ url: abs(p), changeFrequency: "weekly" as const, priority: p === "/" ? 1 : 0.7 }));
  const items = (await getProperties()).map((p) => ({ url: abs(propertyHref(p)), changeFrequency: "weekly" as const, priority: 0.8 }));
  return [...pages, ...items];
}
