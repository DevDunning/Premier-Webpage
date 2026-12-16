import CategoryComingSoon from "@/app/Components/CategoryComingSoon";
import { getCategory } from "@/data/categories";

import { categoryMetadata } from "@/lib/seo";

export const metadata = categoryMetadata("recliners");

export default function ReclinersPage() {
  return <CategoryComingSoon category={getCategory("recliners")} />;
}