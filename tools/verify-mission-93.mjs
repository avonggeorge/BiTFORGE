import assert from "node:assert/strict";
import fs from "node:fs";
import ts from "typescript";
const {outputText}=ts.transpileModule(fs.readFileSync("src/experiences/company/vision/horizons.ts","utf8"),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}});
const m={};new Function("exports",outputText)(m);
assert.deepEqual(m.horizons.map(h=>h.id),["foundation","growth","future"]);
assert.deepEqual(m.horizons.map(h=>h.time),["Today","Toward 2031","Vision 2036"]);
for(const h of m.horizons){assert.equal(h.priorities.length,3);assert.equal(new Set(h.priorities).size,3);}
if(!process.argv[2])process.exit(0);
async function get(path){const r=await fetch(new URL(path,process.argv[2]),{redirect:"manual"});assert.equal(r.status,200,path);return r;}
const html=await(await get("/company/mission-vision")).text();
for(const token of ['Mission &amp; Vision | BiTFORGE','id="purpose"','id="horizon"','href="#purpose"','href="#horizon"','id="mv-horizon-panel"','aria-pressed="true"','Toward 2031','Vision 2036','/company/mission-vision.webp'])assert.ok(html.includes(token),token);
for(const route of ["/company","/company/our-story","/company/values","/services","/solutions","/technology","/industries","/contact/contact-us"]){assert.ok(html.includes('href="'+route+'"'),route);await get(route);}
for(const route of ["/company","/company/our-story","/sitemap","/search?q=mission"])assert.ok((await(await get(route)).text()).includes('href="/company/mission-vision"'),route);
assert.ok((await(await get("/sitemap.xml")).text()).includes("/company/mission-vision"));
const art=await get("/company/mission-vision.webp");assert.equal(art.headers.get("content-type"),"image/webp");assert.deepEqual(Buffer.from(await art.arrayBuffer()),fs.readFileSync("public/company/mission-vision.webp"));
console.log("Mission & vision, three aspiration horizons, eight linked destinations, artwork, search and sitemap passed.");
