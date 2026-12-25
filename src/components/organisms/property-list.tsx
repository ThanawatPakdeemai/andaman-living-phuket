"use client";

import { PropertyCard } from "@/components/molecules/property-card";
import { Icon } from "@/components/atoms/icon";
import { categories, type Category, type Property } from "@/data/properties";
import { useListingStore } from "@/stores/listing-store";
import { plural } from "@/i18n";
import { useI18n } from "@/i18n/use-i18n";
import { cn } from "@/lib/utils";

/** `fixed` = a category page: that category only, no category chips. */
export function PropertyList({ properties, fixed }: { properties: Property[]; fixed?: Category }) {
  const { t } = useI18n();
  const { applied, setCategory, reset } = useListingStore();
  const kw = applied.keyword.trim().toLowerCase();
  const max = applied.maxPrice === "all" ? Infinity : Number(applied.maxPrice);

  const list = properties.filter(
    (p) =>
      (fixed ? p.category === fixed : applied.category === "ทั้งหมด" || p.category === applied.category) &&
      (applied.tx === "ทั้งหมด" || p.tx === applied.tx || (applied.tx === "ซื้อ" && p.salePrice !== undefined)) &&
      (!kw || p.title.toLowerCase().includes(kw) || p.address.toLowerCase().includes(kw)) &&
      (applied.tx === "ซื้อ" ? (p.salePrice ?? p.price) <= max : p.tx === "เช่า" || p.price <= max),
  );

  return (
    <>
      {!fixed && (
      <div className="flex flex-wrap items-center gap-2" role="group" aria-label={t.list.filter}>
        {categories.map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={applied.category === c}
            onClick={() => setCategory(c)}
            className={cn(
              "px-4 py-2 rounded-full font-label text-label-md cursor-pointer transition-colors duration-state-change",
              applied.category === c
                ? "bg-light-primary text-light-on-primary"
                : "bg-light-surface-container-low text-light-on-surface-variant hover:bg-light-surface-container",
            )}
          >
            {t.category[c]}
          </button>
        ))}
      </div>
      )}

      <div className="flex items-center justify-between gap-4 border-b border-light-outline-variant pb-3 -mt-2">
        <span aria-live="polite" className="font-label text-label-md text-light-on-surface-variant tabular-nums">
          {plural(list.length, t.list.showing)}
        </span>
        <span className="text-right font-body text-body-sm text-light-on-surface-variant">{t.list.hint}</span>
      </div>

      <div className="flex flex-col gap-4">
        {list.length === 0 ? (
          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-10 text-center flex flex-col items-center gap-3">
            <Icon name="search_off" size={40} className="text-light-on-surface-variant" />
            <p className="font-title text-title-md text-light-on-surface">{t.list.empty}</p>
            <button type="button" onClick={reset} className="px-5 py-2 rounded bg-light-primary text-light-on-primary font-label text-label-md cursor-pointer">
              {t.list.showAll}
            </button>
          </div>
        ) : (
          list.map((p) => <PropertyCard key={p.id} p={p} />)
        )}
      </div>
    </>
  );
}
