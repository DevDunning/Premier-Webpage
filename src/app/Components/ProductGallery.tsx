import { catalogPhotos } from "@/lib/catalogPhotos";
import { products } from "@/data/products";
import { getCategory } from "@/data/categories";
import CatalogBrowser from "./CatalogBrowser";

export default function ProductGallery({ category }: { category: string }) {
  const { itemIds } = getCategory(category);
  const separateCategory = category === "living-room" ? "sectionals" : category === "recliners" ? "lift-chairs" : undefined;
  const separateIds = separateCategory ? getCategory(separateCategory).itemIds : undefined;
  const items = products.filter(product => {
    if (itemIds) return itemIds.includes(product.id);
    return product.category === category && !separateIds?.includes(product.id);
  })
    .map(product => {
      const images = catalogPhotos(product.id);
      if (!images.length) return product;
      const photoNote = product.id === "75115" ? "Model photo shows a sample finish. The showroom island has a green base."
        : product.id === "4891" ? "Shown in Walnut. Ask about the finish on display."
        : product.id.startsWith("LV4220") ? "Knoxville collection shown. Ask about the configuration on display."
        : product.category === "mattresses"
        ? "Model shown for reference. Mattress size may vary."
        : product.category === "dining"
          ? "Collection photo. Confirm the finish and chairs with the showroom."
          : ["3145", "30901"].includes(product.id)
            ? "Sample arrangement. Ask which pieces are on display."
            : product.photoNote;
      return { ...product, images: [...images, ...product.images], imageLabels: [product.name, ...(product.imageLabels ?? [])], photoNote };
    })
    .sort((first, second) => Number(Boolean(second.stagedPhoto)) - Number(Boolean(first.stagedPhoto)));
  const catalogItems = items.map(({ id, category, name, brand, description, images, imageLabels, photoNote, stagedPhoto, specifications, storeReference, collectionReference }) => ({
    id, category, name, brand, description, images, imageLabels, photoNote, stagedPhoto, specifications, storeReference, collectionReference,
  }));
  return <CatalogBrowser items={catalogItems} />;
}
