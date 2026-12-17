import { productsForCategory, toCatalogItem } from "@/lib/catalog";
import CatalogBrowser from "./CatalogBrowser";

export default function ProductGallery({ category }: { category: string }) {
  const items = productsForCategory(category)
    .map(toCatalogItem)
    .sort((a, b) => Number(Boolean(b.stagedPhoto)) - Number(Boolean(a.stagedPhoto)));

  return <CatalogBrowser items={items} />;
}
