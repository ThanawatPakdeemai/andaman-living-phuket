export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://andaman-living-phuket.vercel.app"
).replace(/\/$/, "");

export const site = {
  name: "Andaman Living Phuket",
  tagline: "Phuket Real Estate",
  description:
    "ค้นหา ซื้อขาย พูลวิลล่า คอนโดมิเนียม ที่ดินในภูเก็ตและหมู่เกาะอันดามัน พร้อมเครื่องมือคำนวณสินเชื่อบ้านและทีมเอเจนต์ท้องถิ่น",
  lineId: "@497vvrfv",
  phone: "076-999-999",
  phoneHref: "tel:+6676999999",
  email: "boycs.thanawat@gmail.com",
  address: "---",
  lineUrl: "https://lin.ee/sewPlE4",
};

export const abs = (path: string) => path.startsWith("https://") ? path : `${SITE_URL}${path}`;
