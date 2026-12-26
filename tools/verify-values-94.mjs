import assert from "node:assert/strict";
import fs from "node:fs";
import ts from "typescript";
const {outputText}=ts.transpileModule(fs.readFileSync("src/experiences/company/values/values.ts","utf8"),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}});
const m={};new Function("exports",outputText)(m);
assert.deepEqual(m.values.map(v=>v.id),["precision","integrity","innovation","resilience","collaboration","learning"]);
assert.equal(new Set(m.values.map(v=>v.scenario)).size,6);
assert.equal(new Set(m.values.map(v=>v.decision)).size,6);
for(const v of m.values){assert.ok(v.practice&&v.why&&v.description);assert.match(v.color,/^#[a-f0-9]{6}$/i);}
if(!process.argv[2])process.exit(0);
async function get(path){const r=await fetch(new URL(path,process.argv[2]),{redirect:"manual"});assert.equal(r.status,200,path);return r;}
const html=await(await get("/company/values")).text();
for(const token of ['Our Values | BiTFORGE','id="principles"','href="#principles"','id="val-panel"','aria-pressed="true"','Illustrative scenario','Value-led response','A culture for 2036','/company/values.webp'])assert.ok(html.includes(token),token);
for(const v of m.values)assert.ok(html.includes(v.name),v.name);
for(const route of ["/company","/company/about","/company/mission-vision","/company/leadership","/technology/artificial-intelligence","/technology/cybersecurity","/careers/learning-programs","/contact/contact-us"]){assert.ok(html.includes('href="'+route+'"'),route);await get(route);}
for(const route of ["/company","/company/mission-vision","/sitemap","/search?q=values"])assert.ok((await(await get(route)).text()).includes('href="/company/values"'),route);
assert.ok((await(await get("/sitemap.xml")).text()).includes("/company/values"));
const art=await get("/company/values.webp");assert.equal(art.headers.get("content-type"),"image/webp");assert.deepEqual(Buffer.from(await art.arrayBuffer()),fs.readFileSync("public/company/values.webp"));
console.log("Our Values, six illustrative decisions, eight linked destinations, artwork, search and sitemap passed.");
