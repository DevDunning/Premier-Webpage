import Image from "next/image";
import Link from "next/link";
import type {FurnitureCategory} from "@/data/categories";
import {Catalog,Inquiry} from "@/app/Shop";
import {items} from "@/data/showroom";
export default function Category({category:c}:{category:FurnitureCategory}){
 return <main id="main-content" className="pf pf-wrap"><section className="pf-pair">
 <div><Link href="/#categories" className="pf-link">← All rooms</Link><h1>{c.title}</h1><p>{c.introduction}</p>
 <ul>{c.highlights.map(h=><li key={h}>· {h}</li>)}</ul>
 <Link className="pf-btn" href={c.slug==="mattresses"?"/#sleep":"/#look"}>{c.slug==="mattresses"?"Find your mattress":"Plan a room"}</Link></div>
 <Image src={c.image} alt={c.imageAlt} priority width={820} height={560}/></section>
 {items.some(i=>i.room===c.slug)&&<section><h2>Explore models</h2><Catalog room={c.slug}/></section>}
 <section><h2>Ask about {c.title.toLowerCase()}</h2><Inquiry subject={c.title}/></section></main>
}