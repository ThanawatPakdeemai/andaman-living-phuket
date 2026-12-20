import type { Metadata } from "next";
import { MainTemplate } from "@/components/templates/main-template";
import { PageBanner } from "@/components/molecules/page-banner";
import { ViewingForm } from "@/components/molecules/viewing-form";
import { getProperties } from "@/lib/catalog";

const description = "นัดหมายเข้าชมพูลวิลล่า คอนโด และที่ดินในภูเก็ต เลือกวันและเวลาที่ว่างได้ด้วยตัวเอง พร้อมอีเมลยืนยัน";

export const metadata: Metadata = {
  title: "นัดชมบ้านภูเก็ต",
  description,
  alternates: { canonical: "/book-viewing" },
};

export default async function BookViewingPage({ searchParams }: { searchParams: Promise<{ property?: string }> }) {
  const [{ property }, properties] = await Promise.all([searchParams, getProperties()]);
  return (
    <MainTemplate>
      <PageBanner icon="calendar_month" badge="Book a Viewing" badgeTone="primary" title="นัดชมบ้านภูเก็ต">
        เลือกทรัพย์ วัน และเวลาที่สะดวก ทุกวัน 09:00–18:00 น. เราจะส่งอีเมลยืนยันให้ทันที
      </PageBanner>
      <section className="py-8 md:py-10">
        <div className="max-w-2xl mx-auto px-4 md:px-6">
          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-6 md:p-8 shadow-sm">
            {properties.length ? <ViewingForm properties={properties} defaultProperty={property} /> : <p role="status">ยังไม่มีทรัพย์ที่เปิดให้นัดชม</p>}
          </div>
        </div>
      </section>
    </MainTemplate>
  );
}
