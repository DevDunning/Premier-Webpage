// Fixed retailer sources only. Never use a generic category or search result.
import { mkdir, writeFile, readFile } from "node:fs/promises";

// External listings are research material. Production uses local assets only.
const sources = process.env.VERCEL_ENV === "preview"
  ? JSON.parse(await readFile("src/data/photoSources.json", "utf8"))
  : [];
const manifest = {};
const sharp = await import("sharp").then(m => m.default).catch(() => null);
const folder = "public/images/catalog-imports";
await mkdir(folder, { recursive: true });

async function get(url) {
  const response = await fetch(url, { signal: AbortSignal.timeout(8500), redirect: "error" });
  if (!response.ok) throw Error(String(response.status));
  return response;
}

async function listingPhoto(page, model) {
  if (page === "https://shayfurniture.com/products/3000-galen-chocolate") {
    const product = await (await get(page + ".js")).json();
    if (!/galen chocolate/i.test(product.title)) return;
    const target = model.startsWith("3003") ? /^sofa$/i : /^loveseat$/i;
    const variant = product.variants.find(v => v.sku?.toUpperCase().includes(model) || target.test(v.title.trim()));
    const src = variant?.featured_image?.src;
    if (!src) return;
    const image = new URL(src, page);
    if (image.protocol === "https:" && ["cdn.shopify.com", "shayfurniture.com"].includes(image.host)) return image.href;
    return;
  }
  const html = await (await get(page)).text();
  if (!html.toLowerCase().includes(model.toLowerCase())) return;
  const tags = html.match(/<meta\b[^>]+>/gi) ?? [];
  const tag = tags.find(t => /(?:name|property)=["']og:image(?::secure_url)?["']/i.test(t))
    ?? tags.find(t => /(?:name|property)=["']twitter:image(?::src)?["']/i.test(t));
  let value = tag?.match(/content=["']([^"']+)["']/i)?.[1]?.replaceAll("&amp;", "&");
  if (!value && model === "3000-22S") value = html.match(/<img[^>]*\bdata-zoom-image=["\x27]([^"\x27]+)["\x27]/i)?.[1];
  if (!value) {
    for (const match of html.matchAll(/<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]+?)<\/script>/gi)) {
      try {
        const data = JSON.parse(match[1]);
        const product = [data].flat().flatMap(d => d["@graph"] ?? d).find(d => d["@type"] === "Product" && JSON.stringify(d).toLowerCase().includes(model.toLowerCase()));
        const image = [product?.image].flat()[0];
        value = typeof image === "string" ? image : image?.url;
        if (value) break;
      } catch { continue; }
    }
  }
  if (!value || /logo|placeholder|default[-_]image|no[-_]image/i.test(value)) return;
  const url = new URL(value, page);
  if (url.protocol !== "https:" || url.port || url.username || url.password) return;
  const hosts = [new URL(page).hostname, "linqcdn.avbportal.com", "images.webfronts.com", "cdn.shopify.com", "images.furnituredealer.net", "cdn11.bigcommerce.com", "images2.imgix.net"];
  if (hosts.includes(url.hostname)) return url.href;
}

await Promise.all(sources.map(async ({ id, page, model, direct }) => {
  if (!sharp) return;
  for (const source of direct ? [() => direct] : [() => listingPhoto(page, model)]) {
    try {
      const url = await source();
      if (!url) continue;
      const response = await get(url);
      if (!response.headers.get("content-type")?.startsWith("image/")) continue;
      if (Number(response.headers.get("content-length")) > 16000000) continue;
      const bytes = Buffer.from(await response.arrayBuffer());
      if (bytes.length > 16000000) continue;
      const image = sharp(bytes, { limitInputPixels: 32000000 });
      const info = await image.metadata();
      if (!["jpeg","png","webp","heif","avif"].includes(info.format) || Math.min(info.width, info.height) < 320) continue;
      if (["3380294","8200115","59476"].includes(id)) {
        const files = [...(await readFile("src/data/clearance.ts","utf8")).matchAll(/"(\/images\/[^"]+\.(?:webp|jpg|png))"/g)];
        const thumb = img => img.resize(24,24,{fit:"fill"}).removeAlpha().toColourspace("srgb").raw().toBuffer();
        const sample = await thumb(image.clone());
        let duplicate = false;
        for (const [,file] of files) {
          const old = await thumb(sharp("public" + file)).catch(() => null);
          if (old && old.length === sample.length && sample.reduce((sum,n,i) => sum + Math.abs(n-old[i]),0)/sample.length < 7) { duplicate = true; break; }
        }
        if (duplicate) continue;
      }
      await image.rotate().resize(1400,1400,{fit:"inside",withoutEnlargement:true}).webp({quality:86}).toFile(folder + "/" + id + ".webp");
      manifest[id] = "/images/catalog-imports/" + id + ".webp";
      return;
    } catch (error) {
      console.warn("Optional catalog photo", id, error.message);
    }
  }
}));
console.log("Imported catalog photos", Object.keys(manifest));
await writeFile("src/data/catalogPhotos.json", JSON.stringify(manifest, null, 2) + "\n");

if (!sharp) throw Error("Image decoder unavailable");
const paths = new Set();
for (const name of ["products","categories","clearance","seatingSets","brands"]) {
  const code = await readFile("src/data/" + name + ".ts","utf8");
  for (const match of code.matchAll(/["'](\/images\/[^"']+\.(?:webp|jpe?g|png|avif))["']/gi)) paths.add(match[1]);
}
for (const path of Object.values(manifest)) paths.add(path);
const files = [...paths];
const invalid = [];
const undersized = [];
for (let i=0;i<files.length;i+=8) {
  await Promise.all(files.slice(i,i+8).map(async file => {
    try {
      const photo = sharp("public" + file, { failOn: "warning" });
      const { width, height } = await photo.metadata();
      if (!width || !height) throw Error("Invalid dimensions");
      await photo.resize(1, 1).toBuffer();

      if (file.startsWith("/images/products/") &&
          (Math.max(width, height) < 600 || Math.min(width, height) < 340)) {
        undersized.push(file);
      }
    } catch { invalid.push(file); }
  }));
}
console.log("Checked", files.length, "catalog image files", invalid);
if (invalid.length) throw Error("Missing or unreadable catalog images: "+invalid.join(", "));

await writeFile("src/data/smallPhotos.json", JSON.stringify(undersized.sort(), null, 2) + "\n");
