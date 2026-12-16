"use client";

import Image from "next/image";
import { Pause, Play } from "lucide-react";
import { useState } from "react";
import { brands } from "@/data/brands";

function Logos({ duplicate = false }: { duplicate?: boolean }) {
  return (
    <ul aria-hidden={duplicate} className={`flex min-w-[100vw] shrink-0 items-center justify-around gap-4 pr-4 ${duplicate ? "motion-reduce:hidden" : "motion-reduce:grid motion-reduce:min-w-0 motion-reduce:grid-cols-2 motion-reduce:px-5 sm:motion-reduce:grid-cols-5"}`}>
      {brands.map(brand => (
        <li key={brand.name} className="flex h-28 w-48 items-center justify-center rounded-xl border border-stone-200 bg-white p-5 motion-reduce:w-full sm:h-32 sm:w-56 sm:motion-reduce:w-full">
          <Image src={brand.logo} alt={duplicate ? "" : brand.name} width={192} height={80} unoptimized className="h-full w-full object-contain" />
        </li>
      ))}
    </ul>
  );
}

export default function BrandCarousel() {
  const [paused, setPaused] = useState(false);
  return (
    <section id="brands" aria-labelledby="brands-heading" className="scroll-mt-24 overflow-hidden border-b border-stone-200 bg-white py-14 sm:py-20">
      <div className="relative mx-auto mb-8 flex max-w-6xl items-center justify-center px-14">
        <h2 id="brands-heading" className="text-center text-3xl font-bold tracking-tight text-gray-950 sm:text-4xl">Brands we carry</h2>
        <button type="button" aria-label={paused ? "Play brand banner" : "Pause brand banner"} onClick={() => setPaused(value => !value)}
          className="absolute right-3 grid size-11 cursor-pointer place-items-center rounded-full border border-stone-300 hover:bg-stone-100 motion-reduce:hidden sm:right-6">
          {paused ? <Play size={16} /> : <Pause size={16} />}
        </button>
      </div>
      <div className="animate-marquee flex w-max hover:[animation-play-state:paused] motion-reduce:w-full motion-reduce:animate-none" style={{ animationPlayState: paused ? "paused" : undefined }}>
        <Logos />
        <Logos duplicate />
      </div>
    </section>
  );
}
