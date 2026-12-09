"use client";

import { useState } from "react";
import type { AdditionalClearanceOffer } from "@/data/clearance";
import ProductPhotos from "./ProductPhotos";

const views = ["Set", "Sofa", "Loveseat"] as const;
type View = (typeof views)[number];

export default function ClearanceOfferPhotos({ offer }: { offer: AdditionalClearanceOffer }) {
  const [view, setView] = useState<View>("Set");
  const setPhotos = [...new Set([
    ...(offer.photos ?? []),
    ...(offer.pieces?.Sofa ?? []),
    ...(offer.pieces?.Loveseat ?? []),
  ])];
  const photos = view === "Set" ? setPhotos : offer.pieces?.[view] ?? [];
  return (
    <>
      {photos.length > 0 && (
        <ProductPhotos key={view} images={photos} name={view === "Set" ? offer.name : `${offer.name} — ${view}`} />
      )}
      {offer.pieces && (
        <div role="group" aria-label={`${offer.name} views`} className="mt-3 grid grid-cols-3 gap-1 rounded-lg bg-gray-100 p-1">
          {views.map(choice => (
            <button key={choice} type="button" onClick={() => setView(choice)} aria-pressed={view === choice} className={`min-h-11 rounded-md px-1 text-sm font-semibold ${view === choice ? "bg-white text-gray-950 shadow-sm" : "text-gray-700 hover:text-gray-950"}`}>
              {choice}
            </button>
          ))}
        </div>
      )}
      {photos.length === 0 && <p aria-live="polite" className="mt-2 text-sm text-gray-600">{view === "Set" ? "Showroom photos pending" : `${view} photo pending`}</p>}
    </>
  );
}
