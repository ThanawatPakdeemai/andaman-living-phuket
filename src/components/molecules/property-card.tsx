"use client";

import { PropertyImage } from "@/components/atoms/property-image";
import Link from "next/link";
import { Icon } from "@/components/atoms/icon";
import { propertyHref, type Property } from "@/data/properties";
import { fill, plural } from "@/i18n";
import { useI18n } from "@/i18n/use-i18n";
import { site } from "@/lib/site";
import { useListingStore } from "@/stores/listing-store";

const sep = <span className="text-light-outline-variant">|</span>;

export function PropertyCard({ p }: { p: Property }) {
  const { t, href } = useI18n();
  const openModal = useListingStore((s) => s.openModal);
  // Real link for crawlers / middle-click; plain click opens the preview modal like the mockup.
  const open = (e: React.MouseEvent) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    openModal(p.id);
  };
  const cover = p.detail.gallery[0];
  return (
    <article className="bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary rounded-lg p-4 md:p-5 shadow-sm transition-colors duration-state-change grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch">
      <button
        type="button"
        onClick={() => openModal(p.id)}
        aria-label={fill(t.list.open, { name: p.name })}
        className="md:col-span-4 relative min-h-44 rounded-md overflow-hidden bg-light-surface-container-low cursor-pointer"
      >
        <PropertyImage src={cover.src} alt={cover.alt} fill sizes="(min-width: 768px) 360px, 100vw" className="object-cover" />
      </button>

      <div className="md:col-span-8 min-w-0 flex flex-col justify-between gap-4">
        <div className="flex flex-col gap-2">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
            <div className="flex flex-col gap-0.5">
              <h3 className="font-title text-title-lg text-light-on-surface">
                <Link href={href(propertyHref(p))} onClick={open} className="hover:text-light-primary transition-colors">
                  {p.title}
                </Link>
              </h3>
              <p className="font-body text-body-md text-light-on-surface-variant">{p.address}</p>
            </div>
            <div className="sm:text-right min-w-0 sm:max-w-1/2">
              <p className="font-headline text-headline-md text-light-primary tabular-nums">{p.priceText}</p>
              <p className="font-body text-body-sm text-light-on-surface-variant tabular-nums">{p.psmText}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-light-on-surface font-body text-body-md pt-1">
            {p.beds > 0 && (
              <>
                <span className="inline-flex items-center gap-1">
                  <Icon name="bed" size={18} className="text-light-on-surface-variant" /> <span aria-hidden="true" className="tabular-nums">{p.beds}</span>
                  <span className="sr-only">{plural(p.beds, t.unit.bedroom)}</span>
                </span>
                {sep}
                <span className="inline-flex items-center gap-1">
                  <Icon name="bathtub" size={18} className="text-light-on-surface-variant" /> <span aria-hidden="true" className="tabular-nums">{p.baths}</span>
                  <span className="sr-only">{plural(p.baths, t.unit.bathroom)}</span>
                </span>
                {sep}
              </>
            )}
            <span className="tabular-nums">{p.area}</span>
            {sep}
            <span>{p.typeShort}</span>
          </div>

          <p className="font-body text-body-sm text-light-on-surface-variant">{p.summary}</p>

        </div>

        <footer className="pt-3 border-t border-light-outline-variant flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="font-label text-label-lg text-light-on-surface">{t.list.contactAgent}</span>
            <button type="button" onClick={() => openModal(p.id)} className="text-light-primary hover:underline font-label text-label-md cursor-pointer">
              {t.list.details}
            </button>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button type="button" aria-label={t.list.share} className="w-10 h-10 rounded-full border border-light-outline-variant flex items-center justify-center text-light-on-surface hover:border-light-primary cursor-pointer">
              <Icon name="send" size={18} />
            </button>
            <a href={site.phoneHref} aria-label={t.list.call} className="w-10 h-10 rounded-full border border-light-outline-variant flex items-center justify-center text-light-on-surface hover:border-light-primary">
              <Icon name="call" size={18} />
            </a>
            <Link href={href(`/book-viewing?property=${p.id}`)} className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full border border-light-primary text-light-primary hover:bg-light-surface-container-low font-label text-label-lg transition-colors">
              <Icon name="calendar_month" size={18} />
              <span>{t.list.book}</span>
            </Link>
            <a href="#contact-us" className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-line-brand text-on-line-brand hover:opacity-90 font-label text-label-lg transition-opacity">
              <Icon name="chat" size={18} />
              <span>Line</span>
            </a>
          </div>
        </footer>
      </div>
    </article>
  );
}
