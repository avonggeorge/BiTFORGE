import assert from "node:assert/strict";
import fs from "node:fs";
import ts from "typescript";
const {outputText}=ts.transpileModule(fs.readFileSync("src/experiences/careers/paths.ts","utf8"),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}});
const m={};new Function("exports",outputText)(m);
assert.equal(m.disciplines.length,6);assert.equal(m.stages.length,3);
assert.equal(new Set(m.disciplines.map(d=>d.id)).size,6);
assert.equal(m.careerPages.length,6);
const titles=new Set();
for(const d of m.disciplines){
 assert.equal(d.skills.length,3);assert.ok(fs.existsSync("public"+d.image));assert.ok(d.related.startsWith("/"));
 for(const s of m.stages){
  const p=m.preparationPlan(d.id,s);assert.equal(p.discipline,d);assert.equal(p.stage,s);assert.equal(p.step,d.steps[s]);assert.equal(p.learning,s==="Starting out"?"/careers/internship":"/careers/learning-programs");
  assert.ok(p.step.project&&p.step.deliverable&&p.step.focus);titles.add(p.step.project);
  const text=m.planText(d.id,s);for(const token of [d.title,s,p.step.project,p.step.deliverable,p.step.focus,p.learning,"Not a vacancy","/careers/open-positions"])assert.ok(text.includes(token),token);
 }
}
assert.equal(titles.size,18);assert.equal(m.preparationPlan("no-such-discipline",m.stages[0]),null);assert.equal(m.planText("no-such-discipline",m.stages[0]),null);assert.equal(m.preparationPlan("network","wrong-stage"),null);
console.log("18 distinct career plans, skills, deliverables, stage-specific links, invalid inputs and plan text passed.");
if(process.argv[2]){
 const base=process.argv[2];async function page(path){const r=await fetch(base+path);assert.equal(r.status,200,path);return r.text();}
 const index=await page("/careers"),sm=await page("/sitemap.xml"),html=await page("/sitemap");
 for(const t of ["Careers | BiTFORGE","id=\"pathways\"","No verified vacancies currently published","not an approved training programme","Send an inquiry","This is not a job application","Career pathway explorer","Download preparation plan","/careers/overview.webp"])assert.ok(index.includes(t),t);
 const hero=await fetch(base+"/careers/overview.webp");assert.equal(hero.status,200);assert.equal(hero.headers.get("content-type"),"image/webp");assert.deepEqual(Buffer.from(await hero.arrayBuffer()),fs.readFileSync("public/careers/overview.webp"));
 for(const p of m.careerPages){const path=m.careerPath(p.slug);assert.ok(index.includes('href="'+path+'"'));assert.ok(sm.includes(path));assert.ok(html.includes(path));await page(path);}
 for(const d of m.disciplines){assert.ok(index.includes(d.title.replace(/&/g,"&amp;")));assert.equal((await fetch(base+d.image)).status,200);await page(d.related);}
 for(const path of ["/company/mission-vision","/company/values","/privacy-policy","/resources"]) {assert.ok(index.includes('href="'+path+'"'));await page(path);}
 assert.ok((await page("/search?q=career%20pathways")).includes('href="/careers"'));
 console.log("Careers route, six destinations, technology and company links, artwork, search, sitemaps and truthful inquiry disclosure passed.");
}
