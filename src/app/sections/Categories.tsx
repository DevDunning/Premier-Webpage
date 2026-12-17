import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { categories } from "@/data/categories";

export default function Categories() {
  return (
    <section id="categories" className="scroll-mt-24 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="text-center text-4xl font-extrabold">Shop by room</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {categories.map(category => (
            <Link
              key={category.slug}
              href={`/categories/${category.slug}`}
              className="group overflow-hidden rounded-2xl border border-stone-200 bg-white transition-shadow hover:shadow-lg focus-visible:outline-red-700"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-stone-50">
                <Image
                  src={category.image}
                  alt=""
                  fill
                  sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 352px"
                  className={category.slug === "mattresses" ? "object-cover max-md:scale-[1.32]" : "object-cover"}
                  style={{ objectFit: category.imageFit, objectPosition: category.imagePosition }}
                />
              </div>
              <h3 className="flex items-center justify-between gap-3 px-5 py-4 text-lg font-bold leading-snug text-gray-950">
                {category.title}
                <ArrowRight aria-hidden="true" className="size-5 shrink-0 text-red-700 transition-transform group-hover:translate-x-1" />
              </h3>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
