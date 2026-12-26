import assert from "node:assert/strict";
import fs from "node:fs";
import ts from "typescript";
const {outputText}=ts.transpileModule(fs.readFileSync("src/experiences/company/story/story.ts","utf8"),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}});
const m={};new Function("exports",outputText)(m);
assert.deepEqual(m.chapters.map(c=>c.id),["foundation","responsibility","creation","convergence"]);
assert.equal(new Set(m.chapters.map(c=>c.link)).size,4);
if(!process.argv[2])process.exit(0);
async function get(path){const r=await fetch(new URL(path,process.argv[2]),{redirect:"manual"});assert.equal(r.status,200,path);return r;}
const html=await(await get("/company/our-story")).text();
for(const token of ['Our Story | BiTFORGE','id="journey"','href="#journey"','aria-current="location"','Behind the name','2036','/company/story.webp','Concept illustration'])assert.ok(html.includes(token),token);
for(const c of m.chapters){assert.ok(html.includes('id="'+c.id+'"'),c.id);assert.ok(html.includes('href="#'+c.id+'"'),c.id);assert.ok(html.includes('href="'+c.link+'"'),c.link);await get(c.link);}
for(const route of ["/company","/company/mission-vision","/contact/contact-us"]){assert.ok(html.includes('href="'+route+'"'),route);await get(route);}
for(const route of ["/company","/company/about","/sitemap","/search?q=our%20story"])assert.ok((await(await get(route)).text()).includes('href="/company/our-story"'),route);
assert.ok((await(await get("/sitemap.xml")).text()).includes("/company/our-story"));
const art=await get("/company/story.webp");assert.equal(art.headers.get("content-type"),"image/webp");assert.deepEqual(Buffer.from(await art.arrayBuffer()),fs.readFileSync("public/company/story.webp"));
console.log("Our Story, chapter anchors, seven related destinations, artwork, search and sitemap passed.");
