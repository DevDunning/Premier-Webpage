import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ShowroomActions from "@/app/Components/ShowroomActions";
import { showrooms } from "@/lib/locations";
import { showroomPath, showroomStructuredData } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return showrooms.map(({ slug }) => ({ slug }));
}

async function getShowroom(params: Props["params"]) {
  const { slug } = await params;
  const showroom = showrooms.find(item => item.slug === slug);
  if (!showroom) notFound();
  return showroom;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const showroom = await getShowroom(params);
  const city = showroom.shortName;
  const title = `Furniture and Mattress Store in ${city}, TN | Premier Furniture`;
  const description = `Visit Premier Furniture in ${city}, Tennessee. Find hours, directions and contact details for our furniture and mattress showroom.`;
  const url = showroomPath(showroom);
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, type: "website", siteName: "Premier Furniture", images: [{ url: "/images/logo.png", alt: "Premier Furniture" }] },
  };
}

export default async function ShowroomPage({ params }: Props) {
  const showroom = await getShowroom(params);
  const other = showrooms.find(item => item.slug !== showroom.slug);
  const schema = { "@context": "https://schema.org", ...showroomStructuredData(showroom) };
  return (
    <main id="main-content" className="bg-stone-100 px-6 py-12 sm:py-20">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <div className="mx-auto max-w-5xl">
        <Link href="/#contact" className="text-sm font-semibold text-red-700 underline underline-offset-4">Both showrooms</Link>
        <h1 className="mt-5 text-4xl font-bold tracking-tight text-gray-950 sm:text-5xl">{showroom.name}</h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-gray-700">
          Visit Premier Furniture in {showroom.shortName}, Tennessee, to browse furniture and mattresses in person. Call ahead with an item number to check pricing and availability.
        </p>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <section aria-labelledby="visit-heading" className="rounded-2xl border border-stone-200 bg-white p-6 sm:p-8">
            <h2 id="visit-heading" className="text-xl font-bold">Plan your visit</h2>
            <address className="mt-3 not-italic text-gray-700">{showroom.address}</address>
            <ShowroomActions showroom={showroom} />
          </section>
          <section aria-labelledby="hours-heading" className="rounded-2xl border border-stone-200 bg-white p-6 sm:p-8">
            <h2 id="hours-heading" className="text-xl font-bold">Showroom hours</h2>
            <dl className="mt-3 divide-y divide-stone-200 text-sm text-gray-700">
              {showroom.hours.map(({ days, hours }) => (
                <div className="flex flex-wrap justify-between gap-x-4 py-2" key={days}><dt>{days}</dt><dd>{hours}</dd></div>
              ))}
            </dl>
          </section>
        </div>
        <nav aria-label="Keep browsing" className="mt-6 flex flex-wrap gap-x-6 text-sm font-semibold text-red-700">
          <Link href="/#categories" className="inline-flex min-h-11 items-center underline underline-offset-4">Browse furniture and mattresses</Link>
          <Link href="/clearance" className="inline-flex min-h-11 items-center underline underline-offset-4">Shop clearance</Link>
          {other && <Link href={showroomPath(other)} className="inline-flex min-h-11 items-center underline underline-offset-4">Visit {other.name}</Link>}
        </nav>
      </div>
    </main>
  );
}
