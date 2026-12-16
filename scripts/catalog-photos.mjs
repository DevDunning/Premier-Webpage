// Fixed retailer sources only. Never use a generic category or search result.
import { mkdir, writeFile } from "node:fs/promises";

const sources = [
  [
    "700811413-1050",
    "https://furnituremaxsale.com/p/beautyrest-select-plush-pillow-top-mattress-queen",
    "700811413-1050",
    "https://mibuencolchon.com/cdn/shop/files/BeautyrestSelectPlushPillowTop2000x2000whitebacground1of3.png?v=1697208362"
  ],
  [
    "700811423-1050",
    "https://anafurniture.com/beautyrest-select-hybrid-firm/",
    "Select Hybrid Firm",
    "https://images2.imgix.net/p4dbimg/840/images/02_br21_select_hybrid_fm_silo_2000x2000.jpg?auto=format&bg=FFFFFF&fit=fill&fm=pjpg&h=768&trim=color&trimcolor=FFFFFF&trimtol=5&w=1024"
  ],
  [
    "108888-55",
    "https://bienhome.com/products/patterson-5-piece-counter-height-dining-set-mango-oak-108888-s5-coaster",
    "108888-S5",
    "https://ornatehome.com/cdn/shop/files/Patterson-Mango-Oak-Black-Counter-Height-5-piece-Dining-Room-Set-Ornate-Home-51221226946807.jpg?crop=center&height=1200&v=1750393163&width=1200"
  ],
  [
    "8715-B",
    "https://www.kauffmansfurniture.com/product/tei-black-rectangle-floor-standing-mirror-8715-b-352417",
    "8715-B"
  ],
  [
    "crushed-beige",
    "https://www.buddyrents.com/delta-furniture-sofa-and-loveseat-3000-22s-l-crushed-beige.html",
    "3000-22S"
  ]
];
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
  const html = await (await get(page)).text();
  if (!html.toLowerCase().includes(model.toLowerCase())) return;
  const tags = html.match(/<meta\b[^>]+>/gi) ?? [];
  const tag = tags.find(t => /property=["']og:image["']/i.test(t));
  const value = tag?.match(/content=["']([^"']+)["']/i)?.[1]?.replaceAll("&amp;", "&");
  if (!value || /logo|placeholder|default[-_]image|no[-_]image/i.test(value)) return;
  const url = new URL(value, page);
  if (url.protocol !== "https:" || url.port || url.username || url.password) return;
  const hosts = [new URL(page).hostname, "linqcdn.avbportal.com", "images.webfronts.com", "cdn.shopify.com", "images.furnituredealer.net", "cdn11.bigcommerce.com", "images2.imgix.net"];
  if (hosts.includes(url.hostname)) return url.href;
}

await Promise.all(sources.map(async ([id, page, model, direct]) => {
  if (!sharp) return;
  for (const source of [() => direct, () => listingPhoto(page, model)]) {
    try {
      const url = await source();
      if (!url) continue;
      const response = await get(url);
      if (!response.headers.get("content-type")?.startsWith("image/")) continue;
      const bytes = Buffer.from(await response.arrayBuffer());
      if (bytes.length > 16000000) continue;
      const image = sharp(bytes, { limitInputPixels: 32000000 });
      const info = await image.metadata();
      if (!["jpeg","png","webp","heif","avif"].includes(info.format) || Math.min(info.width, info.height) < 320) continue;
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
