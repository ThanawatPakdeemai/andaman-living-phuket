import { lang as rootLang } from "next/root-params";
import { getDict, localePath, toLang } from ".";

/** Language of the page being rendered, for Server Components. Client Components use useI18n. */
export async function getI18n() {
  const lang = toLang(await rootLang());
  return { lang, t: getDict(lang), href: (path: string) => localePath(lang, path) };
}
