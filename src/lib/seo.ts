import type { Metadata } from "next";
import { propertyHref, type Property } from "@/data/properties";
import { fill, getDict, localePath, plural, type Dict, type Lang } from "@/i18n";

/** Canonical URL of this language plus hreflang links to the other one. */
export const alternates = (lang: Lang, path: string): Metadata["alternates"] => ({
  canonical: localePath(lang, path),
  languages: { th: path, en: localePath("en", path), "x-default": path },
});

export function categoryMetadata(lang: Lang, page: keyof Dict["pages"]): Metadata {
  const { title, description } = getDict(lang).pages[page];
  const path = `/${page}`;
  return {
    title,
    description,
    alternates: alternates(lang, path),
    openGraph: { url: localePath(lang, path), title: `${title} | Andaman Living Phuket`, description },
  };
}

export function propertyMetadata(p: Property, lang: Lang): Metadata {
  const { property: t, unit } = getDict(lang);
  const path = propertyHref(p);
  const title = fill(p.tx === "เช่า" ? t.titleRent : t.titleSale, { name: p.name, type: t.type[p.category], price: p.priceText });
  const description = fill(p.beds > 0 ? t.description : t.descriptionLand, {
    type: p.typeShort,
    beds: plural(p.beds, unit.bedroom),
    baths: plural(p.baths, unit.bathroom),
    area: p.area,
    location: p.location,
    price: p.priceText,
    summary: p.summary,
  });
  const g = p.detail.gallery[0];
  return {
    title,
    description,
    alternates: alternates(lang, path),
    openGraph: {
      type: "website",
      url: localePath(lang, path),
      title: `${p.name} | Andaman Living Phuket`,
      description,
      images: g ? [{ url: g.src, width: g.width, height: g.height, alt: g.alt }] : undefined,
    },
  };
}
