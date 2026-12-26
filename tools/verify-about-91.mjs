import assert from "node:assert/strict";
import fs from "node:fs";
import ts from "typescript";
const {outputText}=ts.transpileModule(fs.readFileSync("src/experiences/company/about/stages.ts","utf8"),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}});
const m={};new Function("exports",outputText)(m);
assert.deepEqual(m.stages.map(s=>s.name),["Understand","Design","Deliver","Evolve"]);
for(const stage of m.stages){assert.equal(stage.outputs.length,3);assert.equal(new Set(stage.outputs).size,3);}
if(!process.argv[2])process.exit(0);
async function get(path){const r=await fetch(new URL(path,process.argv[2]),{redirect:"manual"});assert.equal(r.status,200,path);return r;}
const html=await(await get("/company/about")).text();
for(const token of ['About BiTFORGE | BiTFORGE','id="identity"','id="approach"','id="about-stage-panel"','href="#identity"','Expected deliverables','aria-pressed="true"','/company/about.webp','2036'])assert.ok(html.includes(token),token);
for(const route of ["/company","/company/our-story","/company/mission-vision","/services/network-infrastructure","/services/software-engineering","/services/managed-services","/technology/artificial-intelligence","/technology/cybersecurity","/solutions/infrastructure-modernization","/contact/contact-us"]){assert.ok(html.includes('href="'+route+'"'),route);await get(route);}
for(const route of ["/company","/sitemap","/search?q=about"])assert.ok((await(await get(route)).text()).includes('href="/company/about"'),route);
assert.ok((await(await get("/sitemap.xml")).text()).includes("/company/about"));
const art=await get("/company/about.webp");assert.equal(art.headers.get("content-type"),"image/webp");assert.deepEqual(Buffer.from(await art.arrayBuffer()),fs.readFileSync("public/company/about.webp"));
console.log("About page, delivery approach, artwork, ten related destinations, search and sitemap passed.");
