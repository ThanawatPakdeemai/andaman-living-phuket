import { MainTemplate } from "@/components/templates/main-template";
import type { Metadata } from "next";
import Link from "next/link";
import { PageBanner } from "@/components/molecules/page-banner";
import { LoanCalculator } from "@/components/organisms/loan-calculator";
import { LoanSummary } from "@/components/molecules/loan-summary";
import { Icon } from "@/components/atoms/icon";
import { JsonLd } from "@/components/atoms/json-ld";
import { abs } from "@/lib/site";

const description =
  "เครื่องมือคำนวณสินเชื่อบ้าน ทาวน์โฮม คอนโดมิเนียมในภูเก็ต คำนวณยอดผ่อนต่อเดือนแบบลดต้นลดดอกและวงเงินกู้สูงสุดจากรายได้ พร้อมอัตราดอกเบี้ยอ้างอิง";

export const metadata: Metadata = {
  title: "คำนวณสินเชื่ออสังหาริมทรัพย์ — ยอดผ่อนต่อเดือน & วงเงินกู้สูงสุด",
  description,
  alternates: { canonical: "/loan-calculator" },
  openGraph: { url: "/loan-calculator", title: "คำนวณสินเชื่ออสังหาริมทรัพย์ | Andaman Living Phuket", description },
};

const rates = [
  { label: "บ้านใหม่ / โครงการพันธมิตร", rate: "3.15% – 3.90%", tone: "text-light-primary" },
  { label: "คอนโดมิเนียม / ทาวน์โฮม", rate: "3.50% – 4.45%", tone: "text-light-primary" },
  { label: "บ้านมือสอง / รีไฟแนนซ์", rate: "4.20% – 5.30%", tone: "text-light-secondary" },
];

const appLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "เครื่องคำนวณสินเชื่ออสังหาริมทรัพย์ Andaman Living Phuket",
  url: abs("/loan-calculator"),
  applicationCategory: "FinanceApplication",
  operatingSystem: "Any",
  inLanguage: "th",
  offers: { "@type": "Offer", price: "0", priceCurrency: "THB" },
};

export default function LoanCalculatorPage() {
  return (
    <MainTemplate>
      <PageBanner icon="calculate" badge="Real Estate Loan Calculator" badgeTone="secondary" title="คำนวณสินเชื่ออสังหาริมทรัพย์">
        วางแผนการเงินก่อนซื้อบ้าน ทาวน์โฮม หรือคอนโดมิเนียมในภูเก็ต คำนวณได้ทั้งยอดผ่อนชำระรายเดือนและวงเงินกู้สูงสุด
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
                <h2 className="font-title text-title-lg text-light-on-surface">อัตราดอกเบี้ยอ้างอิงเบื้องต้น</h2>
                <span className="font-label text-label-sm text-light-tertiary">อัปเดต 2026</span>
              </div>
              <div className="flex flex-col divide-y divide-light-outline-variant">
                {rates.map((r) => (
                  <div key={r.label} className="py-2.5 flex items-center justify-between gap-2">
                    <span className="font-body text-body-md text-light-on-surface">{r.label}</span>
                    <span className={`font-label text-label-lg tabular-nums ${r.tone}`}>{r.rate}</span>
                  </div>
                ))}
              </div>
              <Link href="/contact-us" className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors duration-state-change">
                <Icon name="support_agent" size={18} />
                <span className="font-label text-label-lg">ปรึกษาเจ้าหน้าที่สินเชื่อ</span>
              </Link>
            </div>
          </aside>
        </div>
      </section>
      <JsonLd data={appLd} />
    </MainTemplate>
  );
}
