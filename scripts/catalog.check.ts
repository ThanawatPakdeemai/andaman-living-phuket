import assert from "node:assert/strict";
import { fromCatalog, type CatalogRow } from "../src/data/properties.ts";

const row = (o: Partial<CatalogRow>): CatalogRow => ({ property_id: "DEMO-X", deal_type: "sale", price_thb: 1, bedrooms: 0, bathrooms: 0, area_sqm: 1, ...o });
const url = (slug: string) => `https://andaman-living-phuket.vercel.app/property/${slug}`;

// Only sheet-published listings with a static base are shown, in static order.
const list = fromCatalog([
  row({ listing_url: url("bangtao-villa-b"), price_thb: 15_900_000, bedrooms: 3, bathrooms: 3, area_sqm: 230, features_th: "สระว่ายน้ำส่วนตัว\nใหม่", details_th: "ที่จอดรถ | 2 คัน\nใหม่ | ค่า" }),
  row({ listing_url: url("patong-azure-a"), deal_type: "rent", price_thb: 35_000, bedrooms: 2, bathrooms: 2, area_sqm: 65 }),
  row({ listing_url: url("chalong-land"), price_thb: 19_350_000, area_sqm: 2580 }),
  row({ listing_url: url("chalong-land"), deal_type: "rent", price_thb: 80_000, area_sqm: 2580 }),
  row({ listing_url: url("no-photos-yet") }),
  row({}),
]);
assert.deepEqual(list.map((p) => p.slug), ["patong-azure-a", "chalong-land", "bangtao-villa-b"]);

const [condo, land, villa] = list;
assert.equal(condo.tx, "เช่า");
assert.equal(condo.priceText, "฿35,000 / เดือน");
assert.equal(condo.area, "65 ตร.ม.");
assert.ok(condo.psmText.endsWith("/ เดือน"));
assert.equal(condo.detail.specs.find((s) => s.label === "พื้นที่ใช้สอย")?.value, "65 ตร.ม.");

assert.equal(land.tx, "เช่า");
assert.equal(land.price, 80_000);
assert.equal(land.salePrice, 19_350_000);
assert.equal(land.area, "645 ตร.ว.");

assert.equal(villa.price, 15_900_000);
assert.equal(villa.priceText, "฿15,900,000");
assert.equal(villa.detail.rows.find((r) => r.label === "ที่จอดรถ")?.value, "2 คัน");
assert.equal(villa.detail.rows.at(-1)?.label, "ใหม่");
assert.deepEqual(villa.detail.features.map((f) => f.icon), ["pool", "check_circle"]);

assert.deepEqual(fromCatalog([]), []);
console.log("catalog ok");
