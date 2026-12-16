import type { Metadata } from "next";
import { CategoryTemplate } from "@/components/templates/category-template";

const title = "คอนโดมิเนียมป่าตอง ภูเก็ต";
const description = "คอนโดมิเนียมในป่าตอง ภูเก็ต ตั้งแต่ห้อง 1 ห้องนอนถึงเพนต์เฮาส์วิวอ่าวป่าตอง ดูราคา ขนาด และรูปภาพจริง";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/condominium" },
  openGraph: { url: "/condominium", title: `${title} | Andaman Living Phuket`, description },
};

export default function Page() {
  return <CategoryTemplate category="คอนโดมิเนียม" icon="waves" title={title} intro="คอนโดใกล้หาดป่าตอง ตั้งแต่ห้อง 1 ห้องนอนถึงเพนต์เฮาส์วิวอ่าว" />;
}
