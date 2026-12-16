import type { Metadata, Viewport } from "next";
import { Noto_Sans_Thai, Prompt, Spline_Sans_Mono } from "next/font/google";
import "./globals.css";
import { JsonLd } from "@/components/atoms/json-ld";
import { SITE_URL, abs, site } from "@/lib/site";

const prompt = Prompt({ subsets: ["thai", "latin"], weight: ["500", "600", "700"], variable: "--font-prompt", display: "swap" });
const notoThai = Noto_Sans_Thai({ subsets: ["thai", "latin"], weight: ["400", "500", "600", "700"], variable: "--font-noto-thai", display: "swap" });
const splineMono = Spline_Sans_Mono({ subsets: ["latin"], weight: ["500"], variable: "--font-spline-mono", display: "swap" });

const ICON_FONT =
  "https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&icon_names=account_balance,add_home,arrow_back,badge,bathtub,bed,calculate,calendar_month,call,chat,check_circle,chevron_left,chevron_right,close,directions_car,expand_less,expand_more,explore,fitness_center,garage_home,image_not_supported,kitchen,laptop_mac,local_parking,location_on,mail,menu,park,pool,qr_code_2,real_estate_agent,schedule,search,search_off,send,solar_power,support_agent,verified_user,waves,yard&display=block";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Andaman Living Phuket — ค้นหา ซื้อขาย เช่า อสังหาริมทรัพย์ภูเก็ต",
    template: "%s | Andaman Living Phuket",
  },
  description: site.description,
  applicationName: site.name,
  openGraph: {
    type: "website",
    locale: "th_TH",
    siteName: site.name,
    images: [{ url: "/images/similan.png", width: 800, height: 533, alt: "ชายหาดและน้ำทะเลใสของภูเก็ต" }],
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = { themeColor: "#00604F", width: "device-width", initialScale: 1 };

const orgLd = {
  "@context": "https://schema.org",
  "@type": "RealEstateAgent",
  "@id": abs("/#organization"),
  name: site.name,
  url: SITE_URL,
  image: abs("/images/similan.png"),
  telephone: "+66-76-248-900",
  email: site.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: "88/12 ถนนเจ้าฟ้าตะวันตก ต.วิชิต",
    addressLocality: "เมืองภูเก็ต",
    addressRegion: "ภูเก็ต",
    postalCode: "83000",
    addressCountry: "TH",
  },
  areaServed: "Phuket, Thailand",
  openingHours: "Mo-Su 09:00-20:00",
};

const siteLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: site.name,
  url: SITE_URL,
  inLanguage: "th",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="th" className={`${prompt.variable} ${notoThai.variable} ${splineMono.variable}`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href={ICON_FONT} />
      </head>
      <body className="bg-light-surface text-light-on-surface font-body antialiased">
        {children}
        <JsonLd data={orgLd} />
        <JsonLd data={siteLd} />
      </body>
    </html>
  );
}
