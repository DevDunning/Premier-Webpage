import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Clock3 } from "lucide-react";
import type { FurnitureCategory } from "@/data/categories";
import { locations } from "@/lib/locations";
import ShowroomActions from "./ShowroomActions";
import { showroomPath, siteUrl } from "@/lib/seo";
import ProductGallery from "./ProductGallery";

type CategoryComingSoonProps = {
  category: FurnitureCategory;
};

const showrooms = [locations.mckenzie, locations.unionCity];

export default function CategoryComingSoon({
  category,
}: CategoryComingSoonProps) {
  const relatedCategory = category.slug === "living-room"
    ? { href: "/categories/sectionals", title: "Shop sectionals" }
    : category.slug === "recliners"
      ? { href: "/categories/lift-chairs", title: "Shop lift chairs" }
      : undefined;

  return (
    <main id="main-content" className="bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Premier Furniture", item: siteUrl },
          { "@type": "ListItem", position: 2, name: category.title, item: siteUrl + "/categories/" + category.slug },
        ],
      }).replace(/</g, "\\u003c") }} />
      <section className="relative overflow-hidden bg-gray-950 px-0 py-0">
        <div className="mx-auto grid max-w-7xl lg:min-h-[440px] lg:grid-cols-2">
          <div className="relative z-10 flex items-center px-6 py-10 sm:px-10 lg:px-14 lg:py-16">
            <div className="max-w-xl">
              <Link
                href="/#categories"
                className="inline-flex items-center gap-2 text-sm font-semibold text-gray-300 transition hover:text-white"
              >
                <ArrowLeft aria-hidden="true" className="h-4 w-4" />
                All furniture categories
              </Link>

              <h1 className="mt-7 text-4xl font-black tracking-tight text-white sm:text-5xl lg:text-6xl">
                {category.title}
              </h1>

              <p className="mt-6 text-lg leading-relaxed text-gray-300">
                {category.summary}
              </p>

              <a href="#product-gallery" className="mt-6 inline-flex min-h-11 items-center rounded-lg bg-red-700 px-4 py-2 font-semibold text-white hover:bg-red-800">
                Browse Products
              </a>
              {relatedCategory && (
                <Link href={relatedCategory.href} className="mt-4 block w-fit text-sm font-semibold text-white underline underline-offset-4">
                  {relatedCategory.title}
                </Link>
              )}
            </div>
          </div>

          <div className="relative aspect-[4/3] overflow-hidden w-full self-center bg-stone-50">
            <Image
              src={category.image}
              alt={category.imageAlt}
              fill
              priority
              sizes="(max-width: 1023px) 100vw, 50vw"
              className={category.slug === "mattresses" ? "object-cover max-md:scale-[1.32]" : "object-cover"}
              style={{ objectFit: category.imageFit, objectPosition: category.imagePosition }}
            />
          </div>
        </div>
      </section>

      <ProductGallery category={category.slug} />

      <section className="bg-gray-50 py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
            <article className="rounded-3xl border border-gray-200 bg-white p-8 shadow-sm sm:p-10">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-red-50 text-red-600">
                <Clock3 aria-hidden="true" className="h-6 w-6" />
              </span>

              <h2 className="mt-6 text-3xl font-bold tracking-tight text-gray-950">
                Find the right fit for your home
              </h2>

              <p className="mt-4 leading-relaxed text-gray-600">
                {category.introduction}
              </p>

              <p className="mt-4 leading-relaxed text-gray-600">
                Current showroom inventory can change. Call or visit for the
                latest selection, finish options, measurements, and pricing.
              </p>

              <div className="mt-8 border-t border-gray-100 pt-8">
                <h3 className="text-sm font-bold uppercase tracking-wider text-gray-950">
                  Explore your options
                </h3>

                <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                  {category.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-3 text-sm text-gray-700"
                    >
                      <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-red-600" />
                      {highlight}
                    </li>
                  ))}
                </ul>
              </div>
            </article>

            <aside id="category-showrooms" className="scroll-mt-24 rounded-3xl bg-gray-950 p-8 text-white shadow-xl sm:p-10">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-red-400">
                Shop in person now
              </p>

              <h2 className="mt-4 text-3xl font-bold tracking-tight">
                Visit a Premier showroom
              </h2>

              <p className="mt-4 leading-relaxed text-gray-300">
                Our local team can help with availability, measurements,
                coordinating pieces, special orders, delivery, and financing
                options subject to approval.
              </p>

              <div className="mt-8 space-y-6">
                {showrooms.map((showroom) => (
                  <div
                    key={showroom.shortName}
                    className="border-t border-white/10 pt-6 first:border-t-0 first:pt-0"
                  >
                    <h3 className="font-bold"><Link href={showroomPath(showroom)} className="underline underline-offset-4">{showroom.name}</Link></h3>

                    <p className="mt-2 text-sm text-gray-400">
                      {showroom.address}
                    </p>

                    <ShowroomActions showroom={showroom} dark />
                  </div>
                ))}
              </div>
            </aside>
          </div>
        </div>
      </section>
    </main>
  );
}
