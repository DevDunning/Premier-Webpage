import CategoryComingSoon from "@/app/Components/CategoryComingSoon";
import { getCategory } from "@/data/categories";

import { categoryMetadata } from "@/lib/seo";

export const metadata = categoryMetadata("coffee-tables");

export default function CoffeeTablesPage() {
  return <CategoryComingSoon category={getCategory("coffee-tables")} />;
}