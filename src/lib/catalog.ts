import { fromCatalog, type CatalogRow, type Property } from "@/data/properties";
import type { Lang } from "@/i18n";
import { toEnglish } from "@/i18n/property-en";

const { SUPABASE_URL, SUPABASE_ANON_KEY } = process.env;

/** Seconds between re-reads of the catalog; n8n refreshes it from the sheet every 30 minutes. */
export const CATALOG_REVALIDATE = 300;

/**
 * Listings published in the Google Sheet (via public.phuket_web_catalog).
 * Throws on failed or missing data, preserving the last good page during ISR.
 * A valid, explicitly empty catalog means every property is unpublished.
 */
export async function getProperties(lang: Lang = "th"): Promise<Property[]> {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/phuket_web_catalog?select=listings&singleton=eq.true`, {
    headers: { apikey: SUPABASE_ANON_KEY!, Authorization: `Bearer ${SUPABASE_ANON_KEY}` },
    next: { revalidate: CATALOG_REVALIDATE },
  });
  if (!res.ok) throw new Error(`catalog read failed: ${res.status}`);
  const [row] = (await res.json()) as { listings: CatalogRow[] }[];
  if (!Array.isArray(row?.listings)) throw new Error("catalog snapshot unavailable");
  const list = fromCatalog(row.listings);
  if (row.listings.length && !list.length) throw new Error("catalog contains no valid listings");
  return lang === "en" ? list.map(toEnglish) : list;
}

export async function getBySlug(slug: string, lang: Lang) {
  return (await getProperties(lang)).find((p) => p.slug === slug);
}
