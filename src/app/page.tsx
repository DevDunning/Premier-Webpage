import Link from "next/link";
import Image from "next/image";
import {Catalog,Inquiry,Planner,Stores} from "./Shop";
import {categories} from "@/data/categories";
import {brands,slugify,towns,items} from "@/data/showroom";
import BrandCarousel from "./sections/Brandcar";

export const revalidate=3600;
export default function Home(){
 const arrivals=items.filter(i=>i.arrival).sort((a,b)=>String(b.arrival).localeCompare(String(a.arrival)));
 return <main id="main-content" className="pf">
 <div className="pf-hero">
 <Image src="/images/Marley.jpg" alt="Coordinated living room seating" fill priority sizes="100vw"/>
 <div className="pf-wrap"><small>McKenzie & Union City · Tennessee</small>
 <h1>Make home<br/>feel like <em>home.</em></h1>
 <p>Find furniture and mattresses you can try in person, with local help from the first measurement to delivery.</p>
 <div className="pf-actions"><Link className="pf-btn" href="#categories">Shop by room ↓</Link><Link href="#store-cta" className="pf-line">Visit a showroom</Link></div></div></div>
 <div className="pf-wrap">
 <section id="categories"><small>Explore the collection</small><h2>Shop by room</h2>
 <div className="pf-grid">{categories.map(c=><Link className="pf-room" key={c.slug} href={"/categories/"+c.slug}><Image src={c.image} alt={c.imageAlt} width={600} height={420} sizes="(max-width:700px) 96vw, 33vw"/><h3>{c.title.replace(" Furniture","")} ↗</h3></Link>)}</div>
 <div className="pf-actions">{[["#sleep","Mattress finder"],["#look","Plan a room"],["#clearance","Clearance"],["#services","Delivery & financing"]].map(([url,name])=><Link key={url} className="pf-line" href={url}>{name} ↓</Link>)}</div></section>
 <section><small>In the spotlight</small><h2>{arrivals.length?"New arrivals":"Reclining favorites"}</h2>
 {arrivals.length?arrivals.slice(0,4).map(i=><Link key={i.slug} className="pf-link block" href={"/pieces/"+i.slug}>{i.name}</Link>):<Catalog featured/>}</section>
 <section id="catalog"><small>Furniture guide</small><h2>Find your piece</h2><p>Browse selected models. Ask us about current pricing, finishes and what’s on display before you drive over.</p>
 <Catalog/><div className="pf-actions">{brands.map(b=><Link className="pf-link" key={b} href={"/brands/"+slugify(b)}>{b} ↗</Link>)}</div></section>
 <section id="clearance" className="pf-sale"><small>Clearance</small><h2>Last pieces & floor finds</h2><Catalog deals/><Inquiry subject="current clearance pieces and prices"/></section>
 <Planner/>
 <section id="store-cta"><small>Meet us in West Tennessee</small><h2>Visit Premier Furniture</h2><Stores/>
 <div className="pf-actions">{towns.map(t=><Link className="pf-link" key={t} href={"/visit/"+slugify(t)}>{t}</Link>)}</div></section>
 </div><BrandCarousel/></main>
}