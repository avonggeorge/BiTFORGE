import assert from "node:assert/strict";
import fs from "node:fs";
import ts from "typescript";
const {outputText}=ts.transpileModule(fs.readFileSync("src/experiences/technology/cloud/recovery.ts","utf8"),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2020}});
const model={};
new Function("exports",outputText)(model);
const {simulate,designs,demands,times,defaults}=model;
assert.deepEqual(defaults,{design:"warm",demand:160,time:0});
const expected={backup:[30,17,200,0,"12:00"],warm:[8,2,100,1,"12:15"],sync:[2,0,200,2,"12:17"]};
let count=0;
for(const {id} of designs) for(const demand of demands) for(const time of times){
 const [restart,gap,restored,reserve,copy]=expected[id];
 const r=simulate(id,demand,time);
 const failed=time>=0,recovered=failed&&time>=restart,capacity=!failed?200:recovered?restored:0;
 assert.equal(r.failed,failed);assert.equal(r.recovered,recovered);
 assert.equal(r.plan.recovery,restart);assert.equal(r.plan.lag,gap);
 assert.equal(r.capacity,capacity);assert.equal(r.served,Math.min(capacity,demand));
 assert.equal(r.unserved,Math.max(0,demand-capacity));assert.equal(r.lost,failed?gap*4:0);
 assert.equal(r.running,!failed?2+reserve:recovered?restored/100:reserve);
 assert.equal(r.copyTime,copy);
 count++;
}
assert.equal(count,63);
console.log("63 recovery design, demand and timeline combinations passed.");
if(!process.argv[2]) process.exit(0);
async function get(path){
 const res=await fetch(new URL(path,process.argv[2]),{redirect:"manual"});
 assert.equal(res.status,200,path);return res;
}
const route="/technology/cloud-computing",artwork=route+".webp";
const html=(await (await get(route)).text()).replaceAll("<!-- -->","");
for(const token of ["Cloud Computing | BiTFORGE","Recover from a site outage","Backup &amp; restore","Warm standby","Synchronous standby","Service interrupted","Records missing from copy",'href="#method"','id="method"','id="recovery"','href="#recovery"','name="email"','name="message"',artwork]) assert.ok(html.includes(token),"Missing "+token);
for(const path of ["/technology","/technology/generative-ai","/technology/cybersecurity","/services/cloud-infrastructure","/products/bitcloud"]){assert.ok(html.includes('href="'+path+'"'),path);await get(path);}
for(const path of ["/search?q=cloud","/sitemap","/technology","/technology/generative-ai"]){const page=await (await get(path)).text();assert.ok(page.includes('href="'+route+'"'),path);}
assert.ok((await (await get("/sitemap.xml")).text()).includes(route));
const art=await get(artwork);
assert.equal(art.headers.get("content-type"),"image/webp");assert.deepEqual(Buffer.from(await art.arrayBuffer()),fs.readFileSync("public"+artwork));
console.log("Cloud Computing, artwork, enquiry markup, related routes, search and sitemaps passed.");
