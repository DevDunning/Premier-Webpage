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
    .sort((first, second) => Number(Boolean(second.stagedPhoto)) - Number(Boolean(first.stagedPhoto)));
  const catalogItems = items.map(({ id, category, name, brand, description, images, imageLabels, photoNote, stagedPhoto, specifications, storeReference, collectionReference }) => ({
    id, category, name, brand, description, images, imageLabels, photoNote, stagedPhoto, specifications, storeReference, collectionReference,
  }));
  return <CatalogBrowser items={catalogItems} />;
}
