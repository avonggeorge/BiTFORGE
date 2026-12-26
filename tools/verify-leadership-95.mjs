import assert from "node:assert/strict";
import fs from "node:fs";
import ts from "typescript";
const {outputText}=ts.transpileModule(fs.readFileSync("src/experiences/company/leadership/model.ts","utf8"),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}});
const m={};new Function("exports",outputText)(m);
assert.deepEqual(m.responsibilities.map(r=>r.id),["strategy","engineering","operations","trust","collaboration"]);
for(const r of m.responsibilities){assert.equal(r.accountabilities.length,3);assert.equal(new Set(r.accountabilities).size,3);}
if(!process.argv[2])process.exit(0);
async function get(path){const r=await fetch(new URL(path,process.argv[2]),{redirect:"manual"});assert.equal(r.status,200,path);return r;}
const html=await(await get("/company/leadership")).text();
for(const token of ['Leadership | BiTFORGE','George Avong','id="perspective"','href="#perspective"','id="leadership-model"','href="#leadership-model"','id="lead-detail"','aria-pressed="true"','Proposed accountabilities','not appointed executive positions','/company/leadership.webp'])assert.ok(html.includes(token),token);
for(const route of ["/company","/company/our-story","/company/about","/company/mission-vision","/company/values","/company/partnerships","/careers/learning-programs","/contact/contact-us"]){assert.ok(html.includes('href="'+route+'"'),route);await get(route);}
for(const route of ["/company","/company/values","/sitemap","/search?q=leadership"])assert.ok((await(await get(route)).text()).includes('href="/company/leadership"'),route);
assert.ok((await(await get("/sitemap.xml")).text()).includes("/company/leadership"));
const art=await get("/company/leadership.webp");assert.equal(art.headers.get("content-type"),"image/webp");assert.deepEqual(Buffer.from(await art.arrayBuffer()),fs.readFileSync("public/company/leadership.webp"));
console.log("Leadership profile, five proposed responsibility areas, eight linked destinations, artwork, search and sitemap passed.");
