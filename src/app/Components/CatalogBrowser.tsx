"use client";

import ImagesComingSoon from "@/app/Components/ImagesComingSoon";
import Inquiry from "@/app/Components/Inquiry";
import SeatingSetCard from "./SeatingSetCard";
import { seatingSets } from "@/data/seatingSets";
import { productPagePath } from "@/lib/product-pages";
import ProductPhotos from "./ProductPhotos";
import Link from "next/link";
import type { CatalogItem } from "@/data/products";
import { useState } from "react";

const controlStyle = "mt-1 block min-h-11 w-full rounded-lg border border-stone-400 bg-white px-3 text-gray-950 focus-visible:outline-red-700";
const sizes = ["Twin", "Twin XL", "Full", "Queen", "King", "California King"];

function widthInches(item: CatalogItem) {
  const specs = item.specifications;
  const raw = specs?.Width ?? specs?.Dimensions ?? specs?.["Table dimensions"] ?? "";
  const match = raw.match(/^(\d+(?:\.\d+)?)([¼½¾]?)(?:″\s*W| inches?$)/i);
  if (!match) return undefined;
  const fraction = ({ "¼": 0.25, "½": 0.5, "¾": 0.75 } as Record<string, number>)[match[2]] ?? 0;
  return Number(match[1]) + fraction;
}

function ProductCard({ product }: { product: CatalogItem }) {
  const productPath = productPagePath(product.id);
  const referenceLabel = product.collectionReference ? "Collection #" : product.storeReference ? "Store reference" : "Item #";
  return (
    <article className="flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
      {product.images.length > 0 && (
        <ProductPhotos images={product.images} labels={product.imageLabels} name={`${product.brand} ${product.name}`} />
      )}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="text-xs font-semibold uppercase tracking-wide text-red-700">{product.brand}</p>
        <h3 className="mt-2 text-xl font-bold text-gray-950">
          {productPath ? <Link href={productPath} className="underline decoration-gray-400 underline-offset-4 hover:text-red-700">{product.name}</Link> : product.name}
        </h3>
        <p className="mt-2 text-sm text-gray-600">{referenceLabel} {product.id}</p>
        <p className="mt-3 text-sm leading-relaxed text-gray-700">{product.description}</p>
        {product.photoNote && <p className="mt-2 text-sm leading-relaxed text-gray-600">{product.photoNote}</p>}
        {product.specifications && (
          <dl className="mt-4 grid grid-cols-2 gap-x-3 gap-y-2 border-t border-gray-200 pt-3 text-sm">
            {Object.entries(product.specifications).map(([label, value]) => (
              <div key={label}>
                <dt className="font-semibold text-gray-800">{label === "Size" && product.category === "mattresses" ? "On display" : label}</dt>
                <dd className="text-gray-600">{value}</dd>
              </div>
            ))}
          </dl>
        )}
        <div className="mt-auto pt-5">
          <Inquiry name={product.brand + " " + (product.category === "mattresses" ? product.name.split(" · ")[0].replace(/ Queen$/, "") : product.name)} code={product.id} mattress={product.category === "mattresses"} />
        </div>
      </div>
    </article>
  );
}

export default function CatalogBrowser({ items }: { items: CatalogItem[] }) {
  const [query, setQuery] = useState("");
  const [brand, setBrand] = useState("");
  const [itemType, setItemType] = useState("");
  const [size, setSize] = useState("");
  const [width, setWidth] = useState("");
  const [sort, setSort] = useState("featured");
  const [photosOnly, setPhotosOnly] = useState(false);
  const mattresses = items.some(item => item.category === "mattresses");
  const brands = [...new Set(items.map(item => item.brand))].sort((a, b) => a.localeCompare(b));
  const types = [...new Set(items.flatMap(item => {
    const type = item.specifications?.["Item type"];
    return type ? [type] : [];
  }))].sort((first, second) => first.localeCompare(second));
  const availableSizes = sizes.filter(value => items.some(item => item.specifications?.Size === value));
  const hasWidths = items.some(item => widthInches(item) !== undefined);
  const filtering = Boolean(query.trim() || brand || itemType || size || width || photosOnly);
  function reset() {
    setQuery("");
    setBrand("");
    setItemType("");
    setSize("");
    setWidth("");
    setSort("featured");
    setPhotosOnly(false);
  }
  const terms = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  const matches = (product: CatalogItem) => {
    if (brand && product.brand !== brand) return false;
    if (itemType && product.specifications?.["Item type"] !== itemType) return false;
    if (size && product.specifications?.Size !== size) return false;
    if (width && (widthInches(product) ?? Infinity) > Number(width)) return false;
    if (photosOnly && !product.images.length) return false;
    const text = [product.name, product.brand, product.id, product.description, ...Object.values(product.specifications ?? {})].join(" ").toLowerCase();
    const itemNumber = product.id.replace(/[^a-z0-9]/gi, "").toLowerCase();
    return terms.every(term => text.includes(term) || (/^[a-z0-9#-]*\d[a-z0-9-]*$/i.test(term) && itemNumber.includes(term.replace(/[^a-z0-9]/gi, ""))));
  };
  const selection = items.filter(matches);
  const pairs = seatingSets.flatMap(set => {
    const sofa = items.find(product => product.id === set.sofaId);
    const loveseat = items.find(product => product.id === set.loveseatId);
    return sofa && loveseat && matches(sofa) && matches(loveseat) ? [{ ...set, sofa, loveseat }] : [];
  });
  const pairedIds = new Set(pairs.flatMap(pair => [pair.sofaId, pair.loveseatId]));
  const cards = [
    ...pairs.map(pair => ({ name: pair.name + " Sofa & Loveseat", product: pair.sofa, pair })),
    ...selection.filter(item => !pairedIds.has(item.id))
      .map(product => ({ name: product.name, product, pair: undefined })),
  ];
  const hasPhotos = ({ pair, product }: (typeof cards)[number]) =>
    Boolean(product.images.length || pair?.cover || pair?.loveseat.images.length);
  const additional = cards.filter(card => !hasPhotos(card));
  const entries = cards.filter(hasPhotos);
  if (sort !== "featured") {
    additional.sort((a, b) => (sort === "az" ? 1 : -1) * a.name.localeCompare(b.name, "en", { numeric: true }));
    entries.sort((a, b) => (sort === "az" ? 1 : -1) * a.name.localeCompare(b.name, "en", { numeric: true }));
  }
  return (
    <section id="product-gallery" aria-labelledby="gallery-heading" className="scroll-mt-24 bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-6">
        <h2 id="gallery-heading" className="text-3xl font-bold text-gray-950">Browse Products</h2>
        <p className="mt-3 max-w-3xl leading-relaxed text-gray-600">{mattresses ? <><strong>Order any mattress size.</strong> Sizes shown are the ones on display in our stores. Choose a model and ask about the size you need.</> : "Room photos may show coordinating pieces sold separately."}</p>
        <div className="mt-6 max-w-xl">
          <label htmlFor="catalog-search" className="block text-sm font-semibold text-gray-800">Find a product in this category</label>
          <input type="search" id="catalog-search" value={query} onChange={event => setQuery(event.target.value)} placeholder={mattresses ? "Search by model, brand or comfort" : "Name, brand, finish or item number"} className="mt-2 min-h-12 w-full rounded-lg border border-stone-400 bg-white px-4 py-3 text-gray-950 focus:outline-red-700" />
        </div>
        <div className="mt-4 flex flex-wrap items-end gap-4">
          <label className="text-sm font-semibold"><span id="label-brand">Brand</span>
            <select aria-labelledby="label-brand" value={brand} onChange={e => setBrand(e.target.value)} className={controlStyle}>
              <option value="">All brands</option>{brands.map(value => <option key={value}>{value}</option>)}
            </select>
          </label>
          {types.length > 1 && (
            <label className="text-sm font-semibold">Item type
              <select value={itemType} onChange={event => setItemType(event.target.value)} className={controlStyle}>
                <option value="">All item types</option>
                {types.map(type => <option key={type}>{type}</option>)}
              </select>
            </label>
          )}
          {availableSizes.length > 0 && <label className="text-sm font-semibold"><span id="label-size">{mattresses ? "Size on display" : "Bed size"}</span>
            <select aria-labelledby="label-size" value={size} onChange={e => setSize(e.target.value)} className={controlStyle}>
              <option value="">{mattresses ? "All display sizes" : "All sizes"}</option>{availableSizes.map(value => <option key={value}>{value}</option>)}
            </select>
          </label>}
          {hasWidths && <label className="text-sm font-semibold"><span id="label-width">Maximum width</span>
            <select aria-labelledby="label-width" value={width} onChange={e => setWidth(e.target.value)} className={controlStyle}>
              <option value="">Any width</option>{[24, 36, 48, 60, 72, 84, 96, 108, 120].map(n => <option key={n} value={n}>{n} inches or less</option>)}
            </select>
          </label>}
          <label className="text-sm font-semibold"><span id="label-sort">Sort by</span>
            <select aria-labelledby="label-sort" value={sort} onChange={e => setSort(e.target.value)} className={controlStyle}>
              <option value="featured">Featured</option><option value="az">Name A–Z</option><option value="za">Name Z–A</option>
            </select>
          </label>
          <label className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold"><input type="checkbox" checked={photosOnly} onChange={e => setPhotosOnly(e.target.checked)} />With photos</label>
          {(filtering || sort !== "featured") && <button type="button" onClick={reset} className="min-h-11 text-sm font-semibold text-red-700 underline">Reset filters</button>}
        </div>
        <p role="status" className="mt-3 text-sm text-gray-700">{selection.length ? selection.length + (selection.length === 1 ? " item" : " items") : mattresses ? "No display matches. Clear the filters to choose a model and request your size." : "No matches. Remove a filter or try a shorter search."}{(width || size) && " Only items with a recorded measurement or size are included."}</p>
        {entries.length > 0 && (
          <div className="mt-8 grid items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {entries.map(({ product, pair }) => pair
              ? <SeatingSetCard key={pair.sofaId} {...pair} />
              : <ProductCard key={product.id} product={product} />
            )}
          </div>
        )}
        {additional.length > 0 && (
          <details key={filtering ? "search" : "browse"} open className="mt-8 rounded-2xl border border-gray-200 bg-white p-4 sm:p-6">
            <summary className="min-h-11 cursor-pointer rounded-md py-2 text-lg font-bold text-gray-950">More showroom options ({additional.length})</summary>
            <ul className="mt-3 divide-y divide-stone-200">
              {additional.map(({ product, pair }) => {
                const code = pair ? pair.sofa.id + " / " + pair.loveseat.id : product.id;
                const name = pair ? pair.name + " Sofa & Loveseat" : product.name;
                return <li key={product.id} className="flex flex-wrap items-center justify-between gap-3 py-4">
                  <div className="max-w-lg"><p className="text-xs font-semibold text-stone-600">{product.brand} · {code}</p>
                    <h3 className="my-1.5 font-bold">{name}</h3>
                    <ImagesComingSoon />
                    <p className="mt-1 text-sm text-stone-700">{pair ? "Ask about the set or either piece." : product.description}</p>
                    {!pair && product.specifications && <p className="mt-1 text-sm text-stone-600">{Object.values(product.specifications).join(" · ")}</p>}
                  </div>
                  <div className="w-full sm:w-52"><Inquiry name={product.brand + " " + name.split(" · ")[0]} code={code} mattress={mattresses} /></div>
                </li>;
              })}
            </ul>
          </details>
        )}
      </div>
    </section>
  );
}
