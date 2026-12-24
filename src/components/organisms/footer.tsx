import Link from "next/link";
import { Icon } from "@/components/atoms/icon";
import { fill } from "@/i18n";
import { getI18n } from "@/i18n/server";
import { site } from "@/lib/site";

/** "rich" = gradient footer of index.html; "simple" = slim footer of the other pages. */
export async function Footer({ variant = "simple" }: { variant?: "simple" | "rich" }) {
  const { t, href } = await getI18n();
  const links = [
    { href: href("/home"), label: t.category["บ้าน"] },
    { href: href("/condominium"), label: t.category["คอนโดมิเนียม"] },
    { href: href("/land"), label: t.category["ที่ดิน"] },
    { href: href("/loan-calculator"), label: t.nav.loan },
    { href: href("/contact-us"), label: t.nav.contact },
  ];
  if (variant === "simple")
    return (
      <footer className="bg-light-surface-container-low border-t border-light-outline-variant py-8">
        <div className="max-w-7xl mx-auto px-4 md:px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Icon name="waves" size={20} className="text-light-primary" />
            <span className="font-title text-title-md text-light-on-surface">Andaman Living Phuket</span>
          </div>
          <p className="font-body text-body-sm text-light-on-surface-variant text-center md:text-right">
            {t.footer.simple}
          </p>
        </div>
      </footer>
    );

  return (
    <footer className="bg-gradient-to-r from-light-primary via-light-tertiary to-light-secondary text-light-on-primary py-10">
      <div className="max-w-7xl mx-auto px-4 md:px-6 flex flex-col gap-6">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-6 border-b border-light-on-primary/20">
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-md bg-light-surface-container-lowest text-light-primary flex items-center justify-center">
                <Icon name="waves" size={20} />
              </div>
              <span className="font-title text-title-lg text-light-on-primary">Andaman Living Phuket</span>
            </div>
            <p className="font-body text-body-md text-light-on-primary-container">{t.footer.quote}</p>
          </div>
          <nav aria-label={t.footer.links} className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {links.map((l) => (
              <Link key={l.href} href={l.href} className="font-label text-label-md text-light-on-primary hover:underline">
                {l.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-body text-body-sm text-light-on-primary-container">{t.footer.rich}</p>
          <span className="font-label text-label-sm text-light-on-primary">
            {fill(t.footer.contact, { line: site.lineId, phone: site.phone })}
          </span>
        </div>
      </div>
    </footer>
  );
}
