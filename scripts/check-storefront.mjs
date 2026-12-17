import assert from "node:assert/strict";

const base = "https://www.premier.furniture";
async function check(path, expected) {
  const res = await fetch(base + path, { cache: "no-store", signal: AbortSignal.timeout(15000) });
  assert.equal(res.status, 200, path);
  const body = await res.text();
  for (const value of expected) assert.ok(body.includes(value), path + " missing " + value);
  assert.ok(!body.includes("Website Temporarily Unavailable"), path);
  assert.ok(!body.includes('name="robots" content="noindex'), path);
  return body;
}

const html = await check("/", ["Shop by room", "Green-tag furniture clearance", "tel:+17313527591", "tel:+17318855777"]);
const paths = new Set(Array.from(html.matchAll(/href="(\/categories\/[a-z-]+)"/g), match => match[1]));
assert.ok(paths.size >= 9);
for (const path of paths) await check(path, ["Browse Products", "product-gallery"]);
await check("/clearance", ["Boxberg", "Yacolt", "Parklon"]);
await check("/sitemap.xml", [base + "/clearance", base + "/categories/recliners"]);
await check("/robots.txt", [base + "/sitemap.xml"]);
for (const slug of ["mckenzie", "union-city"]) await check("/showrooms/" + slug, ["tel:+1731"]);
console.log("Verified public storefront and", paths.size, "categories");

const mattress = await check("/categories/mattresses", ["beautyrestbase.png"]);
for (const body of [html, mattress]) {
  const image = body.match(/<img[^>]*beautyrestbase\.png[^>]*>/)?.[0];
  assert.ok(image?.includes('max-md:scale-[1.32]') && image.includes('object-cover') && !image.includes('scale-down'));
  const href = image.match(/ src="([^"]+)"/)[1].replaceAll("&amp;", "&");
  const res = await fetch(new URL(href, base));
  assert.ok(res.ok && res.headers.get("content-type")?.startsWith("image/"));
  assert.ok((await res.arrayBuffer()).byteLength > 1500);
}
const cssUrls = [...html.matchAll(/<link[^>]*href="([^"]+\.css[^"]*)"[^>]*>/g)].map(m=>m[1]);
const css = (await Promise.all(cssUrls.map(url=>fetch(new URL(url,base)).then(res=>res.text())))).join("");
assert.ok(css.includes("1.32") && css.includes("object-fit:cover"));
const root = await fetch("https://premier.furniture/");
assert.ok(root.ok && (await root.text()).includes("Shop by room"));
