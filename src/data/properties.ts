export type Category = "บ้าน" | "ทาวน์โฮม" | "คอนโดมิเนียม";
export type Tx = "ซื้อ" | "เช่า";

export interface Photo {
  src: string;
  alt: string;
  thumbAlt: string;
  width: number;
  height: number;
}

export interface Detail {
  badge: string; // pill on detail page
  /** key spec tiles (4th is land size or year) */
  extraSpec: { label: string; value: string };
  descriptionTitle: string;
  description: string;
  rows: { label: string; value: string; tone?: "tertiary" }[];
  featuresTitle: string;
  features: { icon: string; label: string }[];
  nearbyTitle: string;
  nearby: { name: string; time: string }[];
  mortgageLabel: string;
  agentNote: string;
  contactTitle: string;
  gallery: Photo[];
}

export interface Property {
  id: string;
  /** route of the detail page (/home, /condominium, /townhome); absent = no detail page */
  slug?: "home" | "condominium" | "townhome";
  title: string;
  name: string; // short name for titles / SEO
  address: string;
  location: string; // breadcrumb location
  price: number;
  priceText: string;
  psmText: string;
  beds: number;
  baths: number;
  area: string;
  category: Category;
  typeShort: string;
  tx: Tx;
  tenure: string;
  year: string;
  posted: string;
  postedISO: string;
  summary: string;
  detail?: Detail;
}

const P = {
  similan: { src: "/images/similan.png", width: 800, height: 533 },
  phiphi: { src: "/images/phi-phi.png", width: 678, height: 452 },
  promthep: { src: "/images/promthep.png", width: 500, height: 500 },
};
const photo = (k: keyof typeof P, alt: string, thumbAlt: string): Photo => ({ ...P[k], alt, thumbAlt });

export const properties: Property[] = [
  {
    id: "p1",
    slug: "condominium",
    title: "The Base Central : เดอะ เบส เซ็นทรัล ภูเก็ต, ภูเก็ต",
    name: "The Base Central Phuket",
    address: "ถนน เจ้าฟ้าตะวันตก, วิชิต, เมืองภูเก็ต, ภูเก็ต",
    location: "เมืองภูเก็ต",
    price: 2700000,
    priceText: "฿2,700,000",
    psmText: "฿98,182 / ตารางเมตร",
    beds: 1,
    baths: 1,
    area: "28 ตร.ม.",
    category: "คอนโดมิเนียม",
    typeShort: "คอนโด",
    tx: "ซื้อ",
    tenure: "ขายขาด",
    year: "2020",
    posted: "ลงประกาศไว้เมื่อ Dec 16, 2026 (3h ago)",
    postedISO: "2026-12-16",
    summary: "คอนโดทำเลใจกลางเมืองภูเก็ต ใกล้เซ็นทรัล ภูเก็ต พร้อมสิ่งอำนวยความสะดวกครบครัน สระว่ายน้ำและฟิตเนส",
    detail: {
      badge: "ขายขาด · พร้อมเข้าอยู่",
      extraSpec: { label: "ปีที่สร้างเสร็จ", value: "2020" },
      descriptionTitle: "รายละเอียดโครงการ",
      description:
        "คอนโดมิเนียมสไตล์รีสอร์ตใจกลางเมืองภูเก็ต ติดถนนเจ้าฟ้าตะวันตก ตรงข้ามเซ็นทรัล ภูเก็ต เดินทางสะดวกสู่ย่านเมืองเก่า หาดป่าตอง และโซนราไวย์ ห้องตกแต่งครบพร้อมเข้าอยู่ ชั้น 8 วิวสระว่ายน้ำและทิวเขาเขียวขจีของเกาะภูเก็ต",
      rows: [
        { label: "ประเภทอสังหาฯ", value: "คอนโดมิเนียม" },
        { label: "กรรมสิทธิ์", value: "ขายขาด (Freehold)", tone: "tertiary" },
        { label: "ชั้น / อาคาร", value: "ชั้น 8 · อาคาร A" },
        { label: "ค่าส่วนกลาง", value: "฿55 / ตร.ม. / เดือน" },
      ],
      featuresTitle: "สิ่งอำนวยความสะดวก",
      features: [
        { icon: "pool", label: "สระว่ายน้ำระบบเกลือ" },
        { icon: "fitness_center", label: "ฟิตเนสวิวสวน" },
        { icon: "laptop_mac", label: "Co-Working Space" },
        { icon: "park", label: "สวนพักผ่อนสีเขียว" },
        { icon: "local_parking", label: "ที่จอดรถ" },
        { icon: "verified_user", label: "รปภ. 24 ชม. & CCTV" },
      ],
      nearbyTitle: "สถานที่ใกล้เคียงในภูเก็ต",
      nearby: [
        { name: "เซ็นทรัล ภูเก็ต (ฟลอเรสต้า)", time: "2 นาที" },
        { name: "โรงพยาบาลกรุงเทพภูเก็ต", time: "8 นาที" },
        { name: "ย่านเมืองเก่าภูเก็ต", time: "10 นาที" },
        { name: "หาดป่าตอง", time: "20 นาที" },
      ],
      mortgageLabel: "ประมาณการผ่อนชำระ",
      agentNote: "นัดชมห้องจริงหรือสอบถามโปรโมชันพิเศษ",
      contactTitle: "สนใจสอบถามโครงการ The Base Central Phuket",
      gallery: [
        photo("similan", "ภาพภายนอกโครงการ เดอะ เบส เซ็นทรัล ภูเก็ต", "ภายนอกอาคาร"),
        photo("phiphi", "ห้องนั่งเล่นตกแต่งครบสไตล์โมเดิร์นทรอปิคอล", "ห้องนั่งเล่น"),
        photo("promthep", "สระว่ายน้ำระบบเกลือบรรยากาศรีสอร์ต", "สระว่ายน้ำ"),
      ],
    },
  },
  {
    id: "p2",
    slug: "home",
    title: "Andaman Cove Villa : อันดามัน โคฟ วิลล่า ราไวย์, ภูเก็ต",
    name: "Andaman Cove Villa Rawai",
    address: "ถนน วิเศษ, ราไวย์, เมืองภูเก็ต, ภูเก็ต",
    location: "ราไวย์, เมืองภูเก็ต",
    price: 8900000,
    priceText: "฿8,900,000",
    psmText: "฿49,444 / ตารางเมตร",
    beds: 3,
    baths: 3,
    area: "180 ตร.ม.",
    category: "บ้าน",
    typeShort: "บ้านเดี่ยว",
    tx: "ซื้อ",
    tenure: "ขายขาด",
    year: "2023",
    posted: "ลงประกาศไว้เมื่อ Dec 15, 2026 (1d ago)",
    postedISO: "2026-12-15",
    summary: "บ้านเดี่ยวสไตล์ทรอปิคอล ใกล้หาดราไวย์และแหลมพรหมเทพ บรรยากาศเงียบสงบ ล้อมรอบด้วยพื้นที่สีเขียว",
    detail: {
      badge: "บ้านเดี่ยว · ขายขาด",
      extraSpec: { label: "ขนาดที่ดิน", value: "68 ตร.ว." },
      descriptionTitle: "รายละเอียดบ้านและโครงการ",
      description:
        "บ้านเดี่ยว 2 ชั้นสไตล์โมเดิร์นทรอปิคอล โซนราไวย์ ภูเก็ต ออกแบบให้โปร่งโล่งรับลมทะเลและแสงธรรมชาติ พร้อมสระว่ายน้ำส่วนตัวและสวนสีเขียวรอบบ้าน เหมาะทั้งอยู่อาศัยเป็นครอบครัวและลงทุนปล่อยเช่าระยะยาว",
      rows: [
        { label: "ประเภทอสังหาฯ", value: "บ้านเดี่ยว 2 ชั้น" },
        { label: "กรรมสิทธิ์", value: "ขายขาด (Freehold)", tone: "tertiary" },
        { label: "ที่จอดรถ", value: "2 คัน (ในร่ม)" },
        { label: "ปีที่สร้างเสร็จ", value: "2023" },
      ],
      featuresTitle: "จุดเด่นและสิ่งอำนวยความสะดวกภายในบ้าน",
      features: [
        { icon: "pool", label: "สระว่ายน้ำส่วนตัว" },
        { icon: "yard", label: "สวนสีเขียวรอบบ้าน" },
        { icon: "kitchen", label: "ครัวฝรั่งบิลท์อิน" },
        { icon: "garage_home", label: "ประตูรั้วอัตโนมัติ" },
        { icon: "solar_power", label: "รองรับโซลาร์รูฟ" },
        { icon: "verified_user", label: "รปภ. โครงการ 24 ชม." },
      ],
      nearbyTitle: "สถานที่ใกล้เคียงโซนราไวย์",
      nearby: [
        { name: "หาดราไวย์", time: "4 นาที" },
        { name: "แหลมพรหมเทพ", time: "7 นาที" },
        { name: "หาดในหาน", time: "8 นาที" },
        { name: "เซ็นทรัล ภูเก็ต", time: "22 นาที" },
      ],
      mortgageLabel: "ประมาณการผ่อนชำระบ้านเดี่ยว",
      agentNote: "นัดชมบ้านตัวอย่างหรือขอแผนผังโฉนด",
      contactTitle: "สนใจสอบถามบ้าน Andaman Cove Villa Rawai",
      gallery: [
        photo("promthep", "ภาพภายนอกบ้านเดี่ยว อันดามัน โคฟ วิลล่า ราไวย์ ภูเก็ต", "ภายนอกตัวบ้านและสวน"),
        photo("phiphi", "ห้องรับแขกวิวสวน", "ห้องรับแขกวิวสวน"),
        photo("similan", "สระว่ายน้ำส่วนตัว", "สระว่ายน้ำส่วนตัว"),
      ],
    },
  },
  {
    id: "p3",
    slug: "townhome",
    title: "Kathu Emerald Townhome : กะทู้ เอเมอรัลด์ ทาวน์โฮม, ภูเก็ต",
    name: "Kathu Emerald Townhome",
    address: "ถนน พระภูเก็ตแก้ว, กะทู้, กะทู้, ภูเก็ต",
    location: "กะทู้, ภูเก็ต",
    price: 3450000,
    priceText: "฿3,450,000",
    psmText: "฿28,750 / ตารางเมตร",
    beds: 3,
    baths: 2,
    area: "120 ตร.ม.",
    category: "ทาวน์โฮม",
    typeShort: "ทาวน์โฮม",
    tx: "ซื้อ",
    tenure: "ขายขาด",
    year: "2022",
    posted: "ลงประกาศไว้เมื่อ Dec 14, 2026 (2d ago)",
    postedISO: "2026-12-14",
    summary: "ทาวน์โฮม 2 ชั้น หน้ากว้าง 5.5 เมตร เดินทางสะดวกเชื่อมต่อตัวเมืองภูเก็ตและหาดป่าตองได้ภายใน 15 นาที",
    detail: {
      badge: "ทาวน์โฮม 2 ชั้น · ขายขาด",
      extraSpec: { label: "ขนาดที่ดิน", value: "21.5 ตร.ว." },
      descriptionTitle: "รายละเอียดโครงการทาวน์โฮม",
      description:
        "ทาวน์โฮม 2 ชั้น หน้ากว้าง 5.5 เมตร ทำเลศักยภาพใจกลางอำเภอกะทู้ เชื่อมต่อตัวเมืองภูเก็ต เซ็นทรัล และหาดป่าตองได้สะดวก ฟังก์ชันครบ 3 ห้องนอน 2 ห้องน้ำ พร้อมลานซักล้างหลังบ้านและคลับเฮาส์ท่ามกลางสวนสีเขียว",
      rows: [
        { label: "ประเภทอสังหาฯ", value: "ทาวน์โฮม 2 ชั้น" },
        { label: "กรรมสิทธิ์", value: "ขายขาด (Freehold)", tone: "tertiary" },
        { label: "หน้ากว้าง / ที่จอดรถ", value: "5.5 ม. · จอดรถ 2 คัน" },
        { label: "ปีที่สร้างเสร็จ", value: "2022" },
      ],
      featuresTitle: "สิ่งอำนวยความสะดวกส่วนกลาง",
      features: [
        { icon: "pool", label: "คลับเฮาส์ & สระว่ายน้ำ" },
        { icon: "park", label: "สวนสาธารณะสีเขียว" },
        { icon: "fitness_center", label: "ฟิตเนส" },
        { icon: "badge", label: "เข้า-ออก Keycard" },
        { icon: "directions_car", label: "ถนนหลักกว้าง 12 ม." },
        { icon: "verified_user", label: "รปภ. 24 ชม. & CCTV" },
      ],
      nearbyTitle: "สถานที่ใกล้เคียงโซนกะทู้",
      nearby: [
        { name: "ม.สงขลานครินทร์ วิทยาเขตภูเก็ต", time: "5 นาที" },
        { name: "เซ็นทรัล ภูเก็ต", time: "8 นาที" },
        { name: "โลตัส เอ็กซ์ตร้า สามกอง", time: "10 นาที" },
        { name: "หาดป่าตอง", time: "15 นาที" },
      ],
      mortgageLabel: "ประมาณการผ่อนชำระทาวน์โฮม",
      agentNote: "นัดชมบ้านตัวอย่างหรือสอบถามโปรโมชัน",
      contactTitle: "สนใจสอบถามทาวน์โฮม Kathu Emerald Townhome",
      gallery: [
        photo("phiphi", "ภาพภายนอกโครงการ กะทู้ เอเมอรัลด์ ทาวน์โฮม ภูเก็ต", "ภายนอกทาวน์โฮม"),
        photo("similan", "ห้องรับแขกและโซนทานอาหาร", "ห้องรับแขกและโซนทานอาหาร"),
        photo("promthep", "คลับเฮาส์และสวนส่วนกลาง", "คลับเฮาส์และสวนส่วนกลาง"),
      ],
    },
  },
  {
    // No detail page in the design set: listing card + modal only.
    id: "p4",
    title: "Laguna Breeze House : ลากูน่า บรีซ เชิงทะเล, ภูเก็ต",
    name: "Laguna Breeze House Cherngtalay",
    address: "ถนน บ้านดอน-เชิงทะเล, เชิงทะเล, ถลาง, ภูเก็ต",
    location: "เชิงทะเล, ถลาง",
    price: 45000,
    priceText: "฿45,000 / เดือน",
    psmText: "สัญญาเช่าขั้นต่ำ 1 ปี",
    beds: 3,
    baths: 2,
    area: "165 ตร.ม.",
    category: "บ้าน",
    typeShort: "บ้านเดี่ยว",
    tx: "เช่า",
    tenure: "เช่า",
    year: "2021",
    posted: "ลงประกาศไว้เมื่อ Dec 14, 2026 (2d ago)",
    postedISO: "2026-12-14",
    summary: "บ้านเดี่ยวพร้อมเข้าอยู่ โซนเชิงทะเล-ลากูน่า ใกล้ชายหาดบางเทาและร้านอาหารนานาชาติ",
  },
];

export const getBySlug = (slug: string) => properties.find((p) => p.slug === slug);
export const categories: ("ทั้งหมด" | Category)[] = ["ทั้งหมด", "บ้าน", "ทาวน์โฮม", "คอนโดมิเนียม"];
