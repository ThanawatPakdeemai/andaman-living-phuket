import Link from "next/link";
import { notFound } from "next/navigation";
import { ContactForm } from "@/components/molecules/contact-form";
import { LineQr } from "@/components/atoms/line-qr";
import { Icon } from "@/components/atoms/icon";
import { JsonLd } from "@/components/atoms/json-ld";
import { Gallery } from "@/components/molecules/gallery";
import { LoanLink } from "@/components/molecules/loan-link";
import { MainTemplate } from "@/components/templates/main-template";
import type { Detail, Property } from "@/data/properties";
import { baht, monthlyPayment } from "@/lib/loan";
import { abs, site } from "@/lib/site";

const residence = { คอนโดมิเนียม: "Apartment", ทาวน์โฮม: "House", บ้าน: "SingleFamilyResidence" } as const;

function listingLd(p: Property, d: Detail) {
  const url = abs(`/${p.slug}`);
  return [
    {
      "@context": "https://schema.org",
      "@type": "RealEstateListing",
      name: p.title,
      url,
      description: d.description,
      datePosted: p.postedISO,
      image: d.gallery.map((g) => abs(g.src)),
      offers: {
        "@type": "Offer",
        price: p.price,
        priceCurrency: "THB",
        availability: "https://schema.org/InStock",
        ...(p.tx === "เช่า" && { priceSpecification: { "@type": "UnitPriceSpecification", price: p.price, priceCurrency: "THB", unitCode: "MON" } }),
      },
      about: {
        "@type": residence[p.category],
        name: p.name,
        numberOfBedrooms: p.beds,
        numberOfBathroomsTotal: p.baths,
        floorSize: { "@type": "QuantitativeValue", value: parseFloat(p.area), unitCode: "MTK" },
        address: { "@type": "PostalAddress", streetAddress: p.address, addressRegion: "ภูเก็ต", addressCountry: "TH" },
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "หน้ารวมโครงการ", item: abs("/") },
        { "@type": "ListItem", position: 2, name: p.category },
        { "@type": "ListItem", position: 3, name: p.name, item: url },
      ],
    },
  ];
}

const tile = "bg-light-surface-container-low rounded-md p-3 flex flex-col gap-1";
const card = "bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-6 shadow-sm flex flex-col";

export function PropertyDetailTemplate({ property: p }: { property: Property }) {
  const d = p.detail;
  if (!d) notFound(); // only listings with a detail page are routed here
  const monthly = p.tx === "ซื้อ" ? monthlyPayment(p.price, 5.3, 30) : null;

  const specs = [
    { label: "ห้องนอน", value: `${p.beds} ห้องนอน` },
    { label: "ห้องน้ำ", value: `${p.baths} ห้องน้ำ` },
    { label: "พื้นที่ใช้สอย", value: p.area },
    d.extraSpec,
  ];

  return (
    <MainTemplate>
    <div className="py-6 md:py-10">
      <div className="max-w-7xl mx-auto px-4 md:px-6 flex flex-col gap-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <nav aria-label="เส้นทางหน้า" className="flex flex-wrap items-center gap-2 font-body text-body-sm text-light-on-surface-variant">
            <Link href="/" className="inline-flex items-center gap-1 text-light-primary hover:underline font-label text-label-md">
              <Icon name="arrow_back" size={16} />
              <span>กลับหน้ารวมโครงการ</span>
            </Link>
            <span aria-hidden="true">/</span>
            <span>{p.category}</span>
            <span aria-hidden="true">/</span>
            <span className="text-light-on-surface" aria-current="page">{p.location}</span>
          </nav>
          <span className="px-3 py-1 rounded-full bg-light-surface-container-low border border-light-outline-variant font-label text-label-md text-light-tertiary">{d.badge}</span>
        </div>

        <Gallery photos={d.gallery} label={`แกลเลอรีภาพ ${p.name}`} />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 flex flex-col gap-6">
            <section className={`${card} gap-4`}>
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                <div className="flex flex-col gap-1.5">
                  <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">{p.title}</h1>
                  <p className="font-body text-body-md text-light-on-surface-variant flex items-center gap-1.5">
                    <Icon name="location_on" size={18} className="text-light-primary" />
                    <span>{p.address}</span>
                  </p>
                </div>
                <div className="md:text-right shrink-0">
                  <p className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-primary tabular-nums">{p.priceText}</p>
                  <p className="font-body text-body-sm text-light-on-surface-variant tabular-nums">{p.psmText}</p>
                </div>
              </div>

              <dl className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-light-outline-variant">
                {specs.map((s) => (
                  <div key={s.label} className={tile}>
                    <dt className="font-label text-label-sm text-light-on-surface-variant">{s.label}</dt>
                    <dd className="font-title text-title-md text-light-on-surface tabular-nums">{s.value}</dd>
                  </div>
                ))}
              </dl>
            </section>

            <section className={`${card} gap-4`}>
              <h2 className="font-title text-title-lg text-light-on-surface">{d.descriptionTitle}</h2>
              <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">{d.description}</p>
              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {d.rows.map((r) => (
                  <div key={r.label} className="flex items-center justify-between py-2 border-b border-light-outline-variant">
                    <dt className="font-body text-body-md text-light-on-surface-variant">{r.label}</dt>
                    <dd className={`font-label text-label-lg tabular-nums ${r.tone === "tertiary" ? "text-light-tertiary" : "text-light-on-surface"}`}>{r.value}</dd>
                  </div>
                ))}
              </dl>
            </section>

            <section className={`${card} gap-5`}>
              <div className="flex flex-col gap-3">
                <h2 className="font-title text-title-lg text-light-on-surface">{d.featuresTitle}</h2>
                <ul className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {d.features.map((f) => (
                    <li key={f.label} className="flex items-center gap-2 text-light-on-surface">
                      <Icon name={f.icon} size={20} className="text-light-primary" />
                      <span className="font-body text-body-md">{f.label}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="pt-4 border-t border-light-outline-variant flex flex-col gap-3">
                <h2 className="font-title text-title-lg text-light-on-surface">{d.nearbyTitle}</h2>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {d.nearby.map((n) => (
                    <li key={n.name} className="flex items-center justify-between bg-light-surface-container-low rounded-md px-4 py-2.5">
                      <span className="font-body text-body-md text-light-on-surface">{n.name}</span>
                      <span className="font-label text-label-md text-light-primary tabular-nums">{n.time}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {monthly !== null && (
              <section className="bg-light-surface-container-low border border-light-outline-variant rounded-lg p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex flex-col gap-1">
                  <span className="font-label text-label-md text-light-secondary">{d.mortgageLabel}</span>
                  <p className="font-title text-title-lg text-light-on-surface tabular-nums">เริ่มต้น {baht(monthly)} / เดือน*</p>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    คำนวณจากยอดกู้ {baht(p.price)} ดอกเบี้ย 5.3% ระยะเวลา 30 ปี
                  </p>
                </div>
                <LoanLink amount={p.price} />
              </section>
            )}
          </div>

          <aside id="contact-agent" className="lg:col-span-4 flex flex-col gap-5">
            <div className={`${card} gap-5`}>
              <div className="flex flex-col gap-1">
                <h2 className="font-title text-title-lg text-light-on-surface">ติดต่อเอเจนต์โครงการ</h2>
                <p className="font-body text-body-sm text-light-on-surface-variant">{d.agentNote}</p>
              </div>

              <div className="bg-light-surface-container-low border border-light-outline-variant rounded-md p-4 flex flex-col items-center text-center gap-3">
                <div className="bg-light-surface-container-lowest p-2 rounded border border-light-outline-variant">
                  <LineQr size="w-36 h-36" alt="QR Code LINE Official Andaman Living Phuket" />
                </div>
                <div className="flex flex-col gap-0.5">
                  <span className="font-label text-label-md text-light-on-surface">สแกน QR Code เพื่อแอด LINE</span>
                  <span className="font-body text-body-sm text-light-on-surface-variant">{site.lineId}</span>
                </div>
                <div className="flex items-center gap-2 w-full">
                  <a href={site.phoneHref} className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-full border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:border-light-primary font-label text-label-md">
                    <Icon name="call" size={16} />
                    <span>โทร</span>
                  </a>
                  <a href={site.lineUrl} rel="noopener" className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-full bg-line-brand text-on-line-brand hover:opacity-90 font-label text-label-md">
                    <Icon name="chat" size={16} />
                    <span>Line</span>
                  </a>
                </div>
              </div>

              <ContactForm
                variant="compact"
                defaultTitle={d.contactTitle}
                titlePlaceholder="หัวข้อที่ต้องการติดต่อ"
                descPlaceholder={p.tx === "เช่า" ? "ระบุวันที่สะดวกเข้าชม และระยะเวลาเช่า..." : "ระบุวันที่สะดวกเข้าชมโครงการ..."}
                success="ส่งข้อมูลเรียบร้อยแล้ว เอเจนต์จะติดต่อกลับโดยเร็ว"
              />
            </div>
          </aside>
        </div>
      </div>
      {listingLd(p, d).map((ld, i) => (
        <JsonLd key={i} data={ld} />
      ))}
    </div>
    </MainTemplate>
  );
}
