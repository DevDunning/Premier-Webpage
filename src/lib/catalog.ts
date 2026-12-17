import { categories, getCategory } from "@/data/categories";
import { products, type CatalogItem, type GalleryProduct } from "@/data/products";
import { catalogPhotos } from "./catalogPhotos";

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

const arrangement = "Sample arrangement. Ask which pieces are on display.";
const knoxville = "Knoxville collection shown. Ask about the configuration on display.";
const photoNotes: Record<string, string> = {
  "75115": "Model photo shows a sample finish. The showroom island has a green base.",
  "4891": "Shown in Walnut. Ask about the finish on display.",
  "LV4220961": knoxville,
  "LV4220960": knoxville,
  "3145": arrangement,
  "30901": arrangement,
};

function importedPhotoNote(product: GalleryProduct) {
  if (photoNotes[product.id]) return photoNotes[product.id];
  if (product.category === "mattresses") return "Model shown for reference. Mattress size may vary.";
  if (product.category === "dining") return "Collection photo. Confirm the finish and chairs with the showroom.";
  return product.photoNote;
}

// Only customer-facing fields cross the server/client boundary.
export function toCatalogItem(product: GalleryProduct): CatalogItem {
  const imported = catalogPhotos(product.id);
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
    images: [...imported, ...product.images],
    imageLabels: [...imported.map(() => product.name), ...(product.imageLabels ?? [])],
    photoNote: imported.length ? importedPhotoNote(product) : product.photoNote,
  };
}
