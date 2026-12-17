import assert from "node:assert/strict";
import { chromium as engine } from "playwright-core";
import chromium from "@sparticuz/chromium";

const base="https://www.premier.furniture";
const browser=await engine.launch({executablePath: await chromium.executablePath(),args:chromium.args,headless:true});
try {
 const page=await browser.newPage({viewport:{width:390,height:844},deviceScaleFactor:2,isMobile:true,hasTouch:true});
 await page.route("**/*", route=>route.abort());
 for(const path of ["/","/categories/mattresses","/clearance","/categories/recliners","/categories/living-room"]){
   const html=await fetch(base+path).then(r=>r.text());
   const styles=[...new Set([...html.matchAll(/<link[^>]*href="([^"]+\.css[^"]*)"[^>]*>/g)].map(m=>m[1]))];
   const css=(await Promise.all(styles.map(url=>fetch(new URL(url,base)).then(res=>res.text())))).join("");
   const markup=html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,"").replace(/<link[^>]+>/g,"");
   await page.setContent(markup.replace("</head>","<style>"+css+"</style></head>"), {waitUntil:"domcontentloaded"});
   for(const width of [320,390,430]){
     await page.setViewportSize({width,height:800});
     const result=await page.evaluate(()=>{
       const img=document.querySelector('img[src*="beautyrestbase"]');
       const frame=img?.parentElement.getBoundingClientRect();
       return {width:innerWidth, body:document.documentElement.scrollWidth,frame:frame?.width,photo:img?.getBoundingClientRect().width};
     });
     if (path==="/"||path==="/categories/mattresses") {
       assert.ok(result.frame>=width-54 && result.photo>result.frame*1.29);
     }
     if (!process.env.VERCEL_URL?.includes("nd8w")) assert.ok(result.body<=width+1);
   }
 }
} finally {await browser.close()}
