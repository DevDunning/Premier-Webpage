import Inquiry from "@/app/Components/Inquiry";
import ClearanceOfferPhotos from "../Components/ClearanceOfferPhotos";
import ProductPhotos from "../Components/ProductPhotos";
import Link from "next/link";
import { ArrowRight, Tag } from "lucide-react";
import { additionalClearanceOffers, clearanceItems } from "@/data/clearance";
import { locations } from "@/lib/locations";

const currency = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0, minimumFractionDigits: 0 });

export default function Clearance({ fullPage = false }: { fullPage?: boolean }) {
  const photographed = additionalClearanceOffers.filter(offer => offer.photos?.length);
  const other = additionalClearanceOffers.filter(offer => !offer.photos?.length);
  const Heading = fullPage ? "h1" : "h2";
  return (
    <section id="clearance" aria-labelledby="clearance-heading" className="scroll-mt-24 border-y border-gray-200 bg-gray-50 py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-emerald-800"><Tag aria-hidden="true" className="h-4 w-4" /> Showroom Clearance</span>
            <Heading id="clearance-heading" className="mt-3 text-3xl font-bold text-gray-950 md:text-4xl">Green-tag furniture clearance</Heading>
            <p className="mt-4 leading-relaxed text-gray-600">Prices apply to the tagged showroom pieces. Call for location, condition and availability.</p>
          </div>
          <Link href="#contact" className="inline-flex min-h-11 shrink-0 items-center gap-2 font-semibold text-red-600 hover:text-red-700">Contact a showroom <ArrowRight aria-hidden="true" className="h-4 w-4" /></Link>
        </div>
        {clearanceItems.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-gray-200 border-t-4 border-t-red-600 bg-white p-8 shadow-sm sm:p-10">
            <h3 className="text-xl font-bold text-gray-950">Clearance listings are on the way</h3>
            <p className="mt-3 max-w-2xl leading-relaxed text-gray-600">We&apos;re preparing photos, product details, and prices for this section. In the meantime, call or visit either showroom to ask about current clearance availability.</p>
          </div>
        ) : (
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {clearanceItems.map((item) => {
              const showroom = item.showroom ? locations[item.showroom] : undefined;
              return (
                <article key={item.id} className="flex h-full flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
                  <ProductPhotos images={[item.image, ...(item.additionalImages ?? []), ...(item.roomImage ? [item.roomImage] : [])]} name={item.name} labels={[item.imageAlt]} />
                  <div className="flex flex-1 flex-col p-6">
                    <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">{showroom?.name ?? "Confirm location & condition"}</p>
                    <h3 className="mt-2 text-xl font-bold text-gray-950">{item.name}</h3>
                    <p className="mt-2 text-xs text-gray-500">Item # {item.id}</p>
                    <p className="mt-3 text-sm leading-relaxed text-gray-600">{item.description}</p>

                    {item.condition && <p className="mt-3 text-sm">Condition · {item.condition}</p>}
                    <p className="mt-auto pt-5 text-3xl font-extrabold tabular-nums text-emerald-800">{currency.format(item.price)}{item.status === "sold" && " · Sold"}</p>
                    {item.status === "available" && (
                      <div className="mt-5"><Inquiry name={item.name} code={item.id} clearance location={showroom?.slug} /></div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
        {photographed.length > 0 && <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {photographed.map(offer => <article key={offer.name} className="flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
            <ClearanceOfferPhotos offer={offer} />
            <div className="flex flex-1 flex-col p-6">
              <h3 className="text-xl font-bold">{offer.name}</h3>
              <p className="mb-4 mt-2 text-sm text-gray-600">{offer.description}</p>
              <p className="mt-auto pb-4 text-3xl font-bold text-emerald-800">{currency.format(offer.price)}</p>
              {offer.status === "sold" ? <strong>Sold</strong> : <Inquiry name={offer.name} clearance code={offer.id} location={offer.showroom ? locations[offer.showroom].slug : undefined} />}
            </div>
          </article>)}
        </div>}
        {other.length > 0 && <details open={fullPage} className="mt-8 rounded-2xl border border-gray-200 bg-white p-6 sm:p-8">
          <summary className="cursor-pointer font-semibold text-emerald-800">More green-tag offers ({other.length})</summary>
          <ul className="mt-4 grid gap-4 sm:grid-cols-2">
            {other.map(offer => (
              <li key={offer.name} className="flex flex-col rounded-xl border border-gray-200 p-4 sm:p-5">
                <h3 className="font-semibold text-gray-950">{offer.name}</h3>
                {offer.id && <p className="mt-1 text-sm text-gray-600">Item # {offer.id}</p>}

                <p className="mt-2 text-sm leading-relaxed text-gray-700">{offer.description}</p>
                <p className="mt-3 font-bold tabular-nums text-emerald-800">{currency.format(offer.price)}</p>
                <p className="mt-2 text-sm text-gray-600">{offer.showroom ? locations[offer.showroom].name : "Confirm location & condition"}{offer.condition && " · " + offer.condition}</p>
                <div className="mt-auto pt-4">{offer.status === "sold" ? <strong>Sold</strong> : <Inquiry name={offer.name} clearance code={offer.id} location={offer.showroom ? locations[offer.showroom].slug : undefined} />}</div>
              </li>
            ))}
          </ul>
        </details>}
        {!fullPage && <Link href="/clearance" className="mt-5 inline-flex min-h-11 items-center gap-2 font-semibold text-emerald-800">Browse all furniture clearance <ArrowRight aria-hidden="true" className="h-4 w-4" /></Link>}
      </div>
    </section>
  );
}
