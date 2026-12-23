import assert from "node:assert/strict";
import fs from "node:fs";
import ts from "typescript";
const {outputText}=ts.transpileModule(fs.readFileSync("src/experiences/industries/healthcare/twin.ts","utf8"),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}});
const model={};new Function("exports",outputText)(model);
const {samples,defaults,presets,snapshot}=model;
let configs=0,states=0;
for(const dataset of Object.keys(samples)) for(const consent of [true,false]) for(const source of ["matched","conflict"]) for(const freshness of ["fresh","stale"]){
 const settings={dataset,consent,source,freshness};
 const ready=consent && source==="matched" && freshness==="fresh" && dataset!=="incomplete";
 for(let stage=0;stage<=3;stage++){
  const s=snapshot(settings,stage);
  assert.equal(s.ready,ready);
  assert.equal(s.synced,ready&&stage>=1);
  assert.equal(s.simulated,ready&&stage>=2);
  assert.equal(s.reviewed,ready&&stage>=3);
  assert.equal(s.points.length,consent?5:0);
  assert.equal(s.latest,s.synced?samples[dataset][4]:null);
  assert.equal(s.projected,s.simulated?(dataset==="steady"?50:59):null);
  if(!ready) assert.equal(s.status,"Blocked");
  states++;
 }
 configs++;
}
assert.deepEqual(presets.map(p=>snapshot(p.settings,3).status),["Reviewed","Reviewed","Blocked","Blocked","Blocked","Blocked"]);
assert.equal(snapshot(defaults,0).status,"Ready");
assert.equal(snapshot(defaults,1).status,"Twin synchronized");
assert.equal(snapshot(defaults,2).status,"Simulation ready");
console.log(configs+" data configurations and "+states+" progression states passed; consent and quality gates enforced.");
if(!process.argv[2]) process.exit(0);
async function get(path){const r=await fetch(new URL(path,process.argv[2]),{redirect:"manual"});assert.equal(r.status,200,path);return r;}
const html=await(await get("/industries/healthcare")).text();
for(const token of ['Healthcare | BiTFORGE','id="twin-lab"','id="health-future"','href="#twin-lab"','Synchronize twin','Run simulation','Mark demo reviewed','name="email"','name="message"','/industries/healthcare.webp','href="/industries/finance"','href="/industries/government"','href="/technology/digital-twins"','href="/technology/artificial-intelligence"','href="/technology/cybersecurity"']) assert.ok(html.includes(token),token);
for(const route of ["/industries","/search?q=healthcare","/sitemap"]) assert.ok((await(await get(route)).text()).includes('href="/industries/healthcare"'),route);
assert.ok((await(await get("/sitemap.xml")).text()).includes("/industries/healthcare"));
const art=await get("/industries/healthcare.webp");
assert.equal(art.headers.get("content-type"),"image/webp");
assert.deepEqual(Buffer.from(await art.arrayBuffer()),fs.readFileSync("public/industries/healthcare.webp"));
console.log("Healthcare route, links, artwork, search, sitemap and inquiry markup passed.");
