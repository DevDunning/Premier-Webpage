import chromium from "@sparticuz/chromium";
import { chromium as engine } from "playwright-core";
import assert from "node:assert/strict";

const browser = await engine.launch({ args: chromium.args, executablePath: await chromium.executablePath(), headless: true });
try {
  const page = await browser.newPage({isMobile:true, hasTouch:true, deviceScaleFactor:2, viewport:{width:390,height:844}, reducedMotion:"reduce"});
  page.setDefaultTimeout(10000);
  const visit = async path => {
    const response = await page.goto("https://www.premier.furniture" + path, {waitUntil:"domcontentloaded"});
    assert.equal(response.status(),200);
  };
  await visit("/");
  await page.getByRole("button",{name:"Decline Analytics"}).click();
  await page.locator('[aria-label="Open navigation menu"]').click();
  await page.locator('#mobile-navigation').waitFor();
  await page.locator('[aria-label="Close navigation menu"]').click();
  for (const path of ["/", "/categories/mattresses", "/clearance", "/categories/recliners", "/categories/living-room"]) {
    if(path!=="/") await visit(path);
    for (const width of [320,390,430]) {
      await page.setViewportSize({width,height:780});
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),path+" overflow "+width);
      if(path==="/" || path==="/categories/mattresses"){
        const photo = page.locator(path==="/" ? '#categories a[href="/categories/mattresses"] img' : 'main section img').first();
        await photo.scrollIntoViewIfNeeded();
        await photo.evaluate(img=>img.decode());
        assert.ok(await photo.evaluate(img=>{
          const frame=img.parentElement.getBoundingClientRect();
          const box=img.getBoundingClientRect();
          return img.naturalWidth>0 && frame.width>=innerWidth-54 && box.width>=frame.width*1.29 && getComputedStyle(img).objectFit==="cover";
        }),path+" mattress fit "+width);
      }
    }
    if(path==="/categories/mattresses"){
      await page.locator('button[aria-label^="Enlarge "]').first().click();
      await page.locator('dialog[open] img').first().evaluate(img=>img.decode());
      await page.keyboard.press("Escape");
    }
  }
} finally { await browser.close(); }
