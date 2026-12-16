export const priorityProductIds = [
  "PC8350515",
  "PC8350518",
  "2200315",
  "2200318",
  "PCU1340061",
  "PC5260625",
];

export function productPagePath(id: string) {
  return priorityProductIds.includes(id) ? `/products/${id.toLowerCase()}` : undefined;
}
