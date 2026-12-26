import { readFileSync, existsSync } from "node:fs";
import assert from "node:assert/strict";
import sharp from "sharp";
const html = readFileSync("dist/index.html", "utf8");
const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
assert.equal(ids.length, new Set(ids).size);
const resources = new Set();
for (const [, link] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
  if (link.startsWith("#")) assert(ids.includes(link.slice(1)), link);
  else if (link.startsWith("/")) resources.add(link);
  else assert.match(link, /^(tel:\+46706582093|mailto:.+|https?:\/\/.+)$/);
}
for (const [, set] of html.matchAll(/srcset="([^"]+)"/g))
  for (const item of set.split(",")) resources.add(item.trim().split(" ")[0]);
for (const path of resources) {
  assert(existsSync("dist" + path), path);
  if (path.endsWith(".webp")) await sharp("dist" + path).stats();
}
const data = JSON.parse(
  html.match(/<script type="application\/ld\+json">([^<]+)<\/script>/)[1],
);
assert.equal(data.telephone, "+46706582093");
assert.equal(
  data.sameAs[0],
  "https://www.facebook.com/p/Eriks-Hyvelentreprenad-100057058316597/",
);
assert(existsSync("dist" + new URL(data.image).pathname));
assert(existsSync("dist/robots.txt") && existsSync("dist/sitemap.xml"));
assert.equal(html.match(/<h1>/g)?.length, 1);
console.log(
  ids.length,
  "unika id:n och",
  resources.size,
  "lokala resurser. Alla interna länkar har ett mål.",
);
