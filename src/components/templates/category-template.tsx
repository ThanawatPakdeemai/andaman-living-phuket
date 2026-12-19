import { PageBanner } from "@/components/molecules/page-banner";
import { PropertyList } from "@/components/organisms/property-list";
import { PropertyModal } from "@/components/organisms/property-modal";
import { MainTemplate } from "@/components/templates/main-template";
import type { Category } from "@/data/properties";
import { getProperties } from "@/lib/catalog";

/** One listing page per category (/home, /condominium, /land). */
export async function CategoryTemplate({ category, icon, title, intro }: { category: Category; icon: string; title: string; intro: string }) {
  const properties = await getProperties();
  return (
    <MainTemplate>
      <PageBanner icon={icon} badge={category} badgeTone="primary" title={title}>
        {intro}
      </PageBanner>
      <section className="py-8 md:py-10">
        <div className="max-w-7xl mx-auto px-4 md:px-6 flex flex-col gap-6">
          <PropertyList properties={properties} fixed={category} />
        </div>
      </section>
      <PropertyModal properties={properties} />
    </MainTemplate>
  );
}
