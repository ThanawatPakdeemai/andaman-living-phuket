import type { Property } from "../data/properties";
import data from "./listings.en.json" with { type: "json" };

// The sheet is Thai-only, so English is looked up by the exact Thai text. If the owner edits a Thai text,
// its old translation stops matching instead of showing outdated facts.
const text: Record<string, string> = data.text;
const photos: Record<string, string> = data.photos;
/** Thai letters; leaves out ฿, which sits in the same Unicode block. */
export const thai = /[\u0E01-\u0E3A\u0E40-\u0E5B]/;

const count = (n: string, noun: string) => `${n} ${noun}${n === "1" ? "" : "s"}`;
const wah = (n: string) => `${Number(n).toLocaleString("en-US")} sq wah (${(Number(n) * 4).toLocaleString("en-US")} sq m)`;
const patterns: [RegExp, (...m: string[]) => string][] = [
  [/^([\d.]+) ห้องนอน$/, (_, n) => count(n, "bedroom")],
  [/^([\d.]+) ห้องน้ำ$/, (_, n) => count(n, "bathroom")],
  [/^([\d.]+) ตร\.ม\.$/, (_, n) => `${Number(n).toLocaleString("en-US")} sq m`],
  [/^([\d.]+) ตร\.ว\.(?: \([\d.]+ ตร\.ม\.\))?$/, (_, n) => wah(n)],
  [/^ชั้น (\d+)$/, (_, n) => n],
  [/^(\d+) นาที$/, (_, n) => `${n} min`],
  [/^ประมาณ ([\d.]+) ม\.$/, (_, n) => `Approx. ${n} m`],
  [/^(\d+)% ของจำนวนยูนิต$/, (_, n) => `${n}% of units`],
  [/^(฿[\d,]+) \/ เดือน$/, (_, a) => `${a} / month`],
  [/^เช่า (฿[\d,]+) \/ เดือน หรือขาย (฿[\d,]+)$/, (_, a, b) => `Rent: ${a} / month · Sale: ${b}`],
  [/^(฿[\d,]+) \/ ตารางเมตร$/, (_, a) => `${a} / sq m`],
  [/^(฿[\d,]+) \/ ตารางเมตร \/ เดือน$/, (_, a) => `${a} / sq m / month`],
];

/** English for one Thai listing text; text with no translation yet is returned unchanged. */
export function en(s: string): string {
  if (!thai.test(s)) return text[s] ?? s;
  if (text[s]) return text[s];
  for (const [re, to] of patterns) {
    const m = re.exec(s);
    if (m) return to(...m);
  }
  const parts = s.split(", ");
  return parts.length > 1 && parts.every((p) => text[p]) ? parts.map((p) => text[p]).join(", ") : s;
}

/** The same listing with every shown text in English. Ids, category, tx and numbers stay as they are. */
export function toEnglish(p: Property): Property {
  const d = p.detail;
  const typeShort = en(p.typeShort), location = en(p.location), area = en(p.area);
  const type = typeShort.toLowerCase();
  const title = thai.test(p.name) ? `${typeShort} in ${location}` : p.name;
  const rooms = p.beds > 0 ? `${p.beds}-bedroom, ${p.baths}-bathroom ${type}` : type;
  // Built from the numbers when a new or edited listing has no translated prose yet.
  const prose = (s: string) => (thai.test(en(s)) ? `This ${rooms} is in ${location} and has an area of ${area}.` : en(s));
  const pair = <T extends { label: string; value: string }>(x: T) => ({ ...x, label: en(x.label), value: en(x.value) });
  return {
    ...p,
    title,
    name: title,
    address: en(p.address),
    location,
    priceText: en(p.priceText),
    psmText: en(p.psmText),
    area,
    typeShort,
    summary: prose(p.summary),
    detail: {
      ...d,
      badge: en(d.badge),
      specs: d.specs.map(pair),
      descriptionTitle: en(d.descriptionTitle),
      description: prose(d.description),
      rows: d.rows.map(pair),
      featuresTitle: en(d.featuresTitle),
      features: d.features.map((f) => ({ ...f, label: en(f.label) })),
      nearby: d.nearby?.map((n) => ({ name: en(n.name), time: en(n.time) })),
      mortgageLabel: en(d.mortgageLabel),
      agentNote: en(d.agentNote),
      gallery: d.gallery.map((g) => {
        const subject = photos[g.alt.endsWith(` ${p.name}`) ? g.alt.slice(0, -p.name.length - 1) : g.alt];
        return { ...g, alt: subject ? `${subject} – ${title}` : title, thumbAlt: photos[g.thumbAlt] ?? title };
      }),
    },
  };
}
