"use client";
import Image from "next/image";
import Link from "next/link";
import {useEffect,useState} from "react";
import {Heart,ArrowUpRight} from "lucide-react";
import {trackEvent} from "@/lib/analytics";
import {locations} from "@/lib/locations";
import {categories} from "@/data/categories";
import {items,stores,activeDeal,brands,type Item} from "@/data/showroom";

export function Inquiry({subject="furniture",initial=0}:{subject?:string;initial?:number}){
 const [index,set]=useState(initial);
 const [intent,choose]=useState("price and availability");
 const [copied,mark]=useState("");
 const s=stores[index];
 const message="Hi Premier! Could you help with "+intent+" for "+subject+" at your "+s.shortName+" showroom?";
 return <div className="pf-inquiry">
 <label>Preferred showroom<select value={index} onChange={e=>set(Number(e.target.value))}>{stores.map((a,i)=><option key={a.name} value={i}>{a.shortName}</option>)}</select></label>
 <label>Ask about<select value={intent} onChange={e=>choose(e.target.value)}>{["price and availability","a showroom visit","financing","a hold request","a restock alert","delivery and setup"].map(a=><option key={a}>{a}</option>)}</select></label>
 <textarea aria-label="Message to copy" readOnly onFocus={e=>e.target.select()} value={message}/>
 <div className="pf-actions"><a className="pf-btn" href={s.phone} onClick={()=>trackEvent("call_store",{store:s.shortName})}>Call {s.phoneDisplay}</a>
 <button className="pf-line" onClick={async()=>{try{await navigator.clipboard.writeText(message);mark(message)}catch{mark("manual")}}}>Copy message</button>
 <a className="pf-link" target="_blank" rel="noopener noreferrer" href={locations.social.facebook} onClick={()=>trackEvent("message_open",{store:s.shortName,intent})}>Open Facebook ↗</a></div>
 <small role="status">{copied===message?"Copied. ":""}Paste your message into Facebook and send it to the store. Requests need staff confirmation.</small>
 </div>
}

export function Photo({item}:{item:Item}){
 const [failed,set]=useState(false);
 const room=categories.find(c=>c.slug===item.room)!;
 const exact=item.image&&!failed;
 return <figure className="pf-photo"><Image src={exact?item.image!:room.image} alt={exact?item.name:room.imageAlt} fill unoptimized={!!exact} sizes="(max-width:700px) 95vw, 40vw" onError={()=>set(true)} style={{objectFit:exact?"contain":"cover"}}/>
 {!exact&&<figcaption>Room inspiration · style may differ</figcaption>}</figure>
}
const savedKey="premier-favorites-v1";
function read(){
 try {const a=JSON.parse(localStorage.getItem(savedKey)||"[]");return items.map(i=>i.slug).filter(k=>Array.isArray(a)&&a.includes(k))}catch{return []}
}
export function Catalog({room="",saved=false,brand="",single="",deals=false,featured=false}:{room?:string;saved?:boolean;brand?:string;single?:string;deals?:boolean;featured?:boolean}){
 const [q,search]=useState(""), [filter,select]=useState(room), [maker,pick]=useState(brand);
 const [ids,save]=useState<string[]>([]),[note,tell]=useState("");
 useEffect(()=>{const refresh=()=>save(read());const t=setTimeout(refresh,0);window.addEventListener("storage",refresh);window.addEventListener("favorites",refresh);return()=>{clearTimeout(t);window.removeEventListener("storage",refresh);window.removeEventListener("favorites",refresh)}},[]);
 function toggle(i:Item){
 const prev=read(),add=!prev.includes(i.slug);
 const next=add?[...prev,i.slug]:prev.filter(k=>k!==i.slug);
 try{localStorage.setItem(savedKey,JSON.stringify(next));window.dispatchEvent(new Event("favorites"));tell(add?"Saved on this device.":"Removed from favorites.");trackEvent(add?"save_item":"remove_item",{sku:i.sku})}catch{tell("Please enable browser storage to save favorites.")}
 }
 const show=items.filter(i=>(!single||i.slug===single)&&(!saved||ids.includes(i.slug))&&(!filter||i.room===filter)&&(!maker||i.brand===maker)&&(!deals||activeDeal(i))&&q.trim().toLowerCase().split(/\s+/).every(w=>[i.name,i.brand,i.sku,i.detail,...i.features].join(" ").toLowerCase().includes(w)));
 const matches=featured?show.slice(0,3):show;
 return <>
 {!single&&!deals&&!featured&&<div className="pf-controls">
 <input type="search" aria-label="Search furniture" placeholder="Search by name, feature or model" value={q} onChange={e=>search(e.target.value)} onBlur={()=>{if(q.trim())trackEvent("catalog_search",{results:show.length})}}/>
 {!room&&<select aria-label="Room" value={filter} onChange={e=>select(e.target.value)}><option value="">All rooms</option>{categories.map(c=><option key={c.slug} value={c.slug}>{c.title}</option>)}</select>}
 {!brand&&<select aria-label="Brand" value={maker} onChange={e=>pick(e.target.value)}><option value="">All brands</option>{brands.map(b=><option key={b}>{b}</option>)}</select>}</div>}
 <span className="sr-only" role="status">{note} {matches.length} results</span>
 <div className={single?"":"pf-grid"}>{matches.map(i=>{
 const deal=activeDeal(i);
 return <article key={i.slug} className="pf-card">
 {single?<Photo item={i}/>:<Link href={"/pieces/"+i.slug}><Photo item={i}/></Link>}
 <button aria-label={"Save "+i.name} aria-pressed={ids.includes(i.slug)} onClick={()=>toggle(i)}><Heart size={19} fill={ids.includes(i.slug)?"currentColor":"none"}/></button>
 {!single&&<><small>{i.brand} · {i.sku}</small><h3><Link href={"/pieces/"+i.slug}>{i.name} ↗</Link></h3></>}
 {deal&&<p>{deal.original&&<del>${deal.original}</del>} ${deal.price} · {deal.condition} · {deal.quantity} at {deal.store}</p>}
 </article>})}</div>
 {!matches.length&&<p>{saved&&!ids.length?"Tap a heart to save a piece on this device.":deals?"Ask about today’s floor models and closeouts.":"No matching models online. Ask us what’s on the floor or available to order."} <Link className="pf-link" href="/#categories">Browse rooms</Link></p>}
 {saved&&matches.length>0&&<Inquiry subject={matches.map(i=>i.name+" "+i.sku).join(", ")}/>}
 </>
}

export function Share({sku}:{sku:string}){
 useEffect(()=>{trackEvent("view_piece",{sku})},[sku]);
 const [msg,set]=useState("Share this piece");
 return <button className="pf-link" onClick={async()=>{try{if(navigator.share)await navigator.share({url:location.href});else{await navigator.clipboard.writeText(location.href);set("Link copied")}trackEvent("share_piece",{sku})}catch{set("Copy this page’s address to share")}}}>{msg} ↗</button>
}

export function Stores({only=-1}:{only?:number}){
 return <div className="pf-pair">{stores.map((s,i)=>only>=0&&only!==i?null:<article key={s.name}><h3>{s.name}</h3><p>{s.address}</p>
 {s.hours.map(h=><div key={h.days} className="pf-hours"><span>{h.days}</span>{h.hours}</div>)}
 <div className="pf-actions"><a className="pf-btn" href={s.maps} onClick={()=>trackEvent("directions",{store:s.shortName})}>Directions <ArrowUpRight size={17}/></a><a className="pf-link" href={s.phone} onClick={()=>trackEvent("call_store",{store:s.shortName})}>{s.phoneDisplay}</a>
 <a className="pf-link" href={s.maps}>Google reviews ↗</a></div></article>)}</div>
}

export function Planner(){
 const [size,setSize]=useState("Queen"),[feel,setFeel]=useState("Medium"),[zip,setZip]=useState("");
 const [w,width]=useState(""),[d,depth]=useState("");
 const [pieces,pick]=useState<string[]>([]);
 const [slide,go]=useState(0);
 const photos=[1,2,3,4,5,6,8,9,10,11];
 const valid=/^\d{5}$/.test(zip);
 return <>
 <section id="look" className="pf-pair"><div><small>Shop the look</small><h2>A room that works together.</h2>
 <p>Choose the pieces you need. We’ll help coordinate fabrics, finishes and sizes.</p>
 {["Sofa","Loveseat","Recliner","Coffee table","End tables","Lamps"].map(p=><label className="pf-chip" key={p}><input type="checkbox" checked={pieces.includes(p)} onChange={()=>pick(pieces.includes(p)?pieces.filter(x=>x!==p):[...pieces,p])}/> {p}</label>)}
 <h3>Plan your space</h3><div className="pf-actions"><label>Room width (ft)<input type="number" min="1" value={w} onChange={e=>width(e.target.value)}/></label><label>Depth (ft)<input type="number" min="1" value={d} onChange={e=>depth(e.target.value)}/></label></div>
 {+w>0&&+d>0&&<p>{Math.round(+w * +d)} sq ft. Measure doorways and allow room for reclining.</p>}
 </div><div><Image src="/images/Marley.jpg" alt="Living room styling inspiration" width={840} height={560}/><Inquiry subject={(pieces.join(", ")||"a coordinated living room")+(+w>0&&+d>0?" in a "+w+" × "+d+" ft room":"")}/></div></section>
 <section id="sleep" className="pf-pair"><div><small>Mattress finder</small><h2>Find your comfort.</h2>
 <label>Size<select value={size} onChange={e=>setSize(e.target.value)}>{["Twin","Twin XL","Full","Queen","King","California King"].map(x=><option key={x}>{x}</option>)}</select></label>
 <label>Preferred feel<select value={feel} onChange={e=>setFeel(e.target.value)}>{["Plush","Medium","Firm"].map(x=><option key={x}>{x}</option>)}</select></label>
 <p>Try a {size} {feel.toLowerCase()} mattress alongside {feel==="Medium"?"a plush and a firm model":"a medium model"} in the showroom.</p></div><Inquiry subject={size+" "+feel+" mattresses"}/></section>
 <section id="services" className="pf-pair"><div><small>Delivery & setup</small><h2>From our floor to your door.</h2>
 <label>Delivery ZIP code<input inputMode="numeric" maxLength={5} value={zip} placeholder="Enter 5 digits" onChange={e=>setZip(e.target.value)}/></label>
 <p>{valid?"Ask us to confirm coverage, timing and fees for "+zip+".":zip?"Enter five digits.":"Ask about local delivery, setup and haul-away."}</p>
 <h3 id="financing">Financing</h3><p>Financing is subject to approval. Contact a showroom for current terms and application options.</p></div><div id="contact"><Inquiry subject={valid?"delivery to "+zip:"your furniture selection"} initial={zip==="38261"?1:0} key={zip==="38261"?"uc":"mc"}/></div></section>
 <section id="why-us" className="pf-pair"><div><small>Showroom tour</small><h2>Take a look inside.</h2><p>See how different pieces work together, then visit to compare fabrics and try the seats. Floor displays change.</p>
 <div className="pf-actions"><button className="pf-line" onClick={()=>go((slide+photos.length-1)%photos.length)}>Previous</button><span aria-live="polite">{slide+1} / {photos.length}</span><button className="pf-line" onClick={()=>go((slide+1)%photos.length)}>Next</button></div></div>
 <Image src={"/images/store"+photos[slide]+".png"} alt={"Premier showroom view "+(slide+1)} width={800} height={500}/></section>
 </>
}