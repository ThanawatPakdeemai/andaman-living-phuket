import { notFound } from "next/navigation";
import { PropertyDetailTemplate } from "@/components/templates/property-detail-template";
import { getBySlug, getProperties } from "@/lib/catalog";
import { propertyMetadata } from "@/lib/seo";

// Listings published in the sheet later are rendered on first visit; unpublished ones 404.
export const generateStaticParams = async () => (await getProperties()).map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const p = await getBySlug((await params).slug);
  return p ? propertyMetadata(p) : {};
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const p = await getBySlug((await params).slug);
  if (!p) notFound();
  return <PropertyDetailTemplate property={p} />;
}
