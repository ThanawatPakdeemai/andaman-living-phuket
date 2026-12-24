"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { LANGS, basePath, localePath } from "@/i18n";
import { useI18n } from "@/i18n/use-i18n";
import { cn } from "@/lib/utils";

const names = { th: "ภาษาไทย", en: "English" };

function Links({ query = "" }: { query?: string }) {
  const { lang, t } = useI18n();
  const path = basePath(usePathname());
  return (
    <nav aria-label={t.nav.language} data-lang-switch className="inline-flex items-center rounded-full border border-light-outline-variant p-0.5">
      {LANGS.map((l) => (
        <Link
          key={l}
          href={localePath(l, path) + query}
          hrefLang={l}
          lang={l}
          aria-label={names[l]}
          aria-current={l === lang ? "true" : undefined}
          scroll={false}
          className={cn(
            "px-1.5 sm:px-2.5 py-1.5 rounded-full font-label text-label-md uppercase transition-colors duration-state-change",
            l === lang ? "bg-light-primary text-light-on-primary" : "text-light-on-surface-variant hover:text-light-primary",
          )}
        >
          {l}
        </Link>
      ))}
    </nav>
  );
}

function LinksWithQuery() {
  const query = useSearchParams().toString();
  return <Links query={query && `?${query}`} />;
}

/** TH / EN switch: the same page in the other language, keeping its query (e.g. the property picked for a viewing). */
export function LanguageSwitch() {
  // useSearchParams needs a Suspense boundary so the pages stay static
  return (
    <Suspense fallback={<Links />}>
      <LinksWithQuery />
    </Suspense>
  );
}
