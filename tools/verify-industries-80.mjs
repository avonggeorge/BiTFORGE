import assert from "node:assert/strict";
import fs from "node:fs";
import ts from "typescript";
const source=fs.readFileSync("src/experiences/industries/sectors.ts","utf8");
const {outputText}=ts.transpileModule(source,{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2020}});
const model={}; new Function("exports",outputText)(model);
const {sectors}=model;
const pages=JSON.parse(fs.readFileSync("src/content/pages.json","utf8"));
const routes=pages.filter(p=>p.group==="Industries" && p.path!=="/industries").map(p=>p.path).sort();
assert.equal(sectors.length,8);
assert.deepEqual(sectors.map(s=>"/industries/"+s.slug).sort(),routes);
assert.equal(new Set(sectors.map(s=>s.headline)).size,8);
assert.equal(new Set(sectors.flatMap(s=>s.steps)).size,24);
for(const sector of sectors){
  assert.ok(sector.description.length>100 && sector.safeguard.length>30);
  assert.equal(sector.steps.length,3);
  assert.equal(sector.technologies.length,2);
  for(const tech of sector.technologies) assert.ok(pages.some(p=>p.path==="/technology/"+tech.slug && p.title===tech.title));
}
console.log("Eight unique sector concepts, 24 workflow steps and 16 technology references verified.");
if(!process.argv[2]) process.exit(0);
async function get(path){const r=await fetch(new URL(path,process.argv[2]),{redirect:"manual"});assert.equal(r.status,200,path);return r;}
const html=await (await get("/industries")).text();
for(const token of ['Industries | BiTFORGE','id="sectors"','id="industry-detail"','href="#project"','name="email"','name="message"','/industries/overview.webp',...sectors.map(s=>s.headline)]) assert.ok(html.includes(token),token);
const sitemap=await(await get("/sitemap.xml")).text();
for(const sector of sectors){
  const route="/industries/"+sector.slug;
  assert.ok(html.includes('href="'+route+'"'),route);
  assert.ok(sitemap.includes(route),route);
  assert.ok((await(await get(route)).text()).includes(sector.title),route);
}
for(const path of ["/search?q=industries","/sitemap"]) assert.ok((await(await get(path)).text()).includes('href="/industries"'),path);
for(const route of new Set(sectors.flatMap(s=>s.technologies.map(t=>"/technology/"+t.slug)))) await get(route);
const art=await get("/industries/overview.webp");
assert.equal(art.headers.get("content-type"),"image/webp");
assert.deepEqual(Buffer.from(await art.arrayBuffer()),fs.readFileSync("public/industries/overview.webp"));
console.log("Industries directory, sector and technology routes, search, sitemap, artwork and form markup passed.");
