import assert from "node:assert/strict";
import fs from "node:fs";
import ts from "typescript";
const {outputText}=ts.transpileModule(fs.readFileSync("src/experiences/company/partners/partners.ts","utf8"),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}});
const m={};new Function("exports",outputText)(m);
assert.deepEqual(m.partnerships.map(p=>p.id),["technology","delivery","research","enterprise","innovation"]);
for(const p of m.partnerships){assert.equal(p.opportunities.length,3);assert.equal(new Set(p.opportunities).size,3);assert.ok(m.makeBrief(p).startsWith("Partnership interest: "+p.name+"\n"));assert.equal(m.makeBrief(p).split("\n").length,7);}
if(!process.argv[2])process.exit(0);
async function get(path){const r=await fetch(new URL(path,process.argv[2]),{redirect:"manual"});assert.equal(r.status,200,path);return r;}
const html=await(await get("/company/partnerships")).text();
for(const token of ['Partnerships | BiTFORGE','id="opportunities"','href="#opportunities"','id="partner-panel"','id="partner-outline"','aria-pressed="true"','Copy outline','not announcements of existing alliances','/company/partnerships.webp'])assert.ok(html.includes(token),token);
for(const p of m.partnerships)await get(p.href);
for(const route of ["/company","/company/mission-vision","/company/leadership","/company/global-presence","/contact/partnership-inquiry","/technology"]){assert.ok(html.includes('href="'+route+'"'),route);await get(route);}
const inquiry=await(await get("/contact/partnership-inquiry")).text();assert.ok(inquiry.includes('name="message"'));assert.ok(inquiry.includes('name="email"'));
for(const route of ["/company","/company/leadership","/sitemap","/search?q=partnerships"])assert.ok((await(await get(route)).text()).includes('href="/company/partnerships"'),route);
assert.ok((await(await get("/sitemap.xml")).text()).includes("/company/partnerships"));
const art=await get("/company/partnerships.webp");assert.equal(art.headers.get("content-type"),"image/webp");assert.deepEqual(Buffer.from(await art.arrayBuffer()),fs.readFileSync("public/company/partnerships.webp"));
console.log("Partnerships, five category briefs, destination routes, existing inquiry markup, artwork, search and sitemap passed.");
