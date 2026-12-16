import CategoryComingSoon from "@/app/Components/CategoryComingSoon";
import { getCategory } from "@/data/categories";

import { categoryMetadata } from "@/lib/seo";

export const metadata = categoryMetadata("bedroom-storage");

export default function CategoryPage() {
  return <CategoryComingSoon category={getCategory("bedroom-storage")} />;
}