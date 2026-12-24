"use client";

import { PropertyImage } from "@/components/atoms/property-image";
import Link from "next/link";
import { Icon } from "@/components/atoms/icon";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { propertyHref, type Property } from "@/data/properties";
import { plural } from "@/i18n";
import { useI18n } from "@/i18n/use-i18n";
import { useListingStore } from "@/stores/listing-store";

export function PropertyModal({ properties }: { properties: Property[] }) {
  const { t, href } = useI18n();
  const { modalId, closeModal } = useListingStore();
  const p = properties.find((x) => x.id === modalId);

  return (
    <Dialog open={!!p} onOpenChange={(o) => !o && closeModal()}>
      <DialogContent>
        {p && (
          <>
            <DialogHeader>
              <DialogTitle>{p.title}</DialogTitle>
              <DialogDescription>{p.address}</DialogDescription>
            </DialogHeader>

            <div className="relative w-full h-52 rounded-md overflow-hidden bg-light-surface-container-low">
              <PropertyImage src={p.detail.gallery[0].src} alt={p.detail.gallery[0].alt} fill sizes="(min-width: 640px) 560px, 100vw" className="object-cover" />
            </div>

            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <span className="font-headline text-headline-md text-light-primary tabular-nums">{p.priceText}</span>
              <span className="font-body text-body-md text-light-on-surface-variant tabular-nums">{p.psmText}</span>
            </div>

            <p className="font-body text-body-md text-light-on-surface">
              {p.beds > 0 && `${plural(p.beds, t.unit.bedroom)} · ${plural(p.baths, t.unit.bathroom)} · `}
              {p.area} · {p.typeShort}
            </p>
            <p className="font-body text-body-md text-light-on-surface-variant">{p.summary}</p>

            <div className="pt-3 border-t border-light-outline-variant flex flex-wrap items-center justify-end gap-3">
              <button type="button" onClick={closeModal} className="px-5 py-2.5 rounded border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container-low font-label text-label-lg cursor-pointer">
                {t.list.close}
              </button>
              <Link href={href(propertyHref(p))} onClick={closeModal} className="px-5 py-2.5 rounded border border-light-primary text-light-primary hover:bg-light-surface-container-low font-label text-label-lg">
                {t.list.fullDetails}
              </Link>
              <Link href={href(`/book-viewing?property=${p.id}`)} onClick={closeModal} className="inline-flex items-center gap-2 px-5 py-2.5 rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container font-label text-label-lg">
                <Icon name="calendar_month" size={18} />
                <span>{t.list.bookThis}</span>
              </Link>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
