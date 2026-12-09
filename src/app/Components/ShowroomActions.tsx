"use client";

import { MapPin, Phone } from "lucide-react";
import { trackEvent } from "@/lib/analytics";
import type { ShowroomLocation } from "@/lib/locations";

export default function ShowroomActions({ showroom, dark = false, itemId }: { showroom: ShowroomLocation; dark?: boolean; itemId?: string }) {
  const linkClass = "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold";
  return (
    <div className="mt-6 grid gap-3 sm:grid-cols-2">
      <a href={showroom.phone} onClick={() => trackEvent("call_click", { location: showroom.slug, item_id: itemId })} className={`${linkClass} bg-red-700 text-white hover:bg-red-800`}>
        <Phone aria-hidden="true" className="h-4 w-4" />
        {showroom.phoneDisplay}
      </a>
      <a href={showroom.maps} target="_blank" rel="noopener noreferrer" onClick={() => trackEvent("directions_click", { location: showroom.slug, item_id: itemId })} className={`${linkClass} border ${dark ? "border-white/30 text-white hover:bg-white hover:text-black" : "border-stone-400 text-gray-900 hover:bg-stone-100"}`}>
        <MapPin aria-hidden="true" className="h-4 w-4" />
        Get directions
      </a>
    </div>
  );
}
