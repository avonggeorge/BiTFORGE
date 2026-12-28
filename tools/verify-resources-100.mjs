import assert from "node:assert/strict";
import fs from "node:fs";
import ts from "typescript";
const {outputText}=ts.transpileModule(fs.readFileSync("src/experiences/resources/directory.ts","utf8"),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}});
const m={};new Function("exports",outputText)(m);
const ids=m.categories.map(c=>c.id);
assert.deepEqual(ids,["blog","case-studies","documentation","events","research-papers","videos","white-papers"]);
assert.deepEqual(m.filterResources("","all").map(c=>c.id),ids);
const cases=[
 ["","learn",["blog","documentation","events","research-papers","videos"]],
 ["","evaluate",["case-studies","documentation","research-papers","white-papers"]],
 ["","connect",["events"]],
 ["  API  ","all",["documentation"]],
 ["  technical  guide  ","all",["documentation"]],
 ["research","all",["research-papers"]],
 ["webinar","connect",["events"]],
 ["webinar","evaluate",[]],
 ["xyznoresult","all",[]],
 ["software","learn",["blog"]],
 ["  ","all",ids],
 ["strategic","evaluate",["white-papers"]],
];
for(const [q,intent,expected] of cases)assert.deepEqual(m.filterResources(q,intent).map(c=>c.id),expected,`${q} / ${intent}`);
for(const intent of m.intents)for(const category of m.categories){const matches=m.filterResources(category.title,intent.id);assert.ok(matches.every(c=>intent.id==="all"||c.intent.includes(intent.id)));assert.equal(matches.some(c=>c.id===category.id),intent.id==="all"||category.intent.includes(intent.id));}
assert.equal(m.briefs.length,3);
for(const b of m.briefs){assert.equal(b.paragraphs.length,2);assert.ok(fs.existsSync("public"+b.image));}
console.log("47 filter cases, seven unique channels and three complete briefing entries passed.");
if(!process.argv[2])process.exit(0);
async function get(path){const r=await fetch(new URL(path,process.argv[2]),{redirect:"manual"});assert.equal(r.status,200,path);return r;}
const html=await(await get("/resources")).text();
for(const token of ['Resources | BiTFORGE','id="directory"','id="briefings"','id="resource-query"','aria-label="Filter by purpose"','role="status"','Read briefing','/resources/overview.webp','2036 concept','Individual publications and events appear when approved'])assert.ok(html.includes(token),token);
for(const c of m.categories){const path="/resources/"+c.id;assert.ok(html.includes('href="'+path+'"'),path);await get(path);}
for(const b of m.briefs){assert.ok(html.includes(b.title));assert.ok(html.includes('href="'+b.href+'"'),b.href);await get(b.href);assert.equal((await get(b.image)).headers.get("content-type"),"image/webp");}
for(const path of ["/company/global-presence","/company/values","/contact/contact-us","/technology"]){assert.ok(html.includes('href="'+path+'"'),path);await get(path);}
for(const path of ["/company/global-presence","/sitemap","/search?q=resources"])assert.ok((await(await get(path)).text()).includes('href="/resources"'),path);
assert.ok((await(await get("/sitemap.xml")).text()).includes("/resources"));
const asset=await get("/resources/overview.webp");assert.equal(asset.headers.get("content-type"),"image/webp");assert.deepEqual(Buffer.from(await asset.arrayBuffer()),fs.readFileSync("public/resources/overview.webp"));
console.log("Resources overview, all seven channels, briefing links, original art, search and sitemap passed.");
