// Run from the project root with the Next server running.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const pages = JSON.parse(readFileSync("src/content/pages.json","utf8"));
const services = pages.filter(p=>p.group==="Services" && p.path!=="/services");
assert.equal(services.length,9);
const base = new URL(process.argv[2] || "http://localhost:3000");
async function load(path){
  const result = await fetch(new URL(path,base));
  assert.equal(result.status,200,path);
  return result.text();
}
const network = "/services/network-infrastructure";
const overview = await load("/services");
for(const service of services) assert.ok(overview.includes('href="'+service.path+'"'),service.path);
const detail = await load(network);
for(const word of ["Office","Campus","Multi-site","Routing and switching","Plan your network"])
  assert.ok(detail.includes(word),word);
for(const path of ["/","/sitemap","/sitemap.xml","/search?q=network%20infrastructure"]){
  assert.ok((await load(path)).includes(network),path);
}
for(const html of [overview,detail]){
  assert.ok(html.includes('id="project"'));
  assert.ok(html.includes('name="message"'));
}
for (const image of ["core","network"]) {
  const response = await fetch(new URL("/services/"+image+".webp",base));
  assert.equal(response.status,200);
  assert.equal(response.headers.get("content-type"),"image/webp");
  assert.ok((await response.arrayBuffer()).byteLength>1000);
}
console.log("Nine service links, network page, project forms, artwork, search, homepage and sitemaps passed.");
