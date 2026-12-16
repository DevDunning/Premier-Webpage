import {notFound} from "next/navigation";
import Link from "next/link";
import {towns,slugify,stores} from "@/data/showroom";
import {Stores,Inquiry} from "@/app/Shop";
type Props={params:Promise<{slug:string}>};
export function generateStaticParams(){return towns.map(x=>({slug:slugify(x)}))}
export async function generateMetadata({params}:Props){
 const {slug}=await params;
 const name=towns.find(x=>slugify(x)===slug);
 return {title:name+" TN | Furniture & mattress shopping | Premier Furniture",robots:{index:!!name&&towns.indexOf(name)<2,follow:true},};
}
export default async function Page({params}:Props){
 const {slug}=await params;const name=towns.find(x=>slugify(x)===slug);if(!name)notFound();
 const index=towns.indexOf(name),store=stores[index];
 return <main id="main-content" className="pf pf-wrap"><section>
 {store&&<script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({"@context":"https://schema.org","@type":"FurnitureStore",name:"Premier Furniture "+name,address:store.address,telephone:store.phoneDisplay,hasMap:store.maps,url:"https://www.premier.furniture/visit/"+slug})}}/>}
 <Link className="pf-link" href="/#categories">← Shop by room</Link><h1>{index<2?name+" showroom":"Visiting from "+name}</h1><p>{index<2?"Check opening hours and get directions to our "+name+" showroom.":"Shopping from "+name+"? Compare our two Tennessee showrooms and ask about delivery to your street before making the trip."}</p>
 <Stores only={index<2?index:-1}/><h3>Plan your visit</h3><Inquiry subject={"showroom options and delivery to "+name+", TN"} initial={index===1?1:0}/></section></main>
}