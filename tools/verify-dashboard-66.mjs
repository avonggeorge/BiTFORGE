import assert from "node:assert/strict";
import fs from "node:fs";
import ts from "typescript";

function load(name,deps={}) {
  const source=fs.readFileSync("src/experiences/products/"+name+".ts","utf8");
  const {outputText}=ts.transpileModule(source,{
    compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2020},
  });
  const model={};
  new Function("exports","require",outputText)(model,key=>{
    assert.ok(Object.hasOwn(deps,key),key);
    return deps[key];
  });
  return model;
}
const {timeline,initial,snapshot,handover}=load("dashboard/snapshot",{
  "../bitvault/records":load("bitvault/records"),
  "../bitcloud/usage":load("bitcloud/usage"),
});
assert.equal(initial,4);
assert.deepEqual(timeline.map(e=>e.time),["09:08","09:14","09:17","09:23","10:05","11:20","11:36","16:05"]);
const teams=["Network lead","Network engineer","Abuja branch","Network operations","QA lead","Platform engineer","Cloud analyst","Finance"];
for (const i of [0,1,2,3,4,5,6,7,6,5,4,3,2,1,0]) {
  const view=snapshot(i);
  const {event,tickets,online,costs,open,verified}=view;
  assert.equal(online,i<3?2:3);
  assert.equal(view.sites[0].state,i<2?"Offline":i===2?"Testing":"On backup");
  assert.equal(tickets.length,i<4?1:2);
  assert.equal(verified,i<3?0:i===7?2:1);
  assert.equal(verified+open,tickets.length);
  assert.equal(tickets.at(-1).team,teams[i]);
  const entries=tickets.flatMap(t=>t.entries);
  assert.equal(entries.length,i+1);
  for (const item of entries) assert.ok(item.time<=event.time);
  const file=handover(view);
  assert.match(file,/FICTIONAL SAMPLE/);
  assert.ok(file.includes(event.time+" WAT"));
  assert.ok(file.includes("Next · "+teams[i]));
  assert.equal(file.includes("BF-1042"),i>=3);
  assert.equal(file.includes("QA-016"),i>=4);
  assert.equal(file.includes("QA-03"),i===6);
  assert.equal(file.includes("Next week forecast"),i===7);
  assert.equal(file.includes("₦48,000"),i>=4);
  if (i<4) assert.equal(costs,null);
  else {
    assert.equal(costs.billed.cost,48000);
    assert.equal(costs.baseline.cost,24000);
    if(i===7) assert.equal(costs.forecast.cost,24000);
    else assert.equal(costs.forecast,null);
  }
}
for(const bad of [-1,8,1.5,NaN,"3",null]) assert.throws(()=>snapshot(bad),RangeError);
console.log("Eight events, reverse replay, case owners, branch status, forecasts and handover files passed.");
if(!process.argv[2])process.exit(0);
async function get(path) {
  const res=await fetch(new URL(path,process.argv[2]),{redirect:"manual"});
  assert.equal(res.status,200,path);
  return res;
}
const page="/products/enterprise-dashboard";
const html=await (await get(page)).text();
for(const token of ["Enterprise Dashboard | BiTFORGE",'href="#desk"','id="desk"','href="#project"','id="project"','href="#cases"','id="cases"',
  'name="email"','name="message"','href="/products#explorer"','href="/products/integrations"','/products/enterprise-dashboard.webp',
  'Download handover', 'QA-016','NET-042', '₦48,000', ...timeline.map(t=>t.time)])
  assert.ok(html.includes(token),"Missing "+token);
for(const [product,id] of Object.entries({bitcore:"map",bitai:"analysis",bitcloud:"usage",bitflow:"workflow",bitvault:"records"})){
  const route="/products/"+product;
  const target=await (await get(route)).text();
  assert.ok(target.includes('id="'+id+'"'),route);
  if(product!=="bitcore") assert.ok(html.includes(route+"#"+id),route);
}
await get("/products/integrations");
for(const path of ["/products","/products/bitflow","/sitemap.xml","/search?q=dashboard"])
  assert.ok((await (await get(path)).text()).includes(page),path);
const art=await get(page+".webp");
assert.equal(art.headers.get("content-type"),"image/webp");
assert.deepEqual(Buffer.from(await art.arrayBuffer()),fs.readFileSync("public/products/enterprise-dashboard.webp"));
console.log("Dashboard controls, products, anchors, search, sitemap, enquiry form and artwork passed.");
