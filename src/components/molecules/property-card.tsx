"use client";

import Link from "next/link";
import { Icon } from "@/components/atoms/icon";
import type { Property } from "@/data/properties";
import { useListingStore } from "@/stores/listing-store";

const sep = <span className="text-light-outline-variant">|</span>;

export function PropertyCard({ p }: { p: Property }) {
  const openModal = useListingStore((s) => s.openModal);
  // Real link for crawlers / middle-click; plain click opens the preview modal like the mockup.
  const open = (e: React.MouseEvent) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    openModal(p.id);
  };
  return (
    <article className="bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary rounded-lg p-4 md:p-5 shadow-sm transition-colors duration-state-change grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch">
      <button
        type="button"
        onClick={() => openModal(p.id)}
        aria-label={`ดูรายละเอียด ${p.name}`}
        className="md:col-span-4 min-h-44 rounded-md bg-light-surface-container-low border border-dashed border-light-outline-variant flex flex-col items-center justify-center gap-2 text-light-on-surface-variant hover:bg-light-surface-container transition-colors duration-state-change cursor-pointer"
      >
        <Icon name="image_not_supported" size={36} />
        <span className="font-label text-label-md">No Image</span>
        <span className="font-body text-body-sm">กดเพื่อดูรายละเอียดโครงการ</span>
      </button>

      <div className="md:col-span-8 flex flex-col justify-between gap-4">
        <div className="flex flex-col gap-2">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
            <div className="flex flex-col gap-0.5">
              <h3 className="font-title text-title-lg text-light-on-surface">
                {p.slug ? (
                  <Link href={`/${p.slug}`} onClick={open} className="hover:text-light-primary transition-colors">
                    {p.title}
                  </Link>
                ) : (
                  p.title
                )}
              </h3>
              <p className="font-body text-body-md text-light-on-surface-variant">{p.address}</p>
            </div>
            <div className="sm:text-right shrink-0">
              <p className="font-headline text-headline-md text-light-primary tabular-nums">{p.priceText}</p>
              <p className="font-body text-body-sm text-light-on-surface-variant tabular-nums">{p.psmText}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-light-on-surface font-body text-body-md pt-1">
            <span className="inline-flex items-center gap-1">
              <Icon name="bed" size={18} className="text-light-on-surface-variant" /> <span className="tabular-nums">{p.beds}</span>
              <span className="sr-only">ห้องนอน</span>
            </span>
            {sep}
            <span className="inline-flex items-center gap-1">
              <Icon name="bathtub" size={18} className="text-light-on-surface-variant" /> <span className="tabular-nums">{p.baths}</span>
              <span className="sr-only">ห้องน้ำ</span>
            </span>
            {sep}
            <span className="tabular-nums">{p.area}</span>
            {sep}
            <span>{p.typeShort}</span>
            {sep}
            <span className="text-light-tertiary font-label text-label-md">{p.tenure}</span>
            {sep}
            <span className="tabular-nums">ปีที่สร้างเสร็จ: {p.year}</span>
          </div>

          <p className="font-body text-body-sm text-light-on-surface-variant">{p.summary}</p>

          <div className="flex items-center gap-1.5 text-light-on-surface-variant font-body text-body-sm pt-0.5">
            <Icon name="schedule" size={16} />
            <time dateTime={p.postedISO}>{p.posted}</time>
          </div>
        </div>

        <footer className="pt-3 border-t border-light-outline-variant flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="font-label text-label-lg text-light-on-surface">ติดต่อเอเจนต์</span>
            <button type="button" onClick={() => openModal(p.id)} className="text-light-primary hover:underline font-label text-label-md cursor-pointer">
              ดูรายละเอียดโครงการ →
            </button>
          </div>
          <div className="flex items-center gap-2">
            <button type="button" aria-label="แชร์โครงการ" className="w-10 h-10 rounded-full border border-light-outline-variant flex items-center justify-center text-light-on-surface hover:border-light-primary cursor-pointer">
              <Icon name="send" size={18} />
            </button>
            <a href="tel:+6676248900" aria-label="โทรติดต่อเอเจนต์" className="w-10 h-10 rounded-full border border-light-outline-variant flex items-center justify-center text-light-on-surface hover:border-light-primary">
              <Icon name="call" size={18} />
            </a>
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
