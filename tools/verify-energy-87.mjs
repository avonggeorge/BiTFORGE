import assert from "node:assert/strict";
import fs from "node:fs";
import ts from "typescript";
const {outputText}=ts.transpileModule(fs.readFileSync("src/experiences/industries/energy/dispatch.ts","utf8"),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}});
const m={};new Function("exports",outputText)(m);
const {scenarios,dispatch,batteryCapacity,batteryPower,efficiency,criticalLoad}=m;
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
let configurations=0;
for(const s of scenarios)for(let demand=40;demand<=160;demand+=10)for(let initial=40;initial<=100;initial+=10)for(const reserve of [20,40])for(const policy of ["battery","grid"]){
 const r=dispatch(s.id,demand,initial,reserve,policy);
 let stored=initial*batteryCapacity/100;
 for(const [i,h] of r.hours.entries()){
  near(h.opening,stored);
  near(h.renewable+h.grid+h.discharge,h.served+h.charge+h.curtailed);
  near(h.stored,h.opening+h.charge*efficiency-h.discharge/efficiency);
  assert.ok(h.stored>=r.reserve-1e-7&&h.stored<=batteryCapacity+1e-7);
  assert.ok(h.charge>=0&&h.charge<=batteryPower&&h.discharge>=0&&h.discharge<=batteryPower);
  assert.ok(h.grid>=0&&h.grid<=s.grid[i]);
  assert.ok(h.charge===0||h.discharge===0);
  assert.ok(h.charge<=Math.max(0,h.renewable-demand));
  near(h.served+h.unserved,demand);
  near(h.criticalServed,Math.min(criticalLoad,h.served));
  near(h.criticalUnserved,criticalLoad-h.criticalServed);
  assert.ok(h.unserved>=0&&h.curtailed>=0);
  if(h.renewable<demand&&policy==="grid")near(h.grid,Math.min(demand-h.renewable,h.gridLimit));
  if(h.renewable<demand&&policy==="battery")near(h.discharge,Math.min(demand-h.renewable,batteryPower,Math.max(0,(h.opening-r.reserve)*efficiency)));
  stored=h.stored;
 }
 near(r.ending,stored);near(r.total.served+r.total.unserved,4*demand);
 near(r.total.criticalUnserved,r.hours.reduce((sum,h)=>sum+h.criticalUnserved,0));
 configurations++;
}
near(dispatch("island",100,60,20,"battery").total.served,212);
near(dispatch("island",100,60,20,"battery").ending,40);
near(dispatch("sunny",100,60,20,"battery").total.unserved,0);
console.log(configurations+" dispatch configurations passed; all hourly energy balances, charge/discharge losses, capacity, reserve, grid constraints and priority allocation verified.");
if(!process.argv[2])process.exit(0);
async function get(path){const r=await fetch(new URL(path,process.argv[2]),{redirect:"manual"});assert.equal(r.status,200,path);return r;}
const html=await(await get("/industries/energy")).text();
for(const token of ['Energy | BiTFORGE','id="energy-lab"','id="energy-future"','href="#energy-lab"','Reset scenario','name="email"','name="message"','/industries/energy.webp','href="/industries/retail"','href="/industries/manufacturing"','href="/technology/digital-twins"','href="/technology/edge-computing"'])assert.ok(html.includes(token),token);
for(const route of ["/industries","/search?q=energy","/sitemap"])assert.ok((await(await get(route)).text()).includes('href="/industries/energy"'),route);
assert.ok((await(await get("/sitemap.xml")).text()).includes("/industries/energy"));
const art=await get("/industries/energy.webp");assert.equal(art.headers.get("content-type"),"image/webp");assert.deepEqual(Buffer.from(await art.arrayBuffer()),fs.readFileSync("public/industries/energy.webp"));
console.log("Energy route, artwork, inquiry, search, sitemap and related links passed.");
