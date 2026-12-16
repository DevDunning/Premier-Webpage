import CategoryComingSoon from "@/app/Components/CategoryComingSoon";
import { getCategory } from "@/data/categories";

import { categoryMetadata } from "@/lib/seo";

export const metadata = categoryMetadata("living-room");

export default function LivingRoomPage() {
  return <CategoryComingSoon category={getCategory("living-room")} />;
}