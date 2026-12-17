import smallPhotos from "@/data/smallPhotos.json";
import type { GalleryProduct } from "@/data/products";

const undersized = new Set<string>(smallPhotos);

// Sample finishes and a third-party review photo. Replacements can use new filenames.
const reviewOnly = new Set([
  "/images/products/0170r-model.webp",
  "/images/products/fs4130dwlfp-model.webp",
  "/images/products/11mz13-model.webp",
  "/images/products/c15-model.webp",
  "/images/products/s15-model.webp",
  "/images/products/6m57-model.webp",
  "/images/products/1aw47-model.webp",
  "/images/products/7m17-model.webp",
  "/images/products/1aw27-model.webp",
  "/images/products/9n67lu-genet.webp",
  "/images/products/9mw87-1-model.webp",
  "/images/products/4130-model.webp",
  "/images/products/11bz13-model.webp",
  "/images/products/mint-catalog.webp",
]);

const detailOnly = /-(colors|upholstery|swatch|fabric|chenille)\.webp$/i;

// Catalog imports stay in photo review until a specific local file is assigned.
export function storefrontPhotos(product: GalleryProduct) {
  if (!product.source) return [];

  return product.images.filter(path =>
    !reviewOnly.has(path) && !undersized.has(path) && !detailOnly.test(path)
  );
}
