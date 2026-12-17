"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import type { ReviewItem } from "./inventory";
import { categoryCounts, decisions, downloadCsv, inventoryRows } from "./review";
import type { Decision, Decisions } from "./review";

const storageKey = "premier:catalog-review:v1";
const field = "min-h-11 rounded-lg border border-stone-300 bg-white px-3 text-base";

function readDraft(): Decisions {
  if (typeof window === "undefined") return {};
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) ?? "{}") as Decisions;
    return Object.fromEntries(
      Object.entries(saved).filter(([, value]) => decisions.includes(value))
    );
  } catch {
    return {};
  }
}

function ItemReview({ item, decision, onChange }: {
  item: ReviewItem;
  decision: Decision;
  onChange: (value: Decision) => void;
}) {
  const photo = item.candidate ?? item.images[0];
  return (
    <article className="flex flex-col overflow-hidden rounded-xl border border-stone-200">
      {photo && (
        <a className="relative block aspect-[4/3]" href={photo} target="_blank" rel="noreferrer">
          <Image src={photo} alt={item.name} fill sizes="(min-width: 1024px) 340px, 90vw" className="object-contain" />
        </a>
      )}
      <div className="flex flex-1 flex-col gap-2 p-4">
        <p className="text-xs text-stone-600">{item.brand || "Clearance"} · {item.reference}</p>
        <h3 className="text-lg font-bold">{item.name}</h3>
        {item.price !== undefined && <p className="font-semibold text-emerald-800">${item.price}</p>}
        {item.compare && <p className="text-sm font-bold text-amber-900">Unconfirmed match · {item.compare}</p>}
        {!item.images.length && <p className="text-sm text-stone-600">No catalog photo</p>}
        <p className="text-sm leading-relaxed">{item.description}</p>
        {item.note && <p className="text-sm text-stone-600">{item.note}</p>}
        <div className="flex flex-wrap gap-3 text-sm underline">
          {item.source?.startsWith("https://") && (
            <a href={item.source} target="_blank" rel="noreferrer">Source</a>
          )}
          {item.images.map((src, i) => (
            <a key={src} href={src} target="_blank" rel="noreferrer">Photo {i + 1}</a>
          ))}
        </div>
        <label className="mt-auto pt-3 text-sm font-semibold">
          Website selection
          <select className={field + " mt-1 w-full"} value={decision}
            onChange={event => onChange(event.target.value as Decision)}>
            {decisions.map(value => <option key={value}>{value}</option>)}
          </select>
        </label>
      </div>
    </article>
  );
}

export default function CatalogReview({ items }: { items: ReviewItem[] }) {
  const [choices, setChoices] = useState<Decisions>({});
  const [warning, setWarning] = useState(false);
  const [group, setGroup] = useState("");
  const [filter, setFilter] = useState("");
  const [query, setQuery] = useState("");

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      const draft = readDraft();
      setChoices(current => ({ ...draft, ...current }));
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  function choose(key: string, value: Decision) {
    const next = { ...choices, [key]: value };
    setChoices(next);
    try {
      localStorage.setItem(storageKey, JSON.stringify(next));
      setWarning(false);
    } catch {
      setWarning(true);
    }
  }

  const categories = categoryCounts(items, choices);
  const selected = items.filter(item => choices[item.key] === "Keep").length;
  const search = query.trim().toLowerCase();
  const visible = items.filter(item => {
    if (group && !item.categories.includes(group)) return false;
    if (filter && (choices[item.key] ?? "Undecided") !== filter) return false;
    return [item.reference, item.name, item.brand].join(" ").toLowerCase().includes(search);
  });

  return (
    <div className="print:hidden">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-2xl font-bold">Choose the assortment</h2>
        <button className="min-h-11 rounded-lg bg-red-700 px-4 font-semibold text-white"
          onClick={() => downloadCsv("Premier-weekly-inventory.csv", inventoryRows(items, choices))}>
          Download weekly inventory
        </button>
      </div>
      <p className="my-3 max-w-3xl text-sm text-stone-600">
        Decisions stay in this browser. Download the full CSV to share changes, add dealer files
        and record permission. Choosing Keep does not publish an item.
      </p>
      {warning && <p role="alert">Storage unavailable. Download your CSV before leaving.</p>}
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
        {categories.map(([title, count]) => (
          <button key={title} aria-pressed={group === title}
            onClick={() => setGroup(group === title ? "" : title)}
            className="rounded-lg border border-stone-300 p-3 text-left text-sm aria-pressed:border-red-700 aria-pressed:bg-red-50">
            <strong className="block">{title}</strong>
            {count.keep} of {count.total} selected
          </button>
        ))}
      </div>
      <div className="my-5 flex flex-wrap gap-3">
        <input type="search" aria-label="Find products" placeholder="Brand, item or number"
          className={field + " min-w-0 flex-1"} value={query} onChange={e => setQuery(e.target.value)} />
        <select className={field} aria-label="Filter by decision" value={filter} onChange={e => setFilter(e.target.value)}>
          <option value="">All decisions</option>
          {decisions.map(value => <option key={value}>{value}</option>)}
        </select>
        <button onClick={() => { setGroup(""); setFilter(""); setQuery(""); }} className="min-h-11 underline">Clear filters</button>
      </div>
      <p role="status" className="mb-4 text-sm">{visible.length} shown · {selected} selected across all categories</p>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map(item => (
          <ItemReview key={item.key} item={item} decision={choices[item.key] ?? "Undecided"}
            onChange={value => choose(item.key, value)} />
        ))}
      </div>
    </div>
  );
}
