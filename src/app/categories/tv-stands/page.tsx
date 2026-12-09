import CategoryComingSoon from "@/app/Components/CategoryComingSoon";
import { getCategory } from "@/data/categories";

import { categoryMetadata } from "@/lib/seo";

export const metadata = categoryMetadata("tv-stands");

export default function CategoryPage() {
  return <CategoryComingSoon category={getCategory("tv-stands")} />;
}