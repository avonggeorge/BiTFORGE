import assert from "node:assert/strict";
import fs from "node:fs";
import ts from "typescript";
const {outputText}=ts.transpileModule(fs.readFileSync("src/experiences/technology/cyber/policy.ts","utf8"),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2020}});
const model={};
new Function("exports",outputText)(model);
const {roles,resources,defaults,evaluate,inspect}=model;
assert.deepEqual(defaults,{policy:{segment:true,roleAccess:false,verify:false},verified:true,role:"staff",resource:"console"});
let n=0;
for(let mask=0;mask<8;mask++) for(const verified of [true,false]){
 const policy={segment:!!(mask&1),roleAccess:!!(mask&2),verify:!!(mask&4)};
 let excess=0,matched=0;
 for(const role of roles) for(const resource of resources){
  const privateResource=["records","console"].includes(resource.id);
  const validRole=resource.id==="records"?role.id==="staff":resource.id==="console"?role.id==="admin":true;
  const expected=!privateResource||validRole&&verified;
  const blocked=[policy.segment&&privateResource&&role.id==="guest",policy.roleAccess&&!validRole,policy.verify&&privateResource&&!verified];
  const allowed=!blocked.includes(true);
  const r=evaluate(policy,role.id,resource.id,verified);
  assert.equal(r.allowed,allowed);
  assert.equal(r.target,expected);
  assert.deepEqual(r.rules.map(x=>x.blocked),blocked);
  assert.equal(r.outcome,allowed===expected?"match":allowed?"excess":"disrupted");
  if(allowed&&!expected) excess++;
  if(allowed===expected) matched++;
  if(!privateResource) assert.ok(r.allowed);
  n++;
 }
 const stats=inspect(policy,verified);
 assert.equal(stats.cells.length,12);assert.equal(stats.excess,excess);assert.equal(stats.matched,matched);assert.equal(stats.disrupted,0);
 if(mask===7) assert.equal(excess,0);
}
assert.equal(n,192);
assert.equal(inspect(defaults.policy,true).excess,2);
assert.equal(inspect(defaults.policy,false).excess,4);
console.log("192 access decisions across 16 control/session configurations passed.");
if(!process.argv[2]) process.exit(0);
async function get(path){const res=await fetch(new URL(path,process.argv[2]),{redirect:"manual"});assert.equal(res.status,200,path);return res;}
const route="/technology/cybersecurity",artwork=route+".webp";
const html=(await (await get(route)).text()).replaceAll("<!-- -->","");
for(const token of ["Cybersecurity | BiTFORGE","Who should get through?","Separate guest traffic","Enforce resource roles","Require verified sessions","Access matrix","Excess permissions",'href="#method"','id="method"','id="policy"','href="#policy"','name="email"','name="message"',artwork]) assert.ok(html.includes(token),"Missing "+token);
for(const path of ["/technology","/technology/cloud-computing","/technology/edge-computing","/services/cybersecurity","/products/bitvault"]){assert.ok(html.includes('href="'+path+'"'),path);await get(path);}
for(const path of ["/search?q=cybersecurity","/sitemap","/technology","/technology/cloud-computing"]){const page=await (await get(path)).text();assert.ok(page.includes('href="'+route+'"'),path);}
assert.ok((await (await get("/sitemap.xml")).text()).includes(route));
const art=await get(artwork);
assert.equal(art.headers.get("content-type"),"image/webp");assert.deepEqual(Buffer.from(await art.arrayBuffer()),fs.readFileSync("public"+artwork));
console.log("Cybersecurity technology, artwork, enquiry markup, related routes, search and sitemaps passed.");
