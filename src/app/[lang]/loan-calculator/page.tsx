import { MainTemplate } from "@/components/templates/main-template";
import type { Metadata } from "next";
import Link from "next/link";
import { PageBanner } from "@/components/molecules/page-banner";
import { LoanCalculator } from "@/components/organisms/loan-calculator";
import { LoanSummary } from "@/components/molecules/loan-summary";
import { Icon } from "@/components/atoms/icon";
import { JsonLd } from "@/components/atoms/json-ld";
import { localePath, type Dict, type Lang } from "@/i18n";
import { getI18n } from "@/i18n/server";
import { alternates } from "@/lib/seo";
import { abs } from "@/lib/site";

export async function generateMetadata(): Promise<Metadata> {
  const { lang, t } = await getI18n();
  const { metaTitle, metaDescription: description, title } = t.loan;
  return {
    title: metaTitle,
    description,
    alternates: alternates(lang, "/loan-calculator"),
    openGraph: { url: localePath(lang, "/loan-calculator"), title: `${title} | Andaman Living Phuket`, description },
  };
}

const rates = (t: Dict["loan"]) => [
  { label: t.rateNew, rate: "3.15% – 3.90%", tone: "text-light-primary" },
  { label: t.rateCondo, rate: "3.50% – 4.45%", tone: "text-light-primary" },
  { label: t.rateResale, rate: "4.20% – 5.30%", tone: "text-light-secondary" },
];

const appLd = (lang: Lang, name: string) => ({
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name,
  url: abs(localePath(lang, "/loan-calculator")),
  applicationCategory: "FinanceApplication",
  operatingSystem: "Any",
  inLanguage: lang,
  offers: { "@type": "Offer", price: "0", priceCurrency: "THB" },
});

export default async function LoanCalculatorPage() {
  const { lang, t, href } = await getI18n();
  return (
    <MainTemplate>
      <PageBanner icon="calculate" badge={t.loan.badge} badgeTone="secondary" title={t.loan.title}>
        {t.loan.lead}
      </PageBanner>

      <section id="calculator-main" className="py-10 md:py-14">
        <div className="max-w-7xl mx-auto px-4 md:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-5 md:p-8 shadow-sm">
            <LoanCalculator variant="page" />
          </div>

          <aside className="lg:col-span-5 flex flex-col gap-5">
            <LoanSummary />

            <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-6 shadow-sm flex flex-col gap-4">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-title text-title-lg text-light-on-surface">{t.loan.ratesTitle}</h2>
                <span className="font-label text-label-sm text-light-tertiary">{t.loan.ratesUpdated}</span>
              </div>
              <div className="flex flex-col divide-y divide-light-outline-variant">
                {rates(t.loan).map((r) => (
                  <div key={r.label} className="py-2.5 flex items-center justify-between gap-2">
                    <span className="font-body text-body-md text-light-on-surface">{r.label}</span>
                    <span className={`font-label text-label-lg tabular-nums ${r.tone}`}>{r.rate}</span>
                  </div>
                ))}
              </div>
              <Link href={href("/contact-us")} className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors duration-state-change">
                <Icon name="support_agent" size={18} />
                <span className="font-label text-label-lg">{t.loan.advisor}</span>
              </Link>
            </div>
          </aside>
        </div>
      </section>
      <JsonLd data={appLd(lang, t.loan.appName)} />
    </MainTemplate>
  );
}
