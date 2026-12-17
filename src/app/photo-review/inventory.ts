import { additionalClearanceOffers, clearanceItems } from "@/data/clearance";
import { products } from "@/data/products";
import imports from "@/data/catalogPhotos.json";
import sources from "@/data/photoSources.json";
import { categoryMemberships, toCatalogItem } from "@/lib/catalog";

export type ReviewItem = {
  key: string;
  reference: string;
  name: string;
  brand: string;
  categories: string[];
  description: string;
  images: string[];
  candidate?: string;
  source?: string;
  compare?: string;
  note?: string;
  size?: string;
  finish?: string;
  location?: string;
  availability?: string;
  price?: number;
};

const imported: Record<string, string> = imports;
const byId = new Map(sources.map(source => [source.id, source]));
const locations = { mckenzie: "McKenzie", unionCity: "Union City" };

export function reviewInventory(): ReviewItem[] {
  const memberships = categoryMemberships();
  const regular = products.map((product): ReviewItem => {
    const item = toCatalogItem(product);
    const source = byId.get(item.id);
    const specs = item.specifications;
    return {
      key: "product/" + item.id,
      reference: item.id,
      brand: item.brand,
      name: item.name,
      description: item.description,
      categories: memberships.get(item.id) ?? ["Unassigned"],
      images: item.images,
      size: specs?.Size,
      finish: specs?.["Showroom color"] ?? specs?.Finish,
      note: item.photoNote,
      source: source?.page || product.source || product.imageSource,
      compare: source?.review,
      candidate: imported[item.id] ?? product.images.find(path => !item.images.includes(path)),
    };
  });

  const offers = [...clearanceItems, ...additionalClearanceOffers];
  const clearance = offers.map((offer): ReviewItem => {
    const reference = "reference" in offer ? offer.reference : offer.id;
    const images = "image" in offer
      ? [offer.image, ...(offer.additionalImages ?? []), ...(offer.roomImage ? [offer.roomImage] : [])]
      : [...(offer.photos ?? []), ...(offer.pieces?.Sofa ?? []), ...(offer.pieces?.Loveseat ?? [])];

    return {
      key: "clearance/" + reference,
      reference: offer.id ?? reference,
      name: offer.name,
      brand: "",
      description: offer.description,
      categories: ["Clearance"],
      images: [...new Set(images)],
      candidate: imported[reference],
      source: "imageSource" in offer ? offer.imageSource : offer.photoPage,
      price: offer.price,
      availability: offer.status,
      location: offer.showroom && locations[offer.showroom],
      note: offer.condition,
    };
  });
  const items = [...clearance, ...regular];
  if (new Set(items.map(item => item.key)).size !== items.length) {
    throw new Error("Duplicate catalog key. Check product IDs and clearance references.");
  }
  return items;
}

export function photoRequest(item: ReviewItem) {
  if (item.compare) return "Check factory tag against " + item.compare;
  if (item.key === "clearance/black-floor-mirror") return "Check maker and model. Exclude TEI 8715-B.";
  if (item.price !== undefined) return "Confirm model numbers, finish, location and price";
  if (item.categories.includes("Mattresses")) return "Full model and comfort level from mattress label";
  return "Confirm factory model, finish and configuration";
}
