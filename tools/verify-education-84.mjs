import assert from "node:assert/strict";
import fs from "node:fs";
import ts from "typescript";
const {outputText}=ts.transpileModule(fs.readFileSync("src/experiences/industries/education/learning.ts","utf8"),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}});
const model={};new Function("exports",outputText)(model);
const {lessons,areaUnits,areaRatio,response,advance}=model;
let math=0,paths=0;
for(const [i,l] of lessons.entries()){
 for(let r=1;r<=8;r++){
  assert.equal(areaUnits(r),r*r);
  assert.equal(areaRatio(r,l.base),r*r/(l.base*l.base));
  math++;
 }
 for(const value of [null,...l.choices]){
  const result=response(l,value);
  assert.equal(result,value===null?"unanswered":value===l.answer?"correct":"retry");
  assert.equal(advance(i,result),result==="correct"?i+1:i);
  paths++;
 }
 if(i<2)assert.equal(areaRatio(l.target,l.base),l.answer);
 else assert.equal(areaRatio(l.answer,l.base),4);
}
console.log(math+" geometry checks and "+paths+" learning progression cases passed.");
if(!process.argv[2])process.exit(0);
async function get(path){const r=await fetch(new URL(path,process.argv[2]),{redirect:"manual"});assert.equal(r.status,200,path);return r;}
const html=await(await get("/industries/education")).text();
for(const token of ['Education | BiTFORGE','id="learning-lab"','id="edu-future"','href="#learning-lab"','Check answer','Show hint','Next challenge','name="email"','name="message"','/industries/education.webp','href="/industries/government"','href="/industries/telecommunications"','href="/technology/artificial-intelligence"','href="/technology/digital-twins"']) assert.ok(html.includes(token),token);
for(const route of ["/industries","/search?q=education","/sitemap"]) assert.ok((await(await get(route)).text()).includes('href="/industries/education"'),route);
assert.ok((await(await get("/sitemap.xml")).text()).includes("/industries/education"));
const art=await get("/industries/education.webp");
assert.equal(art.headers.get("content-type"),"image/webp");assert.deepEqual(Buffer.from(await art.arrayBuffer()),fs.readFileSync("public/industries/education.webp"));
console.log("Education route, artwork, related links, search, sitemap and inquiry markup passed.");
