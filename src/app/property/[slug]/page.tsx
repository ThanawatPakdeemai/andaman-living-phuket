import { notFound } from "next/navigation";
import { PropertyDetailTemplate } from "@/components/templates/property-detail-template";
import { getBySlug, properties } from "@/data/properties";
import { propertyMetadata } from "@/lib/seo";

export const dynamicParams = false; // unknown slugs 404 instead of rendering

export const generateStaticParams = () => properties.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const p = getBySlug((await params).slug);
  return p ? propertyMetadata(p) : {};
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const p = getBySlug((await params).slug);
  if (!p) notFound();
  return <PropertyDetailTemplate property={p} />;
}
