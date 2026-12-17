import type { ReviewItem } from "./inventory";

export const decisions = ["Undecided", "Keep", "Hold", "Discontinued"] as const;
export type Decision = typeof decisions[number];
export type Decisions = Record<string, Decision>;

export function categoryCounts(items: ReviewItem[], choices: Decisions) {
  const counts = new Map<string, { total: number; keep: number }>();
  for (const item of items) {
    for (const category of item.categories) {
      const count = counts.get(category) ?? { total: 0, keep: 0 };
      count.total++;
      if (choices[item.key] === "Keep") count.keep++;
      counts.set(category, count);
    }
  }
  return [...counts.entries()].sort(([a], [b]) => a.localeCompare(b));
}

export function inventoryRows(items: ReviewItem[], choices: Decisions) {
  const header = [
    "Decision", "Action", "Department", "Store reference", "Brand", "Product",
    "Display size", "Showroom / warehouse", "Availability", "Clearance price only",
    "Photo status", "Factory model", "Fabric / finish", "Reference link",
    "Dealer asset or filename", "Web permission reference", "Current description",
    "Revised description", "Corrections / notes", "Record key",
  ];
  const rows = items.map(item => [
    choices[item.key] ?? "Undecided", "", item.categories.join(" / "),
    item.reference, item.brand, item.name, item.size ?? "", item.location ?? "",
    item.availability ?? "", item.price?.toString() ?? "",
    item.images.length ? "On file" : "Needed", "", item.finish ?? "",
    item.source ?? "", "", "", item.description, "", item.note ?? "", item.key,
  ]);
  return [header, ...rows];
}

function csvCell(value: string) {
  const safe = /^\s*[=+@-]/.test(value) ? "'" + value : value;
  return '"' + safe.replaceAll('"', '""') + '"';
}

export function downloadCsv(filename: string, rows: string[][]) {
  const csv = rows.map(row => row.map(csvCell).join(",")).join("\r\n");
  const url = URL.createObjectURL(new Blob(["\ufeff", csv], { type: "text/csv;charset=utf-8" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}
