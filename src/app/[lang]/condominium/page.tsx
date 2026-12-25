import { CategoryTemplate } from "@/components/templates/category-template";
import { categoryMetadata } from "@/lib/seo";
import { getI18n } from "@/i18n/server";

export const generateMetadata = async () => categoryMetadata((await getI18n()).lang, "condominium");

export default function Page() {
  return <CategoryTemplate category="คอนโดมิเนียม" icon="waves" page="condominium" />;
}
