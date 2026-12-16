import type { Metadata } from "next";
import { CategoryTemplate } from "@/components/templates/category-template";

const title = "ที่ดินเปล่าในภูเก็ต";
const description = "ที่ดินเปล่าให้เช่าในภูเก็ต ทำเลฉลอง 80,000 บาท/เดือน สัญญาขั้นต่ำ 1 ปี เหมาะสร้างพูลวิลล่าหรือบ้านพักตากอากาศ";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/land" },
  openGraph: { url: "/land", title: `${title} | Andaman Living Phuket`, description },
};

export default function Page() {
  return <CategoryTemplate category="ที่ดิน" icon="explore" title={title} intro="ที่ดินให้เช่าทำเลฉลอง 80,000 บาท/เดือน สัญญาขั้นต่ำ 1 ปี" />;
}
