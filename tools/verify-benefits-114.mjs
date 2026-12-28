import assert from "node:assert/strict";
import fs from "node:fs";
import ts from "typescript";
const {outputText}=ts.transpileModule(fs.readFileSync("src/experiences/careers/benefits.ts","utf8"),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}});
const m={};new Function("exports",outputText)(m);
assert.equal(m.benefitAreas.length,6);assert.equal(m.MAX_PRIORITIES,3);
const ids=m.benefitAreas.map(a=>a.id),questions=new Set();
assert.equal(new Set(ids).size,6);
for(const a of m.benefitAreas){assert.equal(a.concepts.length,3);assert.equal(a.questions.length,2);assert.ok(a.title&&a.subtitle);a.questions.forEach(q=>questions.add(q));}
assert.equal(questions.size,12);
const states=[[]];for(let len=0;len<3;len++)for(const state of states.filter(s=>s.length===len))for(const id of ids.filter(id=>!state.includes(id)))states.push([...state,id]);
assert.equal(states.length,157);let transitions=0;
for(const s of states){assert.deepEqual(m.selectedAreas(s).map(a=>a.id),s);const t=m.discussionText(s);assert.ok(t.includes("not approved employment benefits"));assert.ok(t.includes("Selected topics: "+s.length+" of 3"));assert.equal((t.match(/^- /gm)||[]).length,s.length*2);for(const a of m.selectedAreas(s))for(const q of a.questions)assert.ok(t.includes(q));
 for(const id of ids){const expected=s.includes(id)?s.filter(x=>x!==id):s.length===3?s:[...s,id];assert.deepEqual(m.togglePriority(s,id),expected);transitions++;}
 assert.deepEqual(m.togglePriority(s,"unknown"),s);}
assert.deepEqual(m.selectedAreas(["unknown",ids[0],ids[0],ids[1],ids[2],ids[3]]).map(a=>a.id),ids.slice(0,3));
console.log("Six themes, twelve questions, "+states.length+" ordered guide states and "+transitions+" toggle transitions passed.");
if(process.argv[2]){
 const base=process.argv[2];async function page(path){const r=await fetch(base+path);assert.equal(r.status,200,path);return r.text();}
 const index=await page("/careers/benefits");for(const t of ["Benefits | BiTFORGE","Beyond the Paycheck","Employment terms are not yet published.","What matters to you?","Download discussion guide","/careers/benefits.webp","/careers/open-positions","/careers#career-interest","/careers/culture","/careers/life-at-bitforge"])assert.ok(index.includes(t),t);
 for(const a of m.benefitAreas)assert.ok(index.includes(a.title.replaceAll("&","&amp;")),a.title);
 const img=await fetch(base+"/careers/benefits.webp");assert.equal(img.status,200);assert.equal(img.headers.get("content-type"),"image/webp");assert.deepEqual(Buffer.from(await img.arrayBuffer()),fs.readFileSync("public/careers/benefits.webp"));
 for(const path of ["/careers","/careers/open-positions","/careers/culture","/careers/life-at-bitforge","/careers/internship"])await page(path);
 for(const path of ["/sitemap","/sitemap.xml","/search?q=Beyond%20the%20Paycheck"])assert.ok((await page(path)).includes("/careers/benefits"),path);
 console.log("Benefits route, proposed themes, artwork, links, search and sitemaps passed.");
}
