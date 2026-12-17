import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

if (process.env.MAINTENANCE_MODE !== "true") {
  const html = await readFile(".next/server/app/index.html", "utf8");
  assert.match(html, /id="categories"/);
  assert.match(html, /id="clearance"/);
  for (const phone of ["+17313527591", "+17318855777"]) {
    assert.ok(html.includes('href="tel:' + phone + '"'), "Missing showroom phone link " + phone);
  }

  const categories = new Set(Array.from(
    html.matchAll(/href="(\/categories\/[a-z-]+)"/g), match => match[1]
  ));
  assert.ok(categories.size > 0, "Missing category links");
  for (const path of categories) {
    const page = await readFile(".next/server/app" + path + ".html", "utf8");
    assert.ok(page.includes('id="product-gallery"'), "Missing gallery on " + path);
    assert.ok(page.split('id="product-gallery"')[1].includes("<img "), "Missing product photos on " + path);
  }
  if (process.env.VERCEL_ENV === "production") {
    assert.doesNotMatch(html, /<meta name="robots" content="[^"]*noindex/);
  }
}
