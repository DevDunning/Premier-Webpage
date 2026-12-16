import Inquiry from "@/app/Components/Inquiry";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProductPhotos from "@/app/Components/ProductPhotos";
import ShowroomActions from "@/app/Components/ShowroomActions";
import { getCategory } from "@/data/categories";
import { products } from "@/data/products";
import { seatingSets } from "@/data/seatingSets";
import { showrooms } from "@/lib/locations";
import { priorityProductIds, productPagePath } from "@/lib/product-pages";
import { showroomPath, siteUrl } from "@/lib/seo";

type Props = { params: Promise<{ sku: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return priorityProductIds.map(id => ({ sku: id.toLowerCase() }));
}

async function getProduct(params: Props["params"]) {
  const { sku } = await params;
  const product = products.find(item => item.id.toLowerCase() === sku && productPagePath(item.id));
  if (!product) notFound();
  return product;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = await getProduct(params);
  const title = `${product.name} | Premier Furniture`;
  const description = `Explore the ${product.name} (${product.id}). Call Premier Furniture in McKenzie or Union City, TN for pricing and availability.`;
  const url = productPagePath(product.id);
  return {
    title, description, alternates: { canonical: url },
    openGraph: { title, description, url, type: "website", siteName: "Premier Furniture", images: product.images.slice(0, 1) },
  };
}

export default async function ProductPage({ params }: Props) {
  const product = await getProduct(params);
  const category = getCategory(product.category);
  const pair = seatingSets.find(item => item.sofaId === product.id || item.loveseatId === product.id);
  const companionId = pair && (pair.sofaId === product.id ? pair.loveseatId : pair.sofaId);
  const companionPath = companionId && productPagePath(companionId);
  const schema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    sku: product.id,
    url: siteUrl + productPagePath(product.id),
    image: product.images.map(path => siteUrl + path),
    brand: { "@type": "Brand", name: product.brand },
  };
  return (
    <main id="main-content" className="mx-auto max-w-6xl px-6 py-10 sm:py-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <Link href={`/categories/${category.slug}#product-gallery`} className="text-sm font-semibold text-red-700 underline underline-offset-4">Back to {category.title}</Link>
      <div className="mt-6 grid items-start gap-8 lg:grid-cols-2">
        {product.images.length > 0 && (
          <div className="overflow-hidden rounded-2xl border border-gray-200 pb-3">
            <ProductPhotos images={product.images} name={product.name} labels={product.imageLabels} sizes="(max-width: 1023px) 100vw, 50vw" />
          </div>
        )}
        <section aria-labelledby="product-title">
          <p className="text-sm font-semibold text-red-700">{product.brand}</p>
          <h1 id="product-title" className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">{product.name}</h1>
          <p className="mt-3 text-sm text-gray-600">Item # {product.id}</p>
          <p className="mt-4 leading-relaxed text-gray-700">{product.description}</p>
          {product.photoNote && <p className="mt-2 text-sm text-gray-600">{product.photoNote}</p>}
          {product.specifications && (
            <dl className="mt-5 divide-y divide-gray-200 border-y border-gray-200 text-sm">
              {Object.entries(product.specifications).map(([label, value]) => (
                <div key={label} className="grid grid-cols-[1fr_2fr] gap-4 py-3"><dt className="font-semibold">{label}</dt><dd className="text-gray-700">{value}</dd></div>
              ))}
            </dl>
          )}
          {companionPath && (
            <Link href={companionPath} className="mt-4 inline-flex min-h-11 items-center font-semibold text-red-700 underline underline-offset-4">
              View the matching {pair?.sofaId === product.id ? "loveseat" : "sofa"}
            </Link>
          )}
        </section>
      </div>

      <section aria-labelledby="product-contact" className="mt-10 rounded-2xl bg-stone-100 p-5 sm:p-8">
        <h2 id="product-contact" className="text-2xl font-bold">Ask a showroom about item {product.id}</h2>
        <div className="mt-4 max-w-sm"><Inquiry name={product.brand + " " + product.name} code={product.id} /></div>
        <div className="mt-5 grid gap-5 md:grid-cols-2">
          {showrooms.map(showroom => (
            <article key={showroom.slug} className="rounded-xl border border-gray-200 bg-white p-5">
              <h3 className="font-bold"><Link href={showroomPath(showroom)} className="underline underline-offset-4">{showroom.name}</Link></h3>
              <ShowroomActions showroom={showroom} itemId={product.id} />
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
