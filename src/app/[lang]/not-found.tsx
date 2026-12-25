import Link from "next/link";
import { Icon } from "@/components/atoms/icon";
import { getI18n } from "@/i18n/server";

export const generateMetadata = async () => ({ title: (await getI18n()).t.notFound.title, robots: { index: false } });

export default async function NotFound() {
  const { t, href } = await getI18n();
  return (
    <div className="max-w-xl mx-auto px-4 py-24 text-center flex flex-col items-center gap-4">
      <Icon name="search_off" size={48} className="text-light-on-surface-variant" />
      <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">{t.notFound.title}</h1>
      <Link href={href("/")} className="px-5 py-2.5 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container">
        {t.property.back}
      </Link>
    </div>
  );
}
