"use client";
import Link from "next/link";
import Image from "next/image";
import { Heart, Menu, Search, X } from "lucide-react";
import {useState} from "react";
import {categories} from "@/data/categories";

export default function Navbar(){
 const [open,set]=useState(false);
 return <>
 <div className="pf-strip"><Link href="/#services">Local delivery & setup</Link> <Link href="/#financing">· Financing upon approval</Link> · <Link href="/#store-cta">Two TN showrooms</Link></div>
 <header className="pf-bar" onKeyDown={e=>{if(e.key==="Escape")set(false)}}>
 <div className="pf-wrap" onClick={()=>set(false)}>
 <Link className="pf-logo" href="/"><Image src="/images/logo.png" alt="" width={40} height={40}/>Premier Furniture</Link>
 <nav className={open?"expanded":""} aria-label="Shop" id="pf-nav">
 {categories.map(c=><Link key={c.slug} href={"/categories/"+c.slug}>{c.title.replace(" Furniture","").replace("Coffee & End Tables","Accents")}</Link>)}
 <Link className="pf-red" href="/#clearance">Clearance</Link><Link href="/#store-cta">Visit</Link>
 </nav>
 <Link href="/#catalog" aria-label="Search catalog"><Search size={21}/></Link>
 <Link href="/saved" aria-label="Saved favorites"><Heart size={21}/></Link>
 <button className="pf-burger" aria-label="Menu" aria-expanded={open} aria-controls="pf-nav" onClick={e=>{e.stopPropagation();set(!open)}}>{open?<X/>:<Menu/>}</button>
 </div></header>
 <div className="pf-dock"><Link href="/#store-cta">Call or visit</Link><Link href="/#contact">Message us</Link></div></>
}