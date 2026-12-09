import CategoryComingSoon from "@/app/Components/CategoryComingSoon";
import { getCategory } from "@/data/categories";

import { categoryMetadata } from "@/lib/seo";

export const metadata = categoryMetadata("dining");

export default function DiningPage() {
  return <CategoryComingSoon category={getCategory("dining")} />;
}