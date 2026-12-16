import type { Metadata } from "next";
import { Hero } from "@/components/organisms/hero";
import { PropertyList } from "@/components/organisms/property-list";
import { PropertyModal } from "@/components/organisms/property-modal";
import { HomeContactSection } from "@/components/organisms/home-contact-section";
import { MainTemplate } from "@/components/templates/main-template";
import { JsonLd } from "@/components/atoms/json-ld";
import { properties } from "@/data/properties";
import { abs, site } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "Andaman Living Phuket — ค้นหา ซื้อขาย เช่า อสังหาริมทรัพย์ภูเก็ต" },
  description: site.description,
  alternates: { canonical: "/" },
  openGraph: { url: "/", title: "Andaman Living Phuket — ค้นหา ซื้อขาย เช่า อสังหาริมทรัพย์ภูเก็ต", description: site.description },
};

const listLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "โครงการแนะนำในภูเก็ต",
  itemListElement: properties.filter((p) => p.slug).map((p, i) => ({
    "@type": "ListItem",
    position: i + 1,
    url: abs(`/${p.slug}`),
    name: p.title,
  })),
};

export default function HomePage() {
  return (
    <MainTemplate footer="rich">
      <Hero />

      <section id="listings" className="py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 md:px-6 flex flex-col gap-6">
          <div className="flex flex-col gap-1">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">โครงการแนะนำในภูเก็ต</h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              ดูข้อมูลสรุปโครงการ ราคาต่อตารางเมตร และรายละเอียดเบื้องต้นก่อนกดเข้าหน้าข้อมูลโครงการ
            </p>
          </div>
          <PropertyList />
        </div>
      </section>

      <HomeContactSection />

      <PropertyModal />
      <JsonLd data={listLd} />
    </MainTemplate>
  );
}
