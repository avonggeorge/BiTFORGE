import assert from "node:assert/strict";
import fs from "node:fs";
import ts from "typescript";
const {outputText}=ts.transpileModule(fs.readFileSync("src/experiences/industries/telecommunications/network.ts","utf8"),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}});
const m={};new Function("exports",outputText)(m);
const {scenarios,plan,criticalDemand,latencyLimit}=m;
let tests=0;
for(const s of scenarios)for(let d=40;d<=500;d+=10)for(const policy of ["latency","headroom"])for(const mode of ["existing","recovery"]){
 const a=plan(s.id,d,policy,mode);
 const allowed=a.lanes.filter(p=>mode==="recovery"||p.id==="fiber");
 const criticalCapacity=allowed.filter(p=>p.latency<=latencyLimit).reduce((sum,p)=>sum+p.available,0);
 const capacity=allowed.reduce((sum,p)=>sum+p.available,0);
 assert.equal(a.criticalServed,Math.min(criticalDemand,criticalCapacity));
 assert.equal(a.served,a.criticalServed+Math.min(d-criticalDemand,capacity-a.criticalServed));
 assert.equal(a.served+a.unserved,d);
 assert.equal(a.criticalServed+a.criticalLeft,criticalDemand);
 assert.equal(a.lanes.reduce((sum,p)=>sum+p.critical+p.bestEffort,0),a.served);
 for(const p of a.lanes){
  assert.ok(p.critical>=0&&p.bestEffort>=0&&p.critical+p.bestEffort<=p.available);
  if(p.latency>latencyLimit)assert.equal(p.critical,0);
  if(mode==="existing"&&p.id!=="fiber")assert.equal(p.critical+p.bestEffort,0);
 }
 tests++;
}
assert.equal(plan("fiber-cut",180,"latency").served,180);
assert.equal(plan("fiber-cut",180,"latency","existing").served,0);
assert.equal(plan("isolated",180,"latency").criticalServed,0);
assert.equal(plan("isolated",180,"latency").served,90);
assert.deepEqual(plan("normal",180,"latency").lanes.map(p=>p.bestEffort),[140,0,0]);
assert.deepEqual(plan("edge-congestion",500,"latency").lanes.map(p=>p.bestEffort),[200,40,90]);
assert.deepEqual(plan("fiber-cut",100,"headroom").lanes.map(p=>p.bestEffort),[0,0,60]);
console.log(tests+" allocation configurations passed: conservation, capacity, latency, priority, policy and failure constraints.");
if(!process.argv[2])process.exit(0);
async function get(path){const r=await fetch(new URL(path,process.argv[2]),{redirect:"manual"});assert.equal(r.status,200,path);return r;}
const html=await(await get("/industries/telecommunications")).text();
for(const token of ['Telecommunications | BiTFORGE','id="network-lab"','id="tel-future"','href="#network-lab"','Apply recovery plan','Roll back','name="email"','name="message"','/industries/telecommunications.webp','href="/industries/education"','href="/industries/retail"','href="/technology/edge-computing"','href="/technology/machine-learning"'])assert.ok(html.includes(token),token);
for(const route of ["/industries","/search?q=telecommunications","/sitemap"])assert.ok((await(await get(route)).text()).includes('href="/industries/telecommunications"'),route);
assert.ok((await(await get("/sitemap.xml")).text()).includes("/industries/telecommunications"));
const art=await get("/industries/telecommunications.webp");
assert.equal(art.headers.get("content-type"),"image/webp");assert.deepEqual(Buffer.from(await art.arrayBuffer()),fs.readFileSync("public/industries/telecommunications.webp"));
console.log("Telecommunications route, artwork, inquiry, search, sitemap and related links passed.");
