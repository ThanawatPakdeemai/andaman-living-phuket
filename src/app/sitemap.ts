import type { MetadataRoute } from "next";
import { propertyHref } from "@/data/properties";
import { getProperties } from "@/lib/catalog";
import { LANGS, localePath } from "@/i18n";
import { abs } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages = ["/", "/home", "/condominium", "/land", "/loan-calculator", "/contact-us", "/book-viewing"].map((p) => ({ path: p, changeFrequency: "weekly" as const, priority: p === "/" ? 1 : 0.7 }));
  const items = (await getProperties()).map((p) => ({ path: propertyHref(p), changeFrequency: "weekly" as const, priority: 0.8 }));
  return [...pages, ...items].flatMap(({ path, ...entry }) => {
    const languages = Object.fromEntries(LANGS.map((l) => [l, abs(localePath(l, path))]));
    return LANGS.map((l) => ({ url: languages[l], alternates: { languages }, ...entry }));
  });
}
