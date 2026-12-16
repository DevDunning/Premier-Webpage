import {notFound} from "next/navigation";
import Link from "next/link";
import {brands,slugify} from "@/data/showroom";
import {Catalog,Inquiry} from "@/app/Shop";
type Props={params:Promise<{slug:string}>};
export function generateStaticParams(){return brands.map(x=>({slug:slugify(x)}))}
export async function generateMetadata({params}:Props){
 const {slug}=await params;
 const name=brands.find(x=>slugify(x)===slug);
 return {title:name+" Furniture | Premier Furniture",};
}
export default async function Page({params}:Props){
 const {slug}=await params;const name=brands.find(x=>slugify(x)===slug);if(!name)notFound();
 
 return <main id="main-content" className="pf pf-wrap"><section>
 
 <Link className="pf-link" href="/#categories">← Shop by room</Link><h1>{name}</h1><Catalog brand={name}/><Inquiry subject={name+" furniture"}/></section></main>
}