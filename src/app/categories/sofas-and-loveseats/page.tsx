import { permanentRedirect } from "next/navigation";

export default function CategoryPage() {
  permanentRedirect("/categories/living-room");
}
