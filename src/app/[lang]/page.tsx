import type { Metadata } from "next";
import { Hero } from "@/components/organisms/hero";
import { PropertyList } from "@/components/organisms/property-list";
import { PropertyModal } from "@/components/organisms/property-modal";
import { HomeContactSection } from "@/components/organisms/home-contact-section";
import { MainTemplate } from "@/components/templates/main-template";
import { JsonLd } from "@/components/atoms/json-ld";
import { propertyHref, type Property } from "@/data/properties";
import { getProperties } from "@/lib/catalog";
import { localePath } from "@/i18n";
import { getI18n } from "@/i18n/server";
import { alternates } from "@/lib/seo";
import { abs } from "@/lib/site";

export async function generateMetadata(): Promise<Metadata> {
  const { lang, t } = await getI18n();
  const { homeTitle, description } = t.meta;
  return {
    title: { absolute: homeTitle },
    description,
    alternates: alternates(lang, "/"),
    openGraph: { url: localePath(lang, "/"), title: homeTitle, description },
  };
}

const listLd = (properties: Property[], name: string, href: (path: string) => string) => ({
  "@context": "https://schema.org",
  "@type": "ItemList",
  name,
  itemListElement: properties.map((p, i) => ({
    "@type": "ListItem",
    position: i + 1,
    url: abs(href(propertyHref(p))),
    name: p.title,
  })),
});

export default async function HomePage() {
  const { lang, t, href } = await getI18n();
  const properties = await getProperties(lang);
  return (
    <MainTemplate footer="rich">
      <Hero />

      <section id="listings" className="py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 md:px-6 flex flex-col gap-6">
          <div className="flex flex-col gap-1">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">{t.home.listingsTitle}</h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              {t.home.listingsLead}
            </p>
          </div>
          <PropertyList properties={properties} />
        </div>
      </section>

      <HomeContactSection />

      <PropertyModal properties={properties} />
      <JsonLd data={listLd(properties, t.home.listingsTitle, href)} />
    </MainTemplate>
  );
}
