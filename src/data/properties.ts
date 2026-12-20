export type Category = "บ้าน" | "คอนโดมิเนียม" | "ที่ดิน";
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
  /** key spec tiles shown under the price (4 fit the layout) */
  specs: { label: string; value: string }[];
  descriptionTitle: string;
  description: string;
  rows: { label: string; value: string; tone?: "tertiary" }[];
  featuresTitle: string;
  features: { icon: string; label: string }[];
  /** only listings with known nearby places (the source data has them for the land plot only) */
  nearby?: { name: string; time: string }[];
  mortgageLabel: string;
  agentNote: string;
  contactTitle: string;
  gallery: Photo[];
}

export interface Property {
  id: string; // same as slug; also the property_id stored with a booking
  slug: string; // detail page: /property/[slug]
  title: string;
  name: string; // short name for titles / SEO
  address: string;
  location: string; // breadcrumb location
  price: number;
  salePrice?: number;
  priceText: string;
  psmText: string;
  beds: number; // 0 for land
  baths: number;
  area: string;
  category: Category;
  typeShort: string;
  tx: Tx;
  summary: string;
  detail: Detail;
}

export const propertyHref = (p: Property) => `/property/${p.slug}`;

const baht = (n: number) => `฿${Math.round(n).toLocaleString("en-US")}`;
const photo = (slug: string, file: string, alt: string, thumbAlt: string, width = 1344, height = 756): Photo => ({
  src: `/images/properties/${slug}/${file}.avif`,
  alt,
  thumbAlt,
  width,
  height,
});

type Kind = "villa" | "condo" | "land";

function gallery(kind: Kind, slug: string, name: string): Photo[] {
  const g = (file: string, thumb: string, alt = thumb) => photo(slug, file, `${alt} ${name}`, thumb);
  if (kind === "land")
    return [
      g("front", "ด้านหน้าที่ดิน"),
      g("left", "ด้านซ้ายมุมที่ดิน"),
      g("right", "ด้านขวาที่ดิน"),
      g("back", "ด้านหลังที่ดิน"),
      photo(slug, "aerial", `แปลนที่ดินมุมสูง (Bird's-Eye View) ${name}`, "แปลนมุมสูง", 1152, 864),
    ];
  const [first, second] = kind === "villa" ? [g("front", "หน้าบ้าน", "ภาพภายนอกและสระว่ายน้ำ"), g("living", "ห้องโถงกลางบ้าน")] : [g("interior", "ในห้องคอนโด"), g("lobby", "ห้องโถงกลางคอนโด")];
  return [first, second, g("bedroom", "ห้องนอน"), g("bathroom", "ห้องน้ำ"), g("plan", "ผังโครงสร้างตัวอย่าง", "ผังโครงสร้างตัวอย่าง")];
}

interface Input {
  slug: string;
  kind: Kind;
  title: string;
  name: string;
  location: string;
  address: string;
  price: number;
  salePrice?: number;
  beds?: number;
  baths?: number;
  /** usable area in sq.m., or land size in sq.wah for land */
  size: number;
  tx?: Tx; // default "ซื้อ"
  psmText?: string; // when the source data states its own per-unit price
  badge: string;
  typeShort: string;
  summary: string;
  description: string;
  specs: Detail["specs"];
  rows: Detail["rows"];
  features: Detail["features"];
  nearby?: Detail["nearby"];
  photos?: Photo[];
}

function listing(i: Input): Property {
  const land = i.kind === "land";
  return {
    id: i.slug,
    slug: i.slug,
    title: i.title,
    name: i.name,
    address: i.address,
    location: i.location,
    price: i.price,
    salePrice: i.salePrice,
    priceText: i.salePrice ? `เช่า ${baht(i.price)} / เดือน หรือขาย ${baht(i.salePrice)}` : i.tx === "เช่า" ? `${baht(i.price)} / เดือน` : baht(i.price),
    psmText: i.psmText ?? `${baht(i.price / i.size)} / ตารางเมตร${i.tx === "เช่า" ? " / เดือน" : ""}`,
    beds: i.beds ?? 0,
    baths: i.baths ?? 0,
    area: land ? `${i.size} ตร.ว.` : `${i.size} ตร.ม.`,
    category: land ? "ที่ดิน" : i.kind === "condo" ? "คอนโดมิเนียม" : "บ้าน",
    typeShort: i.typeShort,
    tx: i.tx ?? "ซื้อ",
    summary: i.summary,
    detail: {
      badge: i.badge,
      specs: i.specs,
      descriptionTitle: land ? "รายละเอียดที่ดิน" : "รายละเอียดโครงการ",
      description: i.description,
      rows: i.rows,
      featuresTitle: land ? "จุดเด่นและศักยภาพ" : "จุดเด่นและสิ่งอำนวยความสะดวก",
      features: i.features,
      nearby: i.nearby,
      mortgageLabel: "ประมาณการผ่อนชำระ",
      agentNote: land ? "สอบถามรายละเอียดที่ดินหรือนัดชมพื้นที่จริง" : "นัดชมทรัพย์จริงหรือสอบถามรายละเอียดเพิ่มเติม",
      contactTitle: `สนใจสอบถามทรัพย์ ${i.name}`,
      gallery: i.photos ?? gallery(i.kind, i.slug, i.name),
    },
  };
}

const condoSpecs = (beds: string, baths: string, area: string, floor: string) => [
  { label: "ห้องนอน", value: beds },
  { label: "ห้องน้ำ", value: baths },
  { label: "พื้นที่ใช้สอย", value: area },
  { label: "ชั้น", value: floor },
];
const villaSpecs = (beds: number, baths: number, usable: number, land: number) => [
  { label: "ห้องนอน", value: `${beds} ห้องนอน` },
  { label: "ห้องน้ำ", value: `${baths} ห้องน้ำ` },
  { label: "พื้นที่ใช้สอย", value: `${usable} ตร.ม.` },
  { label: "ขนาดที่ดิน", value: `${land} ตร.ว.` },
];
const villaRows = (land: number, parking: string, pool: string): Detail["rows"] => [
  { label: "ประเภทอสังหาฯ", value: "พูลวิลล่า" },
  { label: "ขนาดที่ดิน", value: `${land} ตร.ว. (${land * 4} ตร.ม.)`, tone: "tertiary" },
  { label: "ที่จอดรถ", value: parking },
  { label: "สระว่ายน้ำ", value: pool },
];

const inputs: Input[] = [
  {
    slug: "patong-azure-a",
    kind: "condo",
    title: "คอนโดป่าตอง A (Patong Azure Residences A)",
    name: "Patong Azure Residences A",
    location: "ป่าตอง, กะทู้",
    address: "ป่าตอง, กะทู้, ภูเก็ต",
    price: 7490000,
    beds: 2,
    baths: 2,
    size: 78.5,
    badge: "คอนโดมิเนียม · ชั้น 5",
    typeShort: "คอนโด",
    summary: "คอนโด 2 ห้องนอน 2 ห้องน้ำ ชั้น 5 วิวทะเลและวิวเมือง พร้อมห้องนั่งเล่น ครัว และระเบียงชมวิว",
    description: "ห้อง 2 ห้องนอน 2 ห้องน้ำ พร้อมห้องนั่งเล่น ห้องครัว และระเบียงชมวิว ตั้งอยู่ชั้น 5 วิวทะเลและวิวเมือง พื้นที่ใช้สอย 78.5 ตารางเมตร",
    specs: condoSpecs("2 ห้องนอน", "2 ห้องน้ำ", "78.5 ตร.ม.", "ชั้น 5"),
    rows: [
      { label: "ประเภทอสังหาฯ", value: "คอนโดมิเนียม" },
      { label: "วิว", value: "ทะเลและเมือง", tone: "tertiary" },
      { label: "ที่จอดรถ", value: "ใต้ดิน + อาคารจอดรถ 140 คัน" },
      { label: "สัดส่วนที่จอดรถ", value: "65% ของจำนวนยูนิต" },
    ],
    features: [
      { icon: "bed", label: "2 ห้องนอน" },
      { icon: "bathtub", label: "2 ห้องน้ำ" },
      { icon: "kitchen", label: "ห้องครัว" },
      { icon: "explore", label: "ระเบียงชมวิวทะเลและเมือง" },
      { icon: "local_parking", label: "ที่จอดรถใต้ดินและอาคารจอดรถ" },
    ],
  },
  {
    slug: "patong-beachfront-b",
    kind: "condo",
    title: "คอนโดป่าตอง B (Patong Beachfront Oasis B)",
    name: "Patong Beachfront Oasis B",
    location: "ป่าตอง, กะทู้",
    address: "ป่าตอง, กะทู้, ภูเก็ต",
    price: 4950000,
    beds: 1,
    baths: 1,
    size: 45,
    badge: "คอนโดมิเนียม · ชั้น 8",
    typeShort: "คอนโด",
    summary: "คอนโด 1 ห้องนอน ชั้น 8 วิวทะเลเต็มตาแบบ Panoramic Sea View พร้อมระเบียงชมวิวทะเล",
    description: "ห้อง 1 ห้องนอน 1 ห้องน้ำ พร้อมห้องนั่งเล่น พื้นที่ครัวและรับประทานอาหาร และระเบียงชมวิวทะเล ตั้งอยู่ชั้น 8 วิวทะเลเต็มตาแบบ Panoramic Sea View พื้นที่ใช้สอย 45 ตารางเมตร",
    specs: condoSpecs("1 ห้องนอน", "1 ห้องน้ำ", "45 ตร.ม.", "ชั้น 8"),
    rows: [
      { label: "ประเภทอสังหาฯ", value: "คอนโดมิเนียม" },
      { label: "วิว", value: "Panoramic Sea View", tone: "tertiary" },
      { label: "ที่จอดรถ", value: "ในร่ม 120 คัน" },
      { label: "สัดส่วนที่จอดรถ", value: "55% ของจำนวนยูนิต" },
    ],
    features: [
      { icon: "bed", label: "1 ห้องนอน" },
      { icon: "bathtub", label: "1 ห้องน้ำ" },
      { icon: "kitchen", label: "ครัวและโซนรับประทานอาหาร" },
      { icon: "waves", label: "ระเบียงชมวิวทะเล" },
      { icon: "local_parking", label: "ที่จอดรถในร่ม" },
    ],
  },
  {
    slug: "patong-crest-c",
    kind: "condo",
    title: "คอนโดป่าตอง C (Patong Crest Luxury Condominium C)",
    name: "Patong Crest Luxury Condominium C",
    location: "ป่าตอง, กะทู้",
    address: "ป่าตอง, กะทู้, ภูเก็ต",
    price: 16800000,
    beds: 3,
    baths: 3.5,
    size: 142,
    badge: "Penthouse · ชั้น 12",
    typeShort: "เพนต์เฮาส์",
    summary: "เพนต์เฮาส์ 3 ห้องนอน ชั้น 12 บนสุด วิวอ่าวป่าตอง 180 องศา พร้อมจากุซซี่ส่วนตัวบนระเบียง",
    description: "เพนต์เฮาส์ 3 ห้องนอน 3.5 ห้องน้ำ โถงนั่งเล่นขนาดใหญ่ ครัวยุโรปพร้อมเกาะกลาง และระเบียงกว้างขวางพร้อมจากุซซี่ส่วนตัว ชั้น 12 บนสุด วิวอ่าวป่าตองแบบ 180 องศา พื้นที่ใช้สอย 142 ตารางเมตร",
    specs: condoSpecs("3 ห้องนอน", "3.5 ห้องน้ำ", "142 ตร.ม.", "ชั้น 12 (บนสุด)"),
    rows: [
      { label: "ประเภทอสังหาฯ", value: "เพนต์เฮาส์" },
      { label: "วิว", value: "อ่าวป่าตอง 180°", tone: "tertiary" },
      { label: "ที่จอดรถ", value: "ระบุตำแหน่งประจำ 2 คัน" },
      { label: "สัดส่วนที่จอดรถรวม", value: "75% ของจำนวนยูนิต" },
    ],
    features: [
      { icon: "pool", label: "จากุซซี่ส่วนตัวบนระเบียง" },
      { icon: "kitchen", label: "ครัวยุโรปพร้อมเกาะกลาง" },
      { icon: "waves", label: "วิวอ่าวป่าตอง 180 องศา" },
      { icon: "bed", label: "3 ห้องนอน" },
      { icon: "local_parking", label: "ที่จอดรถประจำ 2 คัน" },
    ],
  },
  {
    slug: "chalong-land",
    kind: "land",
    title: "ที่ดินเปล่าทำเลทอง ฉลอง (Chalong Prime Land Plot)",
    name: "Chalong Prime Land Plot",
    location: "ฉลอง, เมืองภูเก็ต",
    address: "ต.ฉลอง อ.เมืองภูเก็ต จ.ภูเก็ต",
    price: 80000,
    salePrice: 19350000,
    tx: "เช่า",
    size: 645,
    psmText: "สัญญาเช่าขั้นต่ำ 1 ปี",
    badge: "ที่ดินขายหรือให้เช่า · แปลงมุม",
    typeShort: "ที่ดินเปล่า",
    summary: "ที่ดินให้เช่า 1 ไร่ 2 งาน 45 ตร.ว. แปลงมุม 2 ทางเข้า-ออก ปรับถมแล้ว ด้านหลังเห็นวิวทิวเขา เหมาะสร้างพูลวิลล่าหรือบ้านพักตากอากาศ",
    description:
      "ที่ดินเปล่าแปลงมุมรูปสี่เหลี่ยม ติดถนนสาธารณประโยชน์ลาดยาง 2 เลน กว้าง 8 เมตร และติดถนนซอยด้านข้าง เข้า-ออกได้ 2 ทาง ไฟฟ้าและน้ำประปาเข้าถึงหน้าแปลง ปรับถมเรียบร้อย ระดับสูงเสมอถนน น้ำไม่ท่วมขัง ด้านหลังเห็นวิวทิวเขาเขียวขจี บรรยากาศเงียบสงบเป็นส่วนตัว เหมาะสำหรับสร้างโครงการพูลวิลล่าหรือบ้านพักตากอากาศ ขาย 19,350,000 บาท หรือให้เช่า 80,000 บาทต่อเดือน สัญญาเช่าขั้นต่ำ 1 ปี",
    specs: [
      { label: "ขนาดที่ดิน", value: "645 ตร.ว." },
      { label: "เนื้อที่", value: "1 ไร่ 2 งาน 45 ตร.ว." },
      { label: "หน้ากว้างติดถนน", value: "ประมาณ 47.5 ม." },
      { label: "ความลึก", value: "ประมาณ 48 ม." },
    ],
    rows: [
      { label: "เอกสารสิทธิ์", value: "โฉนด (น.ส. 4 จ.)", tone: "tertiary" },
      { label: "ภาระผูกพัน", value: "ไม่ติดภาระผูกพัน" },
      { label: "ถนน", value: "ลาดยาง 2 เลน กว้าง 8 ม." },
      { label: "สัญญาเช่า", value: "ขั้นต่ำ 1 ปี" },
    ],
    features: [
      { icon: "directions_car", label: "แปลงมุม เข้า-ออกได้ 2 ทาง" },
      { icon: "yard", label: "ปรับถมแล้ว ระดับเสมอถนน น้ำไม่ท่วม" },
      { icon: "solar_power", label: "ไฟฟ้าและน้ำประปาถึงหน้าแปลง" },
      { icon: "park", label: "วิวทิวเขาเขียวขจีด้านหลัง" },
      { icon: "pool", label: "เหมาะสร้างพูลวิลล่า / บ้านพักตากอากาศ" },
    ],
    nearby: [
      { name: "วัดไชยธาราราม (วัดฉลอง) · 1.8 กม.", time: "4 นาที" },
      { name: "ห้าแยกฉลอง และท่าเรืออ่าวฉลอง · 3.2 กม.", time: "7 นาที" },
      { name: "วิลล่ามาร์เก็ต โฮมโปร ฉลอง และโรบินสัน ไลฟ์สไตล์ ฉลอง · 3.5 กม.", time: "8 นาที" },
      { name: "โรงพยาบาลฉลอง · 3.8 กม.", time: "8 นาที" },
      { name: "หาดกะตะ / หาดราไวย์ · 8–9 กม.", time: "15 นาที" },
    ],
  },
  {
    slug: "rawai-villa-a",
    kind: "villa",
    title: "บ้านราไวย์ A (Modern Tropical Pool Villa)",
    name: "Modern Tropical Pool Villa Rawai",
    location: "ราไวย์, เมืองภูเก็ต",
    address: "ต.ราไวย์ อ.เมืองภูเก็ต จ.ภูเก็ต",
    price: 16900000,
    beds: 3,
    baths: 4,
    size: 280,
    badge: "พูลวิลล่า",
    typeShort: "พูลวิลล่า",
    summary: "พูลวิลล่า 3 ห้องนอน สระส่วนตัวระบบเกลือ ห้องโถงเพดานสูงเชื่อมระเบียงริมสระและสวนทรอปิคอล",
    description:
      "พูลวิลล่า 3 ห้องนอน (ห้องน้ำในตัวทุกห้อง) พร้อมห้องน้ำรับแขก พื้นที่ใช้สอย 280 ตารางเมตร บนที่ดิน 95 ตารางวา ห้องโถงนั่งเล่นเพดานสูงโปร่ง เชื่อมต่อระเบียงริมสระและสวนทรอปิคอล ครัวยุโรปพร้อมไอส์แลนด์และโซนรับประทานอาหาร",
    specs: villaSpecs(3, 4, 280, 95),
    rows: villaRows(95, "ในร่ม 2 คัน + จักรยานยนต์", "ส่วนตัว ระบบเกลือ 3.5 x 8 ม."),
    features: [
      { icon: "pool", label: "สระส่วนตัวระบบเกลือ 3.5 x 8 ม." },
      { icon: "waves", label: "ห้องโถงเพดานสูงโปร่ง" },
      { icon: "kitchen", label: "ครัวยุโรปพร้อมไอส์แลนด์" },
      { icon: "park", label: "สวนทรอปิคอล" },
      { icon: "garage_home", label: "ที่จอดรถในร่ม 2 คัน" },
    ],
  },
  {
    slug: "rawai-villa-b",
    kind: "villa",
    title: "บ้านราไวย์ B (Contemporary Coastal Two-Story Pool Villa)",
    name: "Contemporary Coastal Pool Villa Rawai",
    location: "ราไวย์, เมืองภูเก็ต",
    address: "ต.ราไวย์ อ.เมืองภูเก็ต จ.ภูเก็ต",
    price: 24500000,
    beds: 4,
    baths: 5,
    size: 410,
    badge: "พูลวิลล่า 2 ชั้น",
    typeShort: "พูลวิลล่า",
    summary: "พูลวิลล่า 2 ชั้น ดีไซน์โมเดิร์นโคสตัล 4 ห้องนอน สระส่วนตัว 4 x 10 ม. พร้อมศาลาริมสระ",
    description:
      "พูลวิลล่า 2 ชั้น ดีไซน์โมเดิร์นโคสตัล 4 ห้องนอน (ชั้นล่าง 1 ชั้นบน 3) พื้นที่ใช้สอย 410 ตารางเมตร บนที่ดิน 130 ตารางวา พร้อมระเบียงชมวิวชั้นบน ห้องโถงกลางบ้านแบบ Double-Volume เปิดรับแสงธรรมชาติและลมทะเล สระว่ายน้ำส่วนตัวระบบเกลือ 4 x 10 เมตร และศาลาพักผ่อนริมสระ",
    specs: villaSpecs(4, 5, 410, 130),
    rows: villaRows(130, "ในร่ม 2 คัน + หน้าบ้าน 1 คัน (สูงสุด 3 คัน)", "ส่วนตัว ระบบเกลือ 4 x 10 ม."),
    features: [
      { icon: "pool", label: "สระส่วนตัวระบบเกลือ 4 x 10 ม." },
      { icon: "waves", label: "ห้องโถง Double-Volume" },
      { icon: "explore", label: "ระเบียงชมวิวชั้นบน" },
      { icon: "park", label: "ศาลาพักผ่อนริมสระ" },
      { icon: "garage_home", label: "โรงจอดรถในร่ม 2 คัน" },
    ],
  },
  {
    slug: "bangtao-villa-a",
    kind: "villa",
    title: "พูลวิลล่าบางเทา A (The Grand Oasis Pool Villa A)",
    name: "The Grand Oasis Pool Villa A",
    location: "บางเทา, ถลาง",
    address: "บางเทา, ถลาง, ภูเก็ต",
    price: 28500000,
    beds: 3,
    baths: 4,
    size: 450,
    badge: "พูลวิลล่า 2 ชั้น",
    typeShort: "พูลวิลล่า",
    summary: "พูลวิลล่า 2 ชั้น สไตล์ Modern Tropical Pavilion สระเกลือ 12 x 4 ม. พร้อมจากุซซี่และศาลาริมสระ",
    description:
      "วิลล่า 2 ชั้น สไตล์ Modern Tropical Pavilion 3 ห้องนอน (En-suite ทุกห้อง) พร้อม Powder room พื้นที่ใช้สอย 450 ตารางเมตร บนที่ดิน 680 ตารางวา สระว่ายน้ำระบบเกลือขนาดใหญ่ 12 x 4 เมตร อ่างจากุซซี่ ศาลาพักผ่อนริมสระ และสวนหย่อมรอบตัวบ้าน",
    specs: villaSpecs(3, 4, 450, 680),
    rows: villaRows(680, "โรงจอดรถในร่ม 2 คัน ประตูอัตโนมัติ", "ระบบเกลือ 12 x 4 ม. + จากุซซี่"),
    features: [
      { icon: "pool", label: "สระเกลือ 12 x 4 ม. และจากุซซี่" },
      { icon: "park", label: "ศาลาพักผ่อนริมสระ" },
      { icon: "yard", label: "สวนหย่อมรอบตัวบ้าน" },
      { icon: "bathtub", label: "ห้องน้ำ En-suite ทุกห้อง" },
      { icon: "garage_home", label: "โรงจอดรถประตูอัตโนมัติ" },
    ],
  },
  {
    slug: "bangtao-villa-b",
    kind: "villa",
    title: "พูลวิลล่าบางเทา B (The Horizon Pool Villa B)",
    name: "The Horizon Pool Villa B",
    location: "บางเทา, ถลาง",
    address: "บางเทา, ถลาง, ภูเก็ต",
    price: 26900000,
    beds: 3,
    baths: 4,
    size: 420,
    badge: "พูลวิลล่า 2 ชั้น",
    typeShort: "พูลวิลล่า",
    summary: "พูลวิลล่า 2 ชั้น ดีไซน์โปร่งโล่ง เพดาน Double Volume โซนบาร์บีคิวริมสระ Master Bedroom วิวสระแบบพาโนรามา",
    description:
      "วิลล่า 2 ชั้น 3 ห้องนอน 4 ห้องน้ำ พื้นที่ใช้สอย 420 ตารางเมตร บนที่ดิน 650 ตารางวา ดีไซน์โปร่งโล่ง เพดานห้องนั่งเล่นสูงแบบ Double Volume โซนบาร์บีคิวนอกบ้านริมสระว่ายน้ำ และ Master Bedroom เปิดรับวิวสระน้ำแบบพาโนรามา",
    specs: villaSpecs(3, 4, 420, 650),
    rows: villaRows(650, "โรงจอดรถในร่ม 2 คัน", "ส่วนตัว (ริมสระมีโซนบาร์บีคิว)"),
    features: [
      { icon: "pool", label: "สระว่ายน้ำส่วนตัว" },
      { icon: "waves", label: "ห้องนั่งเล่น Double Volume" },
      { icon: "kitchen", label: "โซนบาร์บีคิวริมสระ" },
      { icon: "bed", label: "Master Bedroom วิวสระพาโนรามา" },
      { icon: "garage_home", label: "โรงจอดรถในร่ม 2 คัน" },
    ],
  },
  {
    slug: "bangtao-villa-c",
    kind: "villa",
    title: "พูลวิลล่าบางเทา C (The Sanctuary Pool Villa C)",
    name: "The Sanctuary Pool Villa C",
    location: "บางเทา, ถลาง",
    address: "บางเทา, ถลาง, ภูเก็ต",
    price: 32000000,
    beds: 4,
    baths: 5,
    size: 480,
    badge: "พูลวิลล่าชั้นเดียว",
    typeShort: "พูลวิลล่า",
    summary: "วิลล่าชั้นเดียวทรงตัว U ล้อมรอบสระส่วนตัว 4 ห้องนอน มีศาลาใหญ่ สวนป่าเขตร้อน และจุดชาร์จ EV",
    description:
      "วิลล่าชั้นเดียว (Single-Story Luxury Estate) แบบตัว U ล้อมรอบสระว่ายน้ำส่วนตัว 4 ห้องนอน 5 ห้องน้ำ (En-suite 4 ห้อง + Powder room) พื้นที่ใช้สอย 480 ตารางเมตร บนที่ดิน 720 ตารางวา เหมาะสำหรับครอบครัวที่ต้องการความสะดวกสบาย มีศาลาพักผ่อนขนาดใหญ่และสวนป่าเขตร้อนส่วนตัว",
    specs: villaSpecs(4, 5, 480, 720),
    rows: villaRows(720, "โรงจอดรถ 2 คัน พร้อมจุดชาร์จ EV", "ส่วนตัว ล้อมด้วยตัวบ้านทรง U"),
    features: [
      { icon: "pool", label: "สระส่วนตัวล้อมด้วยตัวบ้านทรง U" },
      { icon: "park", label: "ศาลาพักผ่อนขนาดใหญ่" },
      { icon: "yard", label: "สวนป่าเขตร้อนส่วนตัว" },
      { icon: "solar_power", label: "จุดชาร์จ EV" },
      { icon: "garage_home", label: "โรงจอดรถกว้างขวาง 2 คัน" },
    ],
  },
  {
    slug: "bangtao-villa-d",
    kind: "villa",
    title: "พูลวิลล่าบางเทา D (The Prestige Pool Villa D)",
    name: "The Prestige Pool Villa D",
    location: "บางเทา, ถลาง",
    address: "บางเทา, ถลาง, ภูเก็ต",
    price: 35500000,
    beds: 4,
    baths: 5,
    size: 520,
    badge: "พูลวิลล่า 2 ชั้น",
    typeShort: "พูลวิลล่า",
    summary: "พูลวิลล่า 2 ชั้น ดีไซน์ร่วมสมัย สระ Infinity Edge พร้อม Sunken Lounge โถง Grand Living open-plan",
    description:
      "วิลล่า 2 ชั้น ดีไซน์ร่วมสมัย 4 ห้องนอน 5 ห้องน้ำ พื้นที่ใช้สอย 520 ตารางเมตร บนที่ดิน 780 ตารางวา โถงกลางบ้านแบบ Grand Living open-plan สระว่ายน้ำ Infinity Edge พร้อมพื้นที่ตื้นสำหรับนั่งพักผ่อน (Sunken Lounge) และสวนหินธรรมชาติในห้องน้ำหลัก",
    specs: villaSpecs(4, 5, 520, 780),
    rows: villaRows(780, "ที่จอดรถในร่มขนาดใหญ่ 2 คัน", "Infinity Edge + Sunken Lounge"),
    features: [
      { icon: "pool", label: "สระ Infinity Edge" },
      { icon: "waves", label: "Sunken Lounge" },
      { icon: "park", label: "โถง Grand Living open-plan" },
      { icon: "bathtub", label: "สวนหินธรรมชาติในห้องน้ำหลัก" },
      { icon: "garage_home", label: "ที่จอดรถในร่มขนาดใหญ่" },
    ],
  },
  {
    slug: "bangtao-villa-e",
    kind: "villa",
    title: "พูลวิลล่าบางเทา E (The Imperial Pool Villa E)",
    name: "The Imperial Pool Villa E",
    location: "บางเทา, ถลาง",
    address: "บางเทา, ถลาง, ภูเก็ต",
    price: 42000000,
    beds: 5,
    baths: 6,
    size: 610,
    badge: "Ultra-Luxury Estate",
    typeShort: "พูลวิลล่า",
    summary: "วิลล่าหรู 2 ชั้นหลังใหญ่ที่สุด 5 ห้องนอน สระเกลือพร้อมจากุซซี่และ Sunken Fire Pit ห้องน้ำสปาส่วนตัว",
    description:
      "วิลล่าขนาดใหญ่ที่สุด 2 ชั้น (Ultra-Luxury Estate) 5 ห้องนอนพร้อมระเบียงส่วนตัว 6 ห้องน้ำ (5 En-suite + 1 Powder room) พื้นที่ใช้สอย 610 ตารางเมตร บนที่ดิน 920 ตารางวา ห้องนั่งเล่นเพดานสูงพิเศษ โซนสระว่ายน้ำระบบเกลือพร้อมจากุซซี่และ Sunken Fire Pit นอกบ้าน และห้องน้ำสปาส่วนตัวพร้อมสวนหินธรรมชาติ",
    specs: villaSpecs(5, 6, 610, 920),
    rows: villaRows(920, "โรงจอดรถในร่ม 2 คัน (รองรับ SUV และซีดานหรู)", "ระบบเกลือ + จากุซซี่ + Sunken Fire Pit"),
    features: [
      { icon: "pool", label: "สระเกลือพร้อมจากุซซี่" },
      { icon: "park", label: "Sunken Fire Pit" },
      { icon: "bathtub", label: "ห้องน้ำสปาส่วนตัว" },
      { icon: "bed", label: "5 ห้องนอนพร้อมระเบียงส่วนตัว" },
      { icon: "garage_home", label: "โรงจอดรถรองรับ SUV" },
    ],
  },
  {
    slug: "kamala-villa",
    kind: "villa",
    title: "วิลล่ากมลา (Luxury Seaview Cliffside Pool Villa)",
    name: "Luxury Seaview Cliffside Pool Villa Kamala",
    location: "กมลา, กะทู้",
    address: "ต.กมลา อ.กะทู้ จ.ภูเก็ต",
    price: 48900000,
    beds: 4,
    baths: 5,
    size: 580,
    badge: "พูลวิลล่าวิวทะเล",
    typeShort: "พูลวิลล่า",
    summary: "วิลล่าหรู 2 ชั้นบนเนินเขา วิวทะเลหาดกมลา 180 องศา สระ Infinity Edge พร้อม Sunken Lounge",
    description:
      "วิลล่าหรู 2 ชั้นบนเนินเขา วิวทะเลหาดกมลาแบบเปิดโล่ง 180 องศา 4 ห้องนอน (Master Bedroom วิวทะเลพาโนรามา 2 ห้อง) 5 ห้องน้ำ พื้นที่ใช้สอย 580 ตารางเมตร บนที่ดิน 180 ตารางวา สระ Infinity Edge ระบบเกลือ 4.5 x 12 เมตร พร้อม Sunken Lounge ห้องโถง Double-Volume เปิดรับลมทะเล เชื่อมครัวยุโรปและโซนรับประทานอาหาร ศาลาพักผ่อนกลางแจ้งและพื้นที่บาร์บีคิวริมสระ",
    specs: villaSpecs(4, 5, 580, 180),
    rows: villaRows(180, "โรงจอดรถในร่ม 2 คัน + จักรยานยนต์", "Infinity Edge ระบบเกลือ 4.5 x 12 ม."),
    features: [
      { icon: "waves", label: "วิวทะเลหาดกมลา 180 องศา" },
      { icon: "pool", label: "สระ Infinity Edge 4.5 x 12 ม." },
      { icon: "bathtub", label: "อ่างอาบน้ำและ Rain Shower" },
      { icon: "kitchen", label: "ครัวยุโรปและโซนรับประทานอาหาร" },
      { icon: "park", label: "ศาลาและบาร์บีคิวริมสระ" },
    ],
  },
];

/** Static listings: photos, names and icons, used only as the base that the sheet overrides. */
export const properties: Property[] = inputs.map(listing);

/** One row of public.phuket_web_catalog.listings (written from the Google Sheet by n8n "05 | Published Properties to Web"). */
export interface CatalogRow {
  property_id: string;
  title_th?: string;
  title_en?: string;
  area?: string;
  property_type?: string;
  image_url?: string;
  deal_type: string;
  price_thb: number | string;
  bedrooms: number | string;
  bathrooms: number | string;
  area_sqm: number | string;
  listing_url?: string;
  summary_th?: string;
  description_th?: string;
  details_th?: string;
  features_th?: string;
  nearby_th?: string;
}

const lines = (s?: string) => String(s ?? "").split("\n").map((l) => l.trim()).filter(Boolean);
const pairs = (s?: string) => lines(s).map((l) => l.split("|").map((x) => x.trim())).filter((p) => p.length === 2 && p[0] && p[1]);

const slugPattern = /^[a-z0-9][a-z0-9_-]{0,39}$/;
const validHttps = (value?: string): URL | undefined => {
  try {
    const url = new URL(String(value ?? "").trim());
    return url.protocol === "https:" && !url.username && !url.password ? url : undefined;
  } catch { return undefined; }
};

/** Keep booking IDs stable for existing pages; missing URLs get an internal route based on property_id. */
function catalogSlug(row: CatalogRow): string | undefined {
  const link = validHttps(row.listing_url);
  if (link) {
    const slug = /^\/property\/([a-z0-9][a-z0-9_-]{0,39})\/?$/.exec(link.pathname)?.[1];
    if (slug) return slug;
  }
  const id = String(row.property_id ?? "").trim().toLowerCase();
  return slugPattern.test(id) ? id : undefined;
}

const kinds: Record<string, Kind> = { condo: "condo", land: "land", house: "villa", villa: "villa", pool_villa: "villa", townhouse: "villa" };
const types: Record<string, string> = { condo: "คอนโดมิเนียม", land: "ที่ดิน", house: "บ้าน", villa: "วิลล่า", pool_villa: "พูลวิลล่า", townhouse: "ทาวน์เฮาส์" };
const areaLabels: Record<string, string> = { "bang tao": "บางเทา", "cherng talay": "เชิงทะเล", "rawai": "ราไวย์", "nai harn": "ในหาน", "chalong": "ฉลอง", "patong": "ป่าตอง", "kamala": "กมลา", "kata": "กะตะ", "karon": "กะรน", "laguna": "ลากูน่า", "phuket town": "เมืองภูเก็ต", "saku": "สาคู" };

/** Existing assets are reused by slug. New published rows get their own page from sheet data. */
export function fromCatalog(rows: CatalogRow[]): Property[] {
  const bySlug = new Map<string, CatalogRow[]>();
  for (const r of rows) {
    const slug = catalogSlug(r);
    const price = Number(r.price_thb), size = Number(r.area_sqm), beds = Number(r.bedrooms), baths = Number(r.bathrooms);
    if (!slug || !["sale", "rent"].includes(r.deal_type) || !Number.isFinite(price) || price <= 0 ||
        !Number.isFinite(size) || size <= 0 || !Number.isInteger(beds) || beds < 0 || !Number.isFinite(baths) || baths < 0) continue;
    bySlug.set(slug, [...(bySlug.get(slug) ?? []), r]);
  }
  const staticInputs = new Map(inputs.map(base => [base.slug, base]));
  const slugs = [...inputs.map(base => base.slug).filter(slug => bySlug.has(slug)), ...Array.from(bySlug.keys()).filter(slug => !staticInputs.has(slug))];
  return slugs.flatMap(slug => {
    const found = bySlug.get(slug)!;
    // A slug may represent the same physical property offered for sale and rent; duplicate offers are ambiguous.
    if (new Set(found.map(r => r.deal_type)).size !== found.length) return [];
    const sale = found.find(r => r.deal_type === "sale");
    const rent = found.find(r => r.deal_type === "rent");
    const main = (rent ?? sale)!;
    const original = staticInputs.get(slug);
    const type = String(main.property_type ?? "").toLowerCase();
    const kind = kinds[type] ?? original?.kind;
    if (!kind) return [];
    // Do not merge unrelated rows into one offer merely because their URLs collide.
    if (found.length > 1 && found.some(r => r.property_type !== main.property_type || r.area !== main.area)) return [];
    const land = kind === "land";
    const beds = Number(main.bedrooms), baths = Number(main.bathrooms), sqm = Number(main.area_sqm);
    const size = land ? sqm / 4 : sqm;
    const locationRaw = String(main.area ?? "").trim();
    const location = areaLabels[locationRaw.toLowerCase()] ?? (locationRaw || original?.location || "ภูเก็ต");
    const title = main.title_th?.trim() || original?.title || main.title_en?.trim() || main.property_id;
    const name = main.title_en?.trim() || original?.name || title;
    const typeShort = types[type] ?? original?.typeShort ?? "อสังหาริมทรัพย์";
    const spec: Record<string, string> = { ห้องนอน: `${beds} ห้องนอน`, ห้องน้ำ: `${baths} ห้องน้ำ`, พื้นที่ใช้สอย: `${sqm} ตร.ม.` };
    if (land) spec["ขนาดที่ดิน"] = `${size} ตร.ว.`;
    const details = pairs(main.details_th);
    const detailValue = new Map(details.map(([label,value])=>[label,value]));
    const features=lines(main.features_th);
    const nearby=pairs(main.nearby_th);
    const remote=validHttps(main.image_url);
    const fallback: Photo={src:"/images/logo.avif",alt:"ยังไม่มีภาพทรัพย์",thumbAlt:"ยังไม่มีภาพทรัพย์",width:1344,height:756};
    const photos=original ? gallery(original.kind,slug,name) : [];
    if (remote) photos.unshift({src:remote.href,alt:title,thumbAlt:"ภาพทรัพย์",width:1344,height:756});
    const baseSpecs=original?.specs??(land?[{label:"ขนาดที่ดิน",value:spec["ขนาดที่ดิน"]}]:["ห้องนอน","ห้องน้ำ","พื้นที่ใช้สอย"].map(label=>({label,value:spec[label]})));
    const baseRows=original?.rows??[{label:"ประเภทอสังหาฯ",value:typeShort}];
    const baseFeatures=original?.features??[];
    return [
      listing({
        slug,kind,title,name,location,address:locationRaw?`${location}, ภูเก็ต`:original?.address??"ภูเก็ต",
        price:Number(main.price_thb),salePrice:rent&&sale?Number(sale.price_thb):undefined,tx:rent?"เช่า":"ซื้อ",beds,baths,size,
        psmText: `${baht(Number(main.price_thb)/sqm)} / ตารางเมตร${rent?" / เดือน":""}`,
        badge:original?.badge??typeShort,typeShort,summary:main.summary_th?.trim()||original?.summary||title,
        description:main.description_th?.trim()||original?.description||main.summary_th?.trim()||"สอบถามรายละเอียดเพิ่มเติมจากทีมงาน",
        specs:baseSpecs.map(s=>({...s,value:spec[s.label]??detailValue.get(s.label)??s.value})),
        rows:[...baseRows.map(r=>({...r,value:detailValue.get(r.label)??r.value})),...details.filter(([label])=>!baseRows.some(r=>r.label===label)).map(([label,value])=>({label,value}))],
        features:features.length?features.map(label=>({icon:baseFeatures.find(f=>f.label===label)?.icon??"check_circle",label})):baseFeatures,
        nearby:nearby.length?nearby.map(([name,time])=>({name,time})):original?.nearby,
        photos:photos.length?photos:[fallback],
      }),
    ];
  });
}

export const categories: ("ทั้งหมด" | Category)[] = ["ทั้งหมด", "บ้าน", "คอนโดมิเนียม", "ที่ดิน"];
