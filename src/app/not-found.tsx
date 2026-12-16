import Link from "next/link";
import { Icon } from "@/components/atoms/icon";

export const metadata = { title: "ไม่พบหน้าที่ต้องการ", robots: { index: false } };

export default function NotFound() {
  return (
    <div className="max-w-xl mx-auto px-4 py-24 text-center flex flex-col items-center gap-4">
      <Icon name="search_off" size={48} className="text-light-on-surface-variant" />
      <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">ไม่พบหน้าที่ต้องการ</h1>
      <Link href="/" className="px-5 py-2.5 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container">
        กลับหน้ารวมโครงการ
      </Link>
    </div>
  );
}
