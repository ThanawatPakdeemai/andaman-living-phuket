"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { CheckIcon, ChevronDownIcon, GlobeIcon } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { LANGS, basePath, localePath } from "@/i18n";
import { useI18n } from "@/i18n/use-i18n";
import { cn } from "@/lib/utils";

const names = { th: "ไทย", en: "English" };

function Dropdown({ query = "" }: { query?: string }) {
  const { lang, t } = useI18n();
  const path = basePath(usePathname());
  const [open, setOpen] = useState(false);
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        aria-label={`${t.nav.language} (${lang.toUpperCase()})`}
        className="group inline-flex items-center gap-1.5 h-10 px-2.5 sm:px-3 rounded-full border border-light-outline-variant font-label text-label-lg uppercase text-light-on-surface hover:border-light-primary hover:text-light-primary data-popup-open:border-light-primary data-popup-open:text-light-primary transition-colors duration-state-change cursor-pointer"
      >
        <GlobeIcon aria-hidden="true" className="size-4 max-[359px]:hidden" />
        {lang}
        <ChevronDownIcon aria-hidden="true" className="size-4 transition-transform duration-state-change group-data-popup-open:rotate-180" />
      </PopoverTrigger>
      {/* fixed: the header is sticky, so an absolute popup would scroll the page when it takes focus */}
      <PopoverContent aria-label={t.nav.language} align="end" sideOffset={8} positionMethod="fixed" className="w-48 gap-1 rounded-xl p-1.5">
        {LANGS.map((l) => (
          <Link
            key={l}
            href={localePath(l, path) + query}
            hrefLang={l}
            lang={l}
            aria-current={l === lang ? "true" : undefined}
            scroll={false}
            onClick={() => setOpen(false)}
            className={cn(
              "flex items-center gap-2 px-3 py-2.5 rounded-lg font-label text-label-lg transition-colors duration-state-change",
              l === lang ? "bg-light-surface-container-low text-light-primary" : "text-light-on-surface hover:bg-light-surface-container-low",
            )}
          >
            <span className="flex-1">{names[l]}</span>
            {l === lang && <CheckIcon aria-hidden="true" className="size-4" />}
            <span aria-hidden="true" className="text-label-md uppercase text-light-on-surface-variant">{l}</span>
          </Link>
        ))}
      </PopoverContent>
    </Popover>
  );
}

function DropdownWithQuery() {
  const query = useSearchParams().toString();
  return <Dropdown query={query && `?${query}`} />;
}

/** Language dropdown: the same page in the other language, keeping its query (e.g. the property picked for a viewing). */
export function LanguageSwitch() {
  // useSearchParams needs a Suspense boundary so the pages stay static
  return (
    <Suspense fallback={<Dropdown />}>
      <DropdownWithQuery />
    </Suspense>
  );
}
