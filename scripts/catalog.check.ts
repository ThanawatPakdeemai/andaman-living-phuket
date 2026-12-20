import assert from "node:assert/strict";
import { fromCatalog, type CatalogRow } from "../src/data/properties.ts";

const row = (o: Partial<CatalogRow>): CatalogRow => ({ property_id: "DEMO-X", deal_type: "sale", price_thb: 1, bedrooms: 0, bathrooms: 0, area_sqm: 1, ...o });
const url = (slug: string) => `https://andaman-living-phuket.vercel.app/property/${slug}`;

// Known published listings retain their established order, layout and booking slugs.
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

const fresh = row({
  property_id:"PKT-REAL_001",property_type:"pool_villa",title_th:"พูลวิลล่าทดสอบใหม่",title_en:"New listing",
  area:"Rawai", listing_url:url("qa-new-villa"),image_url:"https://images.example.com/new.jpg",
  price_thb:2_500_000,bedrooms:3,bathrooms:2,area_sqm:180,
  summary_th:"ข้อมูลชีต", description_th:"รายละเอียดจริง", details_th:"วิว | ทะเล", features_th:"สระว่ายน้ำ",
  nearby_th:"หาด | 5 นาที"
});
const [freshProperty] = fromCatalog([fresh]);
assert.equal(freshProperty.slug,"qa-new-villa");
assert.equal(freshProperty.id,"qa-new-villa");
assert.equal(freshProperty.title,"พูลวิลล่าทดสอบใหม่");
assert.equal(freshProperty.location,"ราไวย์");
assert.equal(freshProperty.priceText,"฿2,500,000");
assert.equal(freshProperty.area,"180 ตร.ม.");
assert.equal(freshProperty.detail.gallery[0].src,fresh.image_url);
assert.equal(freshProperty.detail.rows.find(r=>r.label==="วิว")?.value,"ทะเล");
assert.equal(freshProperty.detail.nearby?.[0].time,"5 นาที");
assert.equal(fromCatalog([{...fresh,listing_url:"",image_url:""}])[0].slug,"pkt-real_001");
assert.equal(fromCatalog([{...fresh,listing_url:"https://bad.example/property/../evil",image_url:"javascript:alert(1)"}])[0].detail.gallery[0].src,"/images/logo.avif");
assert.equal(fromCatalog([{...fresh,property_id:"bad/id",listing_url:""}]).length,0);
assert.equal(fromCatalog([{...fresh,price_thb:0}]).length,0);
assert.equal(fromCatalog([fresh,{...fresh,property_id:"PKT-REAL_002"}]).length,0);
assert.equal(fromCatalog([fresh,{...fresh,property_id:"PKT-REAL_002",deal_type:"rent",area:"Patong"}]).length,0);
const dual=fromCatalog([fresh,{...fresh,property_id:"PKT-REAL_002",deal_type:"rent",price_thb:80000}])[0];
assert.equal(dual.salePrice,2500000);
assert.equal(dual.priceText,"เช่า ฿80,000 / เดือน หรือขาย ฿2,500,000");
assert.equal(fromCatalog([{...fresh,listing_url:url("bangtao-villa-b")}])[0].detail.gallery.length,6);
assert.deepEqual(fromCatalog([]), []);
console.log("catalog ok");
