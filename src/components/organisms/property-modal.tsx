"use client";

import Link from "next/link";
import { Icon } from "@/components/atoms/icon";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { properties } from "@/data/properties";
import { useListingStore } from "@/stores/listing-store";

export function PropertyModal() {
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

            <div className="w-full h-52 rounded-md bg-light-surface-container-low border border-dashed border-light-outline-variant flex flex-col items-center justify-center gap-2 text-light-on-surface-variant">
              <Icon name="image_not_supported" size={40} />
              <span className="font-label text-label-md">No Image</span>
            </div>

            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <span className="font-headline text-headline-md text-light-primary tabular-nums">{p.priceText}</span>
              <span className="font-body text-body-md text-light-on-surface-variant tabular-nums">{p.psmText}</span>
            </div>

            <p className="font-body text-body-md text-light-on-surface">
              {p.beds} ห้องนอน · {p.baths} ห้องน้ำ · {p.area} · {p.typeShort} · {p.tenure} · ปีที่สร้างเสร็จ {p.year}
            </p>
            <p className="font-body text-body-md text-light-on-surface-variant">{p.summary}</p>

            <div className="pt-3 border-t border-light-outline-variant flex flex-wrap items-center justify-end gap-3">
              <button type="button" onClick={closeModal} className="px-5 py-2.5 rounded border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container-low font-label text-label-lg cursor-pointer">
                ปิด
              </button>
              {p.slug && (
                <Link href={`/${p.slug}`} onClick={closeModal} className="px-5 py-2.5 rounded border border-light-primary text-light-primary hover:bg-light-surface-container-low font-label text-label-lg">
                  ดูหน้ารายละเอียดเต็ม
                </Link>
              )}
              <a href="#contact-us" onClick={closeModal} className="inline-flex items-center gap-2 px-5 py-2.5 rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container font-label text-label-lg">
                <Icon name="chat" size={18} />
                <span>นัดชม / ติดต่อเอเจนต์</span>
              </a>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
