import Image from "next/image";
import { brands } from "@/data/brands";

export default function BrandCarousel() {
  return (
    <section id="brands" aria-labelledby="brands-heading" className="scroll-mt-24 border-b border-stone-200 bg-white">
      <div className="mx-auto max-w-6xl px-6 py-14 sm:py-20">
        <h2 id="brands-heading" className="text-center text-3xl font-bold tracking-tight text-gray-950 sm:text-4xl">Brands we carry</h2>
        <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-5 sm:gap-5">
          {brands.map(brand => (
            <li key={brand.name} className="flex h-24 items-center justify-center rounded-xl border border-stone-200 p-4 sm:h-28">
              <Image src={brand.logo} alt={brand.name} width={192} height={80} unoptimized className="h-full w-full object-contain" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
