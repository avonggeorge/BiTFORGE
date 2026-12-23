import assert from "node:assert/strict";
import fs from "node:fs";
import ts from "typescript";
const {outputText}=ts.transpileModule(fs.readFileSync("src/experiences/technology/edge/latency.ts","utf8"),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2020}});
const model={};
new Function("exports",outputText)(model);
const {links,loads,architectures,simulate,compare,defaults}=model;
assert.deepEqual(defaults,{link:"slow",load:120,architecture:"hybrid"});
let n=0;
for(const {id:link} of links) for(const load of loads){
 const latency=link==="healthy"?65:link==="slow"?210:null;
 const outcomes=compare(link,load);
 assert.equal(outcomes.length,3);
 for(const {id} of architectures){
  const local=id==="cloud"?0:load>80?80:load;
  const remote=id==="edge"||latency===null?0:load-local;
  const served=local+remote;
  const late=latency===210?remote:0;
  const expected={local,remote,served,onTime:served-late,late,unserved:load-served,mean:served?Math.round((local*20+remote*(latency??0))/served):null,cloudLatency:latency};
  assert.deepEqual(simulate(id,link,load),expected);
  const r=outcomes.find(a=>a.id===id);
  for(const [k,v] of Object.entries(expected)) assert.equal(r[k],v);
  assert.equal(r.onTime+r.late+r.unserved,load);
  n++;
 }
}
assert.equal(n,27);
assert.deepEqual(simulate("hybrid","slow",120),{local:80,remote:40,served:120,onTime:80,late:40,unserved:0,mean:83,cloudLatency:210});
console.log("27 architecture, demand and WAN states passed.");
if(!process.argv[2]) process.exit(0);
async function get(path){const res=await fetch(new URL(path,process.argv[2]),{redirect:"manual"});assert.equal(res.status,200,path);return res;}
const route="/technology/edge-computing",artwork=route+".webp";
const html=(await (await get(route)).text()).replaceAll("<!-- -->","");
for(const token of ["Edge Computing | BiTFORGE","Where should the processing happen?","Congested WAN","WAN offline","Hybrid","Mean latency, served","Unserved events",'href="#method"','id="method"','id="latency"','href="#latency"','name="email"','name="message"',artwork]) assert.ok(html.includes(token),"Missing "+token);
for(const path of ["/technology","/technology/cybersecurity","/technology/digital-twins","/services/cloud-infrastructure","/solutions/industry-4-0"]){assert.ok(html.includes('href="'+path+'"'),path);await get(path);}
for(const path of ["/search?q=edge","/sitemap","/technology","/technology/cybersecurity"]){const page=await (await get(path)).text();assert.ok(page.includes('href="'+route+'"'),path);}
assert.ok((await (await get("/sitemap.xml")).text()).includes(route));
const art=await get(artwork);
assert.equal(art.headers.get("content-type"),"image/webp");assert.deepEqual(Buffer.from(await art.arrayBuffer()),fs.readFileSync("public"+artwork));
console.log("Edge Computing, artwork, enquiry markup, related routes, search and sitemaps passed.");
