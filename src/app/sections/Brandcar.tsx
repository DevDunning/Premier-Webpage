import Image from "next/image";
import { brands } from "@/data/brands";

function BrandList({ duplicate = false }: { duplicate?: boolean }) {
  return (
    <ul
      aria-hidden={duplicate ? "true" : undefined}
      className="flex shrink-0 items-center gap-4 pr-4"
    >
      {brands.map((brand) => (
        <li
          key={brand.name}
          className="flex h-40 w-60 shrink-0 flex-col items-center justify-center gap-4 rounded-xl border border-gray-200 bg-white p-6 shadow-sm"
        >
          <Image
            src={brand.logo}
            alt={duplicate ? "" : brand.name}
            width={192}
            height={80}
            unoptimized
            className="h-20 w-48 object-contain"
          />
          <span className="text-center text-xs font-semibold tracking-wide text-gray-600">{brand.name}</span>
        </li>
      ))}
    </ul>
  );
}

export default function BrandCarousel() {
  return (
    <section
      id="brands"
      aria-labelledby="brands-heading"
      className="scroll-mt-24 overflow-hidden border-y bg-gradient-to-b from-white to-gray-50 py-20"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="text-center">
          <h2
            id="brands-heading"
            className="text-2xl font-semibold tracking-tight text-gray-950"
          >
            Trusted National Brands
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            Furniture and mattress partners available in-store and by special
            order
          </p>
        </div>
      </div>

      <div className="mt-12 overflow-hidden">
        <div className="animate-marquee flex w-max hover:[animation-play-state:paused]">
          <BrandList />
          <BrandList duplicate />
        </div>
      </div>
    </section>
  );
}