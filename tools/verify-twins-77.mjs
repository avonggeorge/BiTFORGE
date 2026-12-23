import assert from "node:assert/strict";
import fs from "node:fs";
import ts from "typescript";
const {outputText}=ts.transpileModule(fs.readFileSync("src/experiences/technology/twins/twin.ts","utf8"),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2020}});
const model={};new Function("exports",outputText)(model);
const {observations,hypotheses,defaults,predict,compare,formatValue}=model;
const observed={normal:[true,true,5,5],"building-b":[true,true,5,0],"single-ap":[true,true,5,4],wan:[true,false,5,5],gateway:[false,false,0,0],mixed:[true,true,4,3]};
const expected={healthy:observed.normal,"b-power":observed["building-b"],"b-uplink":observed["building-b"],"b-ap":observed["single-ap"],wan:observed.wan,gateway:observed.gateway};
const candidates={normal:["healthy"],"building-b":["b-power","b-uplink"],"single-ap":["b-ap"],wan:["wan"],gateway:["gateway"],mixed:[]};
assert.deepEqual(defaults,{observation:"building-b",hypothesis:"b-power"});
let n=0;
for(const o of observations)for(const h of hypotheses){
 const r=compare(o.id,h.id);
 const a=observed[o.id],b=expected[h.id];
 assert.deepEqual(Object.values(r.selected.values),a);assert.deepEqual(Object.values(predict(h.id)),b);
 assert.deepEqual(r.rows.map(row=>row.match),a.map((v,i)=>v===b[i]));
 assert.equal(r.matched,a.filter((v,i)=>v===b[i]).length);
 assert.deepEqual(r.exact.map(item=>item.id),candidates[o.id]);
 n++;
}
assert.equal(n,36);assert.equal(formatValue(false),"No response");assert.equal(formatValue(4),"4 / 5");
console.log("36 observation/hypothesis combinations and matching-candidate sets passed.");
if(!process.argv[2]) process.exit(0);
async function get(path){const res=await fetch(new URL(path,process.argv[2]),{redirect:"manual"});assert.equal(res.status,200,path);return res;}
const route="/technology/digital-twins",artwork=route+".webp";
const html=(await (await get(route)).text()).replaceAll("<!-- -->","");
for(const token of ["Digital Twins | BiTFORGE","Can the model explain the fault?","Building B silent","Switch B power loss","Switch B uplink loss","Telemetry comparison","Multiple hypotheses fit the same telemetry",'href="#method"','id="method"','id="twin"','href="#twin"','name="email"','name="message"',artwork])assert.ok(html.includes(token),"Missing "+token);
for(const path of ["/technology","/technology/edge-computing","/technology/quantum-research","/solutions/smart-cities","/services/managed-services"]){assert.ok(html.includes('href="'+path+'"'),path);await get(path);}
for(const path of ["/search?q=digital%20twins","/sitemap","/technology","/technology/edge-computing"]){const page=await (await get(path)).text();assert.ok(page.includes('href="'+route+'"'),path);}
assert.ok((await (await get("/sitemap.xml")).text()).includes(route));
const art=await get(artwork);assert.equal(art.headers.get("content-type"),"image/webp");assert.deepEqual(Buffer.from(await art.arrayBuffer()),fs.readFileSync("public"+artwork));
console.log("Digital Twins, artwork, enquiry markup, related routes, search and sitemaps passed.");
