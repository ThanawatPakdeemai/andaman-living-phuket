import { MainTemplate } from "@/components/templates/main-template";
import type { Metadata } from "next";
import { PageBanner } from "@/components/molecules/page-banner";
import { ContactForm } from "@/components/molecules/contact-form";
import { LineQr } from "@/components/atoms/line-qr";
import { Icon } from "@/components/atoms/icon";
import { JsonLd } from "@/components/atoms/json-ld";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { fill, localePath, type Dict } from "@/i18n";
import { getI18n } from "@/i18n/server";
import { alternates } from "@/lib/seo";
import { site } from "@/lib/site";

export async function generateMetadata(): Promise<Metadata> {
  const { lang, t } = await getI18n();
  const description = fill(t.contact.description, { line: site.lineId, phone: site.phone });
  return {
    title: t.contact.metaTitle,
    description,
    alternates: alternates(lang, "/contact-us"),
    openGraph: { url: localePath(lang, "/contact-us"), title: `${t.contact.ogTitle} | Andaman Living Phuket`, description },
  };
}

const channels = (t: Dict["contact"]) => [
  { icon: "calendar_month", tone: "text-light-primary", title: t.viewingTitle, body: t.viewingBody },
  { icon: "real_estate_agent", tone: "text-light-tertiary", title: t.listingTitle, body: t.listingBody },
  { icon: "account_balance", tone: "text-light-secondary", title: t.loanTitle, body: t.loanBody },
];

const faqLd = (faqs: Dict["faq"]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});

export default async function ContactPage() {
  const { t } = await getI18n();
  const faqs = t.faq;
  return (
    <MainTemplate>
      <PageBanner icon="support_agent" badge={t.contact.badge} badgeTone="primary" title={t.contact.title}>
        {t.contact.lead}
      </PageBanner>

      <section className="py-8 md:py-10">
        <div className="max-w-7xl mx-auto px-4 md:px-6 grid grid-cols-1 md:grid-cols-3 gap-5">
          {channels(t.contact).map((c) => (
            <div key={c.title} className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-5 flex items-start gap-4 shadow-sm">
              <div className={`w-11 h-11 rounded-md bg-light-surface-container-low ${c.tone} flex items-center justify-center shrink-0`}>
                <Icon name={c.icon} size={24} />
              </div>
              <div className="flex flex-col gap-1">
                <h2 className="font-title text-title-md text-light-on-surface">{c.title}</h2>
                <p className="font-body text-body-sm text-light-on-surface-variant">{c.body}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="contact-section" className="py-6 md:py-10">
        <div className="max-w-7xl mx-auto px-4 md:px-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-5 bg-light-surface-container-low border border-light-outline-variant rounded-lg p-6 md:p-8 flex flex-col justify-between gap-6">
            <div className="flex flex-col items-center text-center gap-4">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-line-brand text-on-line-brand">
                <Icon name="qr_code_2" size={18} />
                <span className="font-label text-label-md">LINE Official Support</span>
              </div>
              <div className="bg-light-surface-container-lowest p-4 rounded-lg border border-light-outline-variant shadow-sm">
                <LineQr size="w-48 h-48 md:w-56 md:h-56" alt={t.contact.qrAlt} />
              </div>
              <div className="flex flex-col gap-1">
                <h2 className="font-title text-title-lg text-light-on-surface">{t.contact.scan}</h2>
                <p className="font-body text-body-md text-light-on-surface-variant">ID: {site.lineId}</p>
              </div>
            </div>

            <address className="not-italic pt-5 border-t border-light-outline-variant flex flex-col gap-3">
              <div className="flex items-start gap-3">
                <Icon name="location_on" size={20} className="text-light-primary shrink-0" />
                <div className="flex flex-col">
                  <span className="font-label text-label-md text-light-on-surface">{t.contact.office}</span>
                  <span className="font-body text-body-sm text-light-on-surface-variant">{site.address}</span>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Icon name="call" size={20} className="text-light-primary shrink-0" />
                <a href={site.phoneHref} className="font-body text-body-md text-light-on-surface tabular-nums">{fill(t.contact.phoneHours, { phone: site.phone })}</a>
              </div>
              <div className="flex items-center gap-3">
                <Icon name="mail" size={20} className="text-light-primary shrink-0" />
                <a href={`mailto:${site.email}`} className="font-body text-body-md text-light-on-surface">{site.email}</a>
              </div>
            </address>
          </div>

          <div className="lg:col-span-7 bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-6 md:p-8 shadow-sm flex flex-col justify-between gap-5">
            <div className="flex flex-col gap-1">
              <h2 className="font-headline text-headline-md text-light-on-surface">{t.contact.formTitle}</h2>
              <p className="font-body text-body-md text-light-on-surface-variant">
                {t.contact.formLead}
              </p>
            </div>
            <ContactForm
              variant="support"
              titlePlaceholder={t.contact.titlePlaceholder}
              descPlaceholder={t.contact.descPlaceholder}
              success={t.contact.success}
            />
          </div>
        </div>
      </section>

      <section className="py-10 md:py-14 bg-light-surface-container-low border-t border-light-outline-variant">
        <div className="max-w-4xl mx-auto px-4 md:px-6 flex flex-col gap-6">
          <div className="text-center flex flex-col gap-2">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">{t.contact.faqTitle}</h2>
            <p className="font-body text-body-md text-light-on-surface-variant">{t.contact.faqLead}</p>
          </div>
          <Accordion defaultValue={[0]}>
            {faqs.map((f, i) => (
              <AccordionItem key={f.q} value={i}>
                <AccordionTrigger>{f.q}</AccordionTrigger>
                <AccordionContent>{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>
      <JsonLd data={faqLd(faqs)} />
    </MainTemplate>
  );
}
