import type { Metadata } from "next";
import { CategoryTemplate } from "@/components/templates/category-template";

const title = "บ้านและพูลวิลล่าในภูเก็ต";
const description = "รวมพูลวิลล่าและบ้านในภูเก็ต ทำเลราไวย์ บางเทา กมลา พร้อมสระว่ายน้ำส่วนตัว ดูราคา ขนาด และรูปภาพจริงของแต่ละหลัง";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/home" },
  openGraph: { url: "/home", title: `${title} | Andaman Living Phuket`, description },
};

export default function Page() {
  return <CategoryTemplate category="บ้าน" icon="real_estate_agent" title={title} intro="พูลวิลล่าและบ้านทำเลราไวย์ บางเทา และกมลา พร้อมสระว่ายน้ำส่วนตัว" />;
}
