"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { CatalogItem } from "@/data/products";
import { productPagePath } from "@/lib/product-pages";
import ProductPhotos from "./ProductPhotos";

type Props = { name: string; cover?: string; sofa: CatalogItem; loveseat: CatalogItem };
type View = "Set" | "Sofa" | "Loveseat";

function PieceName({ item }: { item: CatalogItem }) {
  const path = productPagePath(item.id);
  return path ? <Link href={path} className="underline underline-offset-4 hover:text-red-700">{item.name}</Link> : item.name;
}

export default function SeatingSetCard({ name, cover, sofa, loveseat }: Props) {
  const [view, setView] = useState<View>("Set");
  const piece = view === "Loveseat" ? loveseat : sofa;
  const setHasPhoto = Boolean(cover || sofa.images.length || loveseat.images.length);
  const title = name + " Sofa & Loveseat";
  const choices: View[] = ["Set", "Sofa", "Loveseat"];
  return (
    <article className="flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
      {view === "Set" && setHasPhoto && (
        <div className="relative aspect-[4/3] w-full bg-stone-50">
          {cover ? <Image src={cover} alt={`${sofa.brand} ${name} sofa and loveseat together`} fill sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw" className="object-contain" /> : (
            <span className="grid h-full grid-cols-2 items-center gap-1 bg-white p-2">
              {[sofa, loveseat].map(item => (
                <span key={item.id} className="relative block h-full">
                  {item.images[0] ? <Image src={item.images[0]} alt={item.name} fill sizes="(min-width: 1024px) 16vw, 40vw" className="object-contain" /> : (
                    <span className="flex h-full items-center justify-center p-2 text-center text-xs text-gray-600">Photo pending</span>
                  )}
                </span>
              ))}
            </span>
          )}
        </div>
      )}
      {view !== "Set" && piece.images.length > 0 && (
        <ProductPhotos key={piece.id} name={piece.name} images={piece.images} labels={piece.imageLabels} />
      )}
      <div role="group" aria-label={name + " collection views"} className="mx-5 mt-3 grid grid-cols-3 gap-1 rounded-lg bg-gray-100 p-1">
        {choices.map(choice => (
          <button key={choice} type="button" aria-pressed={choice === view} onClick={() => setView(choice)} className={`min-h-10 rounded-md text-sm font-semibold focus-visible:outline-red-600 ${choice === view ? "bg-white text-gray-950 shadow-sm" : "text-gray-600 hover:text-gray-950"}`}>{choice}</button>
        ))}
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="text-xs font-semibold uppercase tracking-wide text-red-600">{sofa.brand}</p>
        <h3 className="mt-2 text-xl font-bold text-gray-950">{title}</h3>
        <p className="mt-2 text-xs text-gray-600">Sofa #{sofa.id} · Loveseat #{loveseat.id}</p>
        <div aria-live="polite" className="mt-3 text-sm leading-relaxed text-gray-600">
          {view === "Set" ? (
            <div className="space-y-3">
              {[sofa, loveseat].map(item => <div key={item.id}><p className="font-semibold text-gray-900"><PieceName item={item} /></p><p>{item.description}</p></div>)}
            </div>
          ) : (
            <>
              <p className="font-semibold text-gray-900"><PieceName item={piece} /></p>
              <p>{piece.description}</p>{!piece.images.length && <p className="mt-2">Photo pending</p>}{piece.photoNote && <p className="mt-2">{piece.photoNote}</p>}
              {piece.specifications && <dl className="mt-3">{Object.entries(piece.specifications).map(([label, value]) => <div key={label} className="mt-1"><dt className="inline font-semibold">{label} </dt><dd className="inline">{value}</dd></div>)}</dl>}
            </>
          )}
        </div>
        <div className="mt-auto pt-5"><Link href="#category-showrooms" className="inline-flex min-h-11 w-full items-center justify-center rounded-xl bg-red-600 px-4 py-3 text-sm font-semibold text-white hover:bg-red-700">Contact a Showroom</Link></div>
      </div>
    </article>
  );
}
