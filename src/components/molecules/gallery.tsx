"use client";

import { PropertyImage } from "@/components/atoms/property-image";
import { useState } from "react";
import { Icon } from "@/components/atoms/icon";
import type { Photo } from "@/data/properties";
import { useI18n } from "@/i18n/use-i18n";
import { cn } from "@/lib/utils";

export function Gallery({ photos, label }: { photos: Photo[]; label: string }) {
  const { t } = useI18n();
  const [i, setI] = useState(0);
  const step = (d: number) => setI((i + d + photos.length) % photos.length);
  const nav = "w-10 h-10 rounded-full bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:border-light-primary flex items-center justify-center shadow-sm cursor-pointer";

  return (
    <section aria-label={label} className="flex flex-col gap-3">
      <div className="relative rounded-lg overflow-hidden border border-light-outline-variant bg-light-surface-container-low">
        <PropertyImage
          key={photos[i].src}
          src={photos[i].src}
          alt={photos[i].alt}
          width={photos[i].width}
          height={photos[i].height}
          sizes="(min-width: 1280px) 1232px, 100vw"
          priority={i === 0}
          className="w-full h-64 sm:h-80 md:h-[460px] object-cover"
        />
        <div className="absolute bottom-4 right-4 flex items-center gap-2">
          <button type="button" onClick={() => step(-1)} aria-label={t.property.previousPhoto} className={nav}>
            <Icon name="chevron_left" size={20} />
          </button>
          <span aria-live="polite" className="px-3.5 py-1.5 rounded-full bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant font-label text-label-md tabular-nums shadow-sm">
            {i + 1} / {photos.length}
          </span>
          <button type="button" onClick={() => step(1)} aria-label={t.property.nextPhoto} className={nav}>
            <Icon name="chevron_right" size={20} />
          </button>
        </div>
      </div>

      <div className="grid gap-3" style={{ gridTemplateColumns: `repeat(${photos.length}, minmax(0, 1fr))` }}>
        {photos.map((p, n) => (
          <button
            key={p.src}
            type="button"
            onClick={() => setI(n)}
            aria-label={p.thumbAlt}
            aria-current={n === i}
            className={cn(
              "rounded-md overflow-hidden border-2 focus-visible:ring-2 focus-visible:ring-light-primary cursor-pointer",
              n === i ? "border-light-primary" : "border-transparent opacity-80 hover:opacity-100",
            )}
          >
            <PropertyImage src={p.src} alt={p.thumbAlt} width={320} height={192} sizes="(min-width: 768px) 300px, 33vw" className="w-full h-20 md:h-24 object-cover" />
          </button>
        ))}
      </div>
    </section>
  );
}
