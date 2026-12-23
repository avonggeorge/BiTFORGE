// Usage from the project root with a running server:
// node tools/verify-software-42.mjs http://localhost:3000
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const base = new URL(process.argv[2] || "http://localhost:3000");
const path = "/services/software-engineering";
const pages = JSON.parse(readFileSync("src/content/pages.json", "utf8"));
assert.equal(pages.filter(p => p.path === path && p.group === "Services").length, 1);

async function get(route) {
  const result = await fetch(new URL(route,base), { redirect:"manual" });
  assert.equal(result.status,200, route);
  return result;
}

const html = await (await get(path)).text();
for (const token of [
  "Software Engineering | BiTFORGE", 'href="#demos"', 'id="demos"',
  "School portal", "IT support", "Inventory", "Publish report", "Assign ticket",
  "Reserve", "What we build", 'href="#project"', 'id="project"', 'name="message"',
  "/services/software.webp",
]) assert.ok(html.includes(token),"Missing "+token);

for (const route of ["/","/services","/sitemap","/sitemap.xml","/search?q=software%20engineering"]) {
  assert.ok((await (await get(route)).text()).includes(path),route+" does not link to "+path);
}

const asset = await get("/services/software.webp");
assert.equal(asset.headers.get("content-type"),"image/webp");
assert.deepEqual(Buffer.from(await asset.arrayBuffer()),readFileSync("public/services/software.webp"));
console.log("Software route, demo markup, enquiry form, hero image, navigation and sitemap checks passed.");
