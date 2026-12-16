import CategoryComingSoon from "@/app/Components/CategoryComingSoon";
import { getCategory } from "@/data/categories";

import { categoryMetadata } from "@/lib/seo";

export const metadata = categoryMetadata("mattresses");

export default function MattressesPage() {
  return <CategoryComingSoon category={getCategory("mattresses")} />;
}