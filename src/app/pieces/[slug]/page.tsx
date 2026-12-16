import {notFound} from "next/navigation";
import Link from "next/link";
import {items,slugify} from "@/data/showroom";
import {Catalog,Inquiry,Share} from "@/app/Shop";
type Props={params:Promise<{slug:string}>};
export const revalidate=3600;
export function generateStaticParams(){return items.map(({slug})=>({slug}))}
export async function generateMetadata({params}:Props){
 const {slug}=await params;const i=items.find(x=>x.slug===slug);
 return i?{title:i.brand+" "+i.name+" | Premier Furniture",description:i.detail+" Ask about pricing and availability in McKenzie or Union City, TN."}:{};
}
export default async function Piece({params}:Props){
 const {slug}=await params;const i=items.find(x=>x.slug===slug);if(!i)notFound();
 const related=items.filter(x=>x.slug!==slug&&x.name.split(" ")[0]===i.name.split(" ")[0]);
 return <main id="main-content" className="pf pf-wrap">
 <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({"@context":"https://schema.org","@type":"Product",name:i.name,brand:{"@type":"Brand",name:i.brand},sku:i.sku,description:i.detail,image:i.image}).replace(/</g,"\\u003c")}}/>
 <section className="pf-pair"><div><Link href={"/categories/"+i.room} className="pf-link">← Collection</Link><Catalog single={slug}/><Share sku={i.sku}/></div>
 <div><Link className="pf-link" href={"/brands/"+slugify(i.brand)}>{i.brand}</Link> · {i.sku}<h1>{i.name}</h1><p>{i.detail}</p>
 <ul>{i.features.map(x=><li key={x}>✓ {x}</li>)}</ul>
 <h3>Check price & availability</h3><Inquiry subject={i.brand+" "+i.name+" ("+i.sku+")"}/></div></section>
 {related.length>0&&<section><h2>Complete the look</h2>{related.map(x=><Link className="pf-link block" href={"/pieces/"+x.slug} key={x.slug}>{x.name} ↗</Link>)}</section>}
 </main>
}