import { PageBanner } from "@/components/molecules/page-banner";
import { PropertyList } from "@/components/organisms/property-list";
import { PropertyModal } from "@/components/organisms/property-modal";
import { MainTemplate } from "@/components/templates/main-template";
import type { Category } from "@/data/properties";
import type { Dict } from "@/i18n";
import { getI18n } from "@/i18n/server";
import { getProperties } from "@/lib/catalog";

/** One listing page per category (/home, /condominium, /land). */
export async function CategoryTemplate({ category, icon, page }: { category: Category; icon: string; page: keyof Dict["pages"] }) {
  const { lang, t } = await getI18n();
  const properties = await getProperties(lang);
  return (
    <MainTemplate>
      <PageBanner icon={icon} badge={t.category[category]} badgeTone="primary" title={t.pages[page].title}>
        {t.pages[page].intro}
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
