import CategoryComingSoon from "@/app/Components/CategoryComingSoon";
import { getCategory } from "@/data/categories";

import { categoryMetadata } from "@/lib/seo";

export const metadata = categoryMetadata("bedroom");

export default function BedroomPage() {
  return <CategoryComingSoon category={getCategory("bedroom")} />;
}