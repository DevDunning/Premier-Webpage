import PhotoTasks from "./PhotoTasks";
import { notFound } from "next/navigation";
import Image from "next/image";
import { products } from "@/data/products";
import { clearanceItems, additionalClearanceOffers } from "@/data/clearance";
import { catalogPhotos } from "@/lib/catalogPhotos";
import photos from "@/data/catalogPhotos.json";
import sources from "@/data/photoSources.json";

export const metadata = { title: "Catalog photo review | Premier", robots: { index: false, follow: false } };

type Row = { id: string; name: string; group: string; images: string[] };
const imports: Record<string,string> = photos;
const groups: Record<string,string> = { "living-room": "Living room", recliners: "Recliners & lift chairs", dining: "Dining", mattresses: "Mattresses", bedroom: "Bedroom", "coffee-tables": "Tables" };

function PhotoGroup({ title, rows }: { title: string; rows: Row[] }) {
  if (!rows.length) return null;
  return <section className="mt-10">
    <h2 className="mb-4 text-2xl font-bold">{title} · {rows.length}</h2>
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {rows.map(row => {
        const source = sources.find(item => item.id === row.id);
        const image = source?.review ? imports[row.id] : row.images[0];
        return <article key={row.id} className="rounded-2xl border border-stone-200 bg-white p-4">
          {image && <a className="relative mb-4 block aspect-[4/3]" href={image} target="_blank" rel="noreferrer">
            <Image src={image} fill sizes="(min-width: 1024px) 340px, 90vw" alt={row.name} className="object-contain" />
          </a>}
          <p className="text-xs font-medium text-stone-600">{row.group} · {row.id}</p>
          <h3 className="mt-1 font-bold">{row.name}</h3>
          {source?.review && <p className="mt-2 text-sm text-amber-900">Compare with {source.review}</p>}
          <p className="mt-2 text-sm">{source?.review ? "Withheld from catalog" : !image ? "Photo needed" : imports[row.id] ? "New photo imported" : "Existing photo"}</p>
          {source && <a className="mt-2 inline-block text-sm font-semibold text-red-700 underline" target="_blank" rel="noreferrer" href={source.page}>Check retailer listing</a>}
          {row.images.length > 1 && <div className="mt-2 flex flex-wrap gap-2">{row.images.map((src,i) => <a key={src} href={src} target="_blank" rel="noreferrer" className="text-sm underline">View {i+1}</a>)}</div>}
        </article>;
      })}
    </div>
  </section>;
}

export default function PhotoReview() {
  if (process.env.VERCEL_ENV !== "preview") notFound();
  const regular: Row[] = products.map(p => ({ id:p.id, name:p.brand + " " + p.name, group:groups[p.category] ?? p.category, images:[...catalogPhotos(p.id), ...p.images] }));
  const offers: Row[] = [
    ...clearanceItems.map(c => ({ id:c.id, name:c.name, group:"Clearance", images:[c.image,...(c.additionalImages ?? []),...(c.roomImage ? [c.roomImage] : [])] })),
    ...additionalClearanceOffers.map(c => ({ id:c.id ?? (c.photoPage ? "crushed-beige" : "Offer · $" + c.price), name:c.name, group:"Clearance", images:c.photos ?? [] })),
  ];
  const weekly: string[][] = [
    ["Action", "Department", "Store reference", "Brand", "Product", "Display size", "Showroom / warehouse", "Availability", "Clearance price only", "Photo status", "Factory model", "Fabric / finish", "Retailer photo link", "Corrections / notes"],
    ...products.map((p,i) => ["", regular[i].group, p.id, p.brand, p.name, p.specifications?.Size ?? "", "", "", "", regular[i].images.length ? "On file" : "Images coming soon", "", p.specifications?.["Showroom color"] ?? p.specifications?.Finish ?? "", "", ""]),
    ...[...clearanceItems, ...additionalClearanceOffers].map((item,i) => ["", "Clearance", item.id ?? "", "", item.name, "", item.showroom === "unionCity" ? "Union City" : item.showroom === "mckenzie" ? "McKenzie" : "", item.status, String(item.price), offers[i].images.length ? "On file" : "Images coming soon", "", "", "", item.condition ?? ""]),
  ];
  const missing = regular.filter(r => !r.images.length);
  const review = new Set(sources.filter(s => s.review).map(s => s.id));
  const tasks = [...offers.filter(r => !r.images.length), ...missing].map(r => {
    const candidate = sources.find(s => s.id === r.id);
    const need = candidate?.review ? "Check tag against " + candidate.review
      : candidate ? "Verify retailer photo or provide a direct product link"
      : r.name.includes("Floor Mirror") ? "Manufacturer label and model. Exclude TEI 8715-B."
      : r.group === "Clearance" ? "Brand, color and model numbers for both pieces"
      : r.group === "Mattresses" ? "Manufacturer and full model on mattress label"
      : r.group === "Living room" || r.group === "Recliners & lift chairs" ? "Factory model, fabric code and configuration"
      : "Manufacturer model, finish and included pieces";
    return {group:r.group, id:r.id, name:r.name, need};
  });
  return <main id="main-content" className="mx-auto max-w-6xl px-5 py-10">
    <p className="text-sm font-bold uppercase tracking-wide text-red-700">Preview only</p>
    <h1 className="mt-2 text-4xl font-bold">Catalog photo review</h1>
    <p className="mt-3 text-stone-700">Photo references in this build · {regular.length - missing.length} of {regular.length} regular items and {offers.filter(r => r.images.length).length} of {offers.length} clearance offers. Open a photo to inspect it at full size.</p>
    <PhotoTasks rows={tasks} weekly={weekly} />
    <PhotoGroup title="Clearance" rows={offers}/>
    <PhotoGroup title="Check these model numbers" rows={regular.filter(r => review.has(r.id))}/>
    <PhotoGroup title="New catalog photos" rows={regular.filter(r => catalogPhotos(r.id).length)}/>
    <PhotoGroup title="Check retailer links" rows={missing.filter(r => !review.has(r.id) && sources.some(s => s.id === r.id))}/>
  </main>;
}
