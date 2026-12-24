import assert from "node:assert/strict";
import { fromCatalog, properties, type CatalogRow } from "../src/data/properties.ts";
import en from "../src/i18n/en.json" with { type: "json" };
import listings from "../src/i18n/listings.en.json" with { type: "json" };
import { thai, toEnglish } from "../src/i18n/property-en.ts";
import th from "../src/i18n/th.json" with { type: "json" };

const flat = (o: unknown, at = ""): [string, string][] =>
  Object.entries(o ?? {}).flatMap(([k, v]) => (typeof v === "string" ? [[at + k, v] as [string, string]] : flat(v, `${at}${k} > `)));
const placeholders = (s: string) => (s.match(/\{\w+\}/g) ?? []).sort().join();

// Both languages have the same texts with the same placeholders, and no Thai is left in English.
const enTexts = new Map(flat(en));
assert.deepEqual([...enTexts.keys()], flat(th).map(([k]) => k));
for (const [k, s] of flat(th)) assert.equal(placeholders(enTexts.get(k)!), placeholders(s), k);
for (const [k, s] of [...enTexts, ...flat(listings)]) assert.ok(s.trim() && !thai.test(s), `${k}: ${s}`);

// Every text of every built-in listing is translated (category and tx are ids, not shown text).
const shown = (p: object) => flat({ ...p, category: "-", tx: "-", detail: { ...(p as typeof properties[0]).detail, contactTitle: "-" } });
for (const p of properties) for (const [k, s] of shown(toEnglish(p))) assert.ok(!thai.test(s), `${p.slug} ${k}: ${s}`);

const row: CatalogRow = {
  property_id: "PKT-1", property_type: "pool_villa", deal_type: "rent", title_th: "พูลวิลล่าใหม่", title_en: "New Villa", area: "Rawai",
  price_thb: 80_000, bedrooms: 1, bathrooms: 2, area_sqm: 180, summary_th: "ข้อความใหม่", description_th: "ข้อความใหม่", details_th: "ที่จอดรถ | 9 คัน",
};
const [p] = fromCatalog([row, { ...row, deal_type: "sale", price_thb: 2_500_000 }]).map(toEnglish);
assert.equal(p.title, "New Villa");
assert.equal(p.address, "Rawai, Phuket");
assert.equal(p.priceText, "Rent: ฿80,000 / month · Sale: ฿2,500,000");
assert.equal(p.psmText, "฿444 / sq m / month");
assert.deepEqual(p.detail.specs.map((s) => s.value), ["1 bedroom", "2 bathrooms", "180 sq m"]);
// New sheet text without a translation: prose is built from the numbers, facts are kept in Thai rather than dropped.
assert.equal(p.summary, "This 1-bedroom, 2-bathroom pool villa is in Rawai and has an area of 180 sq m.");
assert.deepEqual(p.detail.rows.at(-1), { label: "Parking", value: "9 คัน" });
console.log("i18n ok");
