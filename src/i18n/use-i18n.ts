"use client";

import { useParams } from "next/navigation";
import { getDict, localePath, toLang } from ".";

export function useI18n() {
  const lang = toLang(useParams<{ lang?: string }>().lang);
  return { lang, t: getDict(lang), href: (path: string) => localePath(lang, path) };
}
