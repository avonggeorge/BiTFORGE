import assert from "node:assert/strict";
import fs from "node:fs";
import ts from "typescript";
const {outputText}=ts.transpileModule(fs.readFileSync("src/experiences/industries/manufacturing/factory.ts","utf8"),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}});
const m={};new Function("exports",outputText)(m);
const {scenarios,simulate}=m;
let configs=0,hours=0;
for(const s of scenarios)for(let target=12;target<=120;target+=12)for(const policy of ["throughput","lean"]){
 const r=simulate(s.id,target,policy);
 const initial=Math.min(target,s.stock);
 let prev={raw:initial,fabricated:0,assembled:0,inspected:0,passed:0,rejected:0};
 assert.equal(r.initialStock,initial);assert.equal(r.unavailable,target-initial);
 for(const [i,h] of r.hours.entries()){
  assert.equal(h.checked,Math.min(prev.assembled,s.inspection[i]));
  assert.equal(h.built,Math.min(prev.fabricated,s.assembly[i],r.bufferLimit-prev.assembled+h.checked));
  assert.equal(h.made,Math.min(prev.raw,s.fabrication[i],r.bufferLimit-prev.fabricated+h.built));
  assert.equal(h.raw,prev.raw-h.made);
  assert.equal(h.fabricated,prev.fabricated+h.made-h.built);
  assert.equal(h.assembled,prev.assembled+h.built-h.checked);
  assert.equal(h.inspected,prev.inspected+h.checked);
  assert.equal(h.rejected,Math.floor(h.inspected/s.rejectEvery));
  assert.equal(h.passed+h.rejected,h.inspected);
  assert.equal(h.failed,h.rejected-prev.rejected);
  assert.equal(h.raw+h.fabricated+h.assembled+h.passed+h.rejected+r.unavailable,target);
  assert.ok(h.raw>=0&&h.fabricated>=0&&h.assembled>=0&&h.fabricated<=r.bufferLimit&&h.assembled<=r.bufferLimit);
  if(s.inspection[i]===0)assert.equal(h.passed,prev.passed);
  prev=h;hours++;
 }
 assert.equal(r.unfinished,target-r.end.passed);
 assert.equal(r.yield,r.end.inspected?r.end.passed/r.end.inspected*100:0);
 configs++;
}
assert.equal(simulate("normal",12,"lean").end.passed,12);
assert.equal(simulate("material",72,"throughput").unavailable,36);
assert.ok(simulate("drift",72,"throughput").end.rejected>simulate("normal",72,"throughput").end.rejected);
console.log(configs+" configurations and "+hours+" hourly states passed: material conservation, capacity, one-stage progression, mandatory inspection and rejects.");
if(!process.argv[2])process.exit(0);
async function get(path){const r=await fetch(new URL(path,process.argv[2]),{redirect:"manual"});assert.equal(r.status,200,path);return r;}
const html=await(await get("/industries/manufacturing")).text();
for(const token of ['Manufacturing | BiTFORGE','id="factory-lab"','id="factory-future"','href="#factory-lab"','Reset simulation','name="email"','name="message"','/industries/manufacturing.webp','href="/industries/energy"','href="/industries"','href="/technology/digital-twins"','href="/solutions/industry-4-0"'])assert.ok(html.includes(token),token);
for(const route of ["/industries","/search?q=manufacturing","/sitemap"])assert.ok((await(await get(route)).text()).includes('href="/industries/manufacturing"'),route);
assert.ok((await(await get("/sitemap.xml")).text()).includes("/industries/manufacturing"));
const art=await get("/industries/manufacturing.webp");assert.equal(art.headers.get("content-type"),"image/webp");assert.deepEqual(Buffer.from(await art.arrayBuffer()),fs.readFileSync("public/industries/manufacturing.webp"));
console.log("Manufacturing route, artwork, inquiry, search, sitemap and related links passed.");
