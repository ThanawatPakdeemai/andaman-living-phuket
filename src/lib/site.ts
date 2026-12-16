export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://andamanliving.th").replace(/\/$/, "");

export const site = {
  name: "Andaman Living Phuket",
  tagline: "Phuket Real Estate",
  description:
    "ค้นหา ซื้อขาย เช่า บ้านเดี่ยว ทาวน์โฮม คอนโดมิเนียมในภูเก็ตและหมู่เกาะอันดามัน พร้อมเครื่องมือคำนวณสินเชื่อบ้านและทีมเอเจนต์ท้องถิ่น",
  lineId: "@andamanliving.phuket",
  phone: "076-248-900",
  phoneHref: "tel:+6676248900",
  email: "hello@andamanliving.th",
  address: "88/12 ถนนเจ้าฟ้าตะวันตก ต.วิชิต อ.เมืองภูเก็ต จ.ภูเก็ต 83000",
  lineUrl: "https://line.me/R/ti/p/%40andamanliving.phuket",
};

export const abs = (path: string) => `${SITE_URL}${path}`;
