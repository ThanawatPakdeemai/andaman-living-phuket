import en from "./en.json";
import th from "./th.json";

export type Lang = "th" | "en";
export type Dict = typeof th;
export const LANGS: Lang[] = ["th", "en"];

// Typed as th.json, so a text missing from en.json fails the build.
const dicts: Record<Lang, Dict> = { th, en };
export const toLang = (s?: string): Lang => (s === "en" ? "en" : "th");
export const getDict = (lang: Lang) => dicts[lang];

/** Thai is the default and has no prefix ("/home"); English lives under "/en" ("/en/home"). */
export const localePath = (lang: Lang, path: string) => (lang === "en" ? `/en${path === "/" ? "" : path}` : path);

/** The page's path without a language prefix (Thai pages are prerendered as "/th/…" but shown at "/…"). */
export const basePath = (pathname: string) => pathname.replace(/^\/(th|en)(?=\/|$)/, "") || "/";

/** Fills {name} placeholders. */
export const fill = (s: string, values: Record<string, string | number>) => s.replace(/\{(\w+)\}/g, (_, k) => String(values[k]));
export const plural = (n: number, forms: { one: string; other: string }) => fill(n === 1 ? forms.one : forms.other, { n });
