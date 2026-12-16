import type { Metadata } from "next";
import { propertyHref, type Property } from "@/data/properties";

export function propertyMetadata(p: Property): Metadata {
  const path = propertyHref(p);
  const title = `${p.name} — ${p.category}${p.tx === "เช่า" ? "ให้เช่า" : "ขาย"} ${p.priceText}`;
  const rooms = p.beds > 0 ? ` ${p.beds} ห้องนอน ${p.baths} ห้องน้ำ` : "";
  const description = `${p.typeShort}${rooms} ${p.area} ที่ ${p.location} ภูเก็ต ${p.priceText}. ${p.summary}`;
  const g = p.detail.gallery[0];
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      url: path,
      title: `${p.name} | Andaman Living Phuket`,
      description,
      images: g ? [{ url: g.src, width: g.width, height: g.height, alt: g.alt }] : undefined,
    },
  };
}
