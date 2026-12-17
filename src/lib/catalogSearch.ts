import type { CatalogItem } from "@/data/products";
import { seatingSets } from "@/data/seatingSets";

type Filters = {
  query: string;
  brand: string;
  itemType: string;
  size: string;
  width: string;
  photosOnly: boolean;
};

export function widthInches(item: CatalogItem) {
  const specs = item.specifications;
  const raw = specs?.Width ?? specs?.Dimensions ?? specs?.["Table dimensions"] ?? "";
  const match = raw.match(/^(\d+(?:\.\d+)?)([¼½¾]?)(?:″\s*W| inches?$)/i);
  if (!match) return undefined;
  const fraction = ({ "¼": 0.25, "½": 0.5, "¾": 0.75 } as Record<string, number>)[match[2]] ?? 0;
  return Number(match[1]) + fraction;
}

function itemNumber(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]/g, "");
}

function matchesTerms(product: CatalogItem, terms: string[]) {
  const fields = [
    product.name,
    product.brand,
    product.id,
    product.description,
    ...Object.values(product.specifications ?? {}),
  ];
  const text = fields.join(" ").toLowerCase();
  const id = itemNumber(product.id);

  return terms.every(term => {
    if (text.includes(term)) return true;
    // Customers often omit punctuation from the printed item number.
    if (!/^[a-z0-9#-]*\d[a-z0-9-]*$/.test(term)) return false;
    return id.includes(itemNumber(term));
  });
}

export function searchCatalog(items: CatalogItem[], filters: Filters) {
  const { query, brand, itemType, size, width, photosOnly } = filters;
  const terms = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  // Companion pieces can mention each other in descriptions. An exact SKU wins.
  const number = itemNumber(query);
  const exact = /\d/.test(number) && items.some(item => itemNumber(item.id) === number);

  const selection = items.filter(product => {
    if (brand && product.brand !== brand) return false;
    if (itemType && product.specifications?.["Item type"] !== itemType) return false;
    if (size && product.specifications?.Size !== size) return false;
    if (width && (widthInches(product) ?? Infinity) > Number(width)) return false;
    if (photosOnly && !product.images.length) return false;
    if (exact) return itemNumber(product.id) === number;
    return !terms.length || matchesTerms(product, terms);
  });

  // Group a set only when both pieces match the current filters.
  const byId = new Map(selection.map(item => [item.id, item]));
  const pairs = seatingSets.flatMap(set => {
    const sofa = byId.get(set.sofaId);
    const loveseat = byId.get(set.loveseatId);
    return sofa && loveseat ? [{ ...set, sofa, loveseat }] : [];
  });
  const pairedIds = new Set(pairs.flatMap(pair => [pair.sofaId, pair.loveseatId]));
  const singles = selection.filter(item => !pairedIds.has(item.id));
  return { selection, pairs, singles };
}
