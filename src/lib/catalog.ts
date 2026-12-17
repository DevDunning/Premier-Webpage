import { categories, getCategory } from "@/data/categories";
import { products, type CatalogItem, type GalleryProduct } from "@/data/products";
import { storefrontPhotos } from "./catalogPhotos";

// Storage intentionally appears in both Bedroom and its own collection.
const dedicatedCollections: Record<string, string> = {
  "living-room": "sectionals",
  recliners: "lift-chairs",
};

export function productsForCategory(slug: string): GalleryProduct[] {
  const { itemIds } = getCategory(slug);
  if (itemIds) {
    const selected = new Set(itemIds);
    return products.filter(product => selected.has(product.id));
  }

  const collection = dedicatedCollections[slug];
  const excluded = new Set(collection ? getCategory(collection).itemIds : []);
  return products.filter(product =>
    product.category === slug && !excluded.has(product.id)
  );
}

export function categoryMemberships() {
  const memberships = new Map<string, string[]>();
  for (const category of categories) {
    for (const product of productsForCategory(category.slug)) {
      const titles = memberships.get(product.id) ?? [];
      memberships.set(product.id, [...titles, category.title]);
    }
  }
  return memberships;
}

// Only customer-facing fields cross the server/client boundary.
export function toCatalogItem(product: GalleryProduct): CatalogItem {
  const images = storefrontPhotos(product);
  return {
    id: product.id,
    name: product.name,
    brand: product.brand,
    category: product.category,
    description: product.description,
    specifications: product.specifications,
    stagedPhoto: product.stagedPhoto,
    storeReference: product.storeReference,
    collectionReference: product.collectionReference,
    images,
    imageLabels: product.imageLabels?.filter((_, index) => images.includes(product.images[index])),
    photoNote: product.photoNote,
  };
}
