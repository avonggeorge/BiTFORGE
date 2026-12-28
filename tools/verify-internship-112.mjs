import assert from "node:assert/strict";
import fs from "node:fs";
import ts from "typescript";
const {outputText}=ts.transpileModule(fs.readFileSync("src/experiences/careers/internships.ts","utf8"),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}});
const m={};new Function("exports",outputText)(m);
assert.equal(m.labTracks.length,6);
assert.equal(new Set(m.labTracks.map(t=>t.id)).size,6);
assert.deepEqual(m.milestones,["Explore","Prototype","Verify","Present"]);
let checks=0;const titles=new Set(),artifacts=new Set();
for(const t of m.labTracks){
 assert.equal(m.getTrack(t.id),t);assert.equal(t.steps.length,4);assert.ok(fs.existsSync("public"+t.image));assert.ok(t.related.startsWith("/careers/open-positions/role-profiles/"));
 for(const s of t.steps){assert.ok(s.title&&s.task&&s.artifact);titles.add(s.title);artifacts.add(s.artifact);}
 for(let bits=0;bits<16;bits++){
  const selected=[0,1,2,3].filter(i=>bits&(1<<i));
  assert.deepEqual(m.completedSteps(t,[...selected,...selected,-1,4,NaN]),selected);
  const text=m.labPlanText(t,selected);assert.ok(text.includes("Not an approved internship"));assert.ok(text.includes("Self-marked milestones: "+selected.length+" of 4"));assert.equal((text.match(/\[self-marked complete\]/g)||[]).length,selected.length);
  for(const s of t.steps){assert.ok(text.includes(s.task));assert.ok(text.includes(s.artifact));}
  checks++;
 }
}
assert.equal(titles.size,24);assert.equal(artifacts.size,24);assert.equal(m.getTrack("unknown"),undefined);
console.log("24 lab milestones, 24 evidence artifacts and "+checks+" completion/export states verified.");
if(process.argv[2]){
 const base=process.argv[2];async function page(path){const r=await fetch(base+path);assert.equal(r.status,200,path);return r.text();}
 const index=await page("/careers/internship");
 for(const token of ["Internship Program | BiTFORGE","No confirmed internship intake.","The Future Engineers Program","Download self-study plan","Self-assessed progress","/careers/future-engineers.webp","/careers#career-interest","/careers/culture","/careers/learning-programs","Check program status","Is the internship paid?"])assert.ok(index.includes(token),token);
 for(const t of m.labTracks){assert.ok(index.includes(t.title.replaceAll("&","&amp;")));await page(t.related);assert.equal((await fetch(base+t.image)).status,200);}
 const hero=await fetch(base+"/careers/future-engineers.webp");assert.equal(hero.headers.get("content-type"),"image/webp");assert.deepEqual(Buffer.from(await hero.arrayBuffer()),fs.readFileSync("public/careers/future-engineers.webp"));
 for(const path of ["/careers","/careers/open-positions","/careers/culture","/careers/learning-programs"])await page(path);
 for(const path of ["/sitemap","/sitemap.xml","/search?q=Future%20Engineers"])assert.ok((await page(path)).includes("/careers/internship"),path);
 console.log("Internship route, related profile destinations, artwork, search, FAQs and sitemap integration passed.");
}
