import { notFound } from "next/navigation";
import { photoRequest, reviewInventory } from "./inventory";
import CatalogReview from "./CatalogReview";
import PhotoTasks from "./PhotoTasks";

export const metadata = {
  title: "Catalog review | Premier Furniture",
  robots: { index: false, follow: false },
};

export default function PhotoReview() {
  if (process.env.VERCEL_ENV !== "preview") notFound();

  const inventory = reviewInventory();
  const missing = inventory.filter(item => !item.images.length);
  const tasks = missing.map(item => ({
    group: item.categories.join(" / "),
    id: item.reference,
    name: [item.brand, item.name].filter(Boolean).join(" "),
    need: photoRequest(item),
  }));

  return (
    <main id="main-content" className="mx-auto max-w-6xl px-5 py-10">
      <p className="text-xs font-bold uppercase tracking-widest text-red-700">Preview only</p>
      <h1 className="mt-2 text-4xl font-bold">Catalog review</h1>
      <p className="mt-3 max-w-2xl text-stone-700">
        {inventory.length} listings · {missing.length} without photos.
        Check the model, finish, description and website usage rights before publishing.
      </p>
      <PhotoTasks rows={tasks} />
      <CatalogReview items={inventory} />
    </main>
  );
}
