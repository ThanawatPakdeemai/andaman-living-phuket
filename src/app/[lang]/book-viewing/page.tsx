import type { Metadata } from "next";
import { MainTemplate } from "@/components/templates/main-template";
import { PageBanner } from "@/components/molecules/page-banner";
import { ViewingForm } from "@/components/molecules/viewing-form";
import { getI18n } from "@/i18n/server";
import { getProperties } from "@/lib/catalog";
import { alternates } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const { lang, t } = await getI18n();
  return { title: t.booking.metaTitle, description: t.booking.metaDescription, alternates: alternates(lang, "/book-viewing") };
}

export default async function BookViewingPage({ searchParams }: { searchParams: Promise<{ property?: string }> }) {
  const { lang, t } = await getI18n();
  const [{ property }, properties] = await Promise.all([searchParams, getProperties(lang)]);
  return (
    <MainTemplate>
      <PageBanner icon="calendar_month" badge={t.booking.badge} badgeTone="primary" title={t.booking.title}>
        {t.booking.lead}
      </PageBanner>
      <section className="py-8 md:py-10">
        <div className="max-w-2xl mx-auto px-4 md:px-6">
          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-6 md:p-8 shadow-sm">
            {properties.length ? <ViewingForm properties={properties} defaultProperty={property} /> : <p role="status">{t.booking.none}</p>}
          </div>
        </div>
      </section>
    </MainTemplate>
  );
}
