import { PropertyDetailTemplate } from "@/components/templates/property-detail-template";
import { getBySlug } from "@/data/properties";
import { propertyMetadata } from "@/lib/seo";

const property = getBySlug("condominium")!;

export const metadata = propertyMetadata(property);

export default function Page() {
  return <PropertyDetailTemplate property={property} />;
}
