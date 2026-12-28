import assert from "node:assert/strict";
import fs from "node:fs";
import ts from "typescript";
const {outputText}=ts.transpileModule(fs.readFileSync("src/experiences/careers/culture.ts","utf8"),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}});
const m={};new Function("exports",outputText)(m);
assert.equal(m.principles.length,6);assert.equal(new Set(m.principles.map(p=>p.title)).size,6);assert.equal(m.scenarios.length,4);assert.equal(new Set(m.scenarios.map(s=>s.id)).size,4);
const labels=new Set(),feedback=new Set();
for(const s of m.scenarios){assert.equal(s.choices.length,3);assert.ok(s.context&&s.practice&&s.principle);for(const [i,d] of s.choices.entries()){assert.equal(m.getDecision(s,i),d);labels.add(d.label);feedback.add(d.feedback);assert.ok(d.consideration);}
assert.ok(m.getDecision(s,s.recommended));for(const n of [-1,3,NaN,0.5,"1",null,undefined])assert.equal(m.getDecision(s,n),null);}
assert.equal(labels.size,12);assert.equal(feedback.size,12);
let states=0;
for(let i=0;i<256;i++){let n=i;const a={};for(const s of m.scenarios){const digit=n%4;n=Math.floor(n/4);if(digit)a[s.id]=digit-1;}
const count=Object.keys(a).length;assert.equal(m.reviewedCount(a),count);const t=m.decisionRecord(a);assert.ok(t.includes("Reviewed "+count+" of 4 scenarios."));assert.ok(t.includes("not an employment assessment"));assert.equal((t.match(/Your choice:/g)||[]).length,count);assert.equal((t.match(/Not yet reviewed/g)||[]).length,4-count);
for(const s of m.scenarios){if(s.id in a){const d=s.choices[a[s.id]];for(const token of [d.label,d.feedback,d.consideration,s.practice,s.choices[s.recommended].label])assert.ok(t.includes(token),token);}}
states++;}
console.log("Six principles, 12 distinct decision responses, invalid selections and "+states+" reflection/export states passed.");
if(process.argv[2]){
 const base=process.argv[2];async function page(path){const r=await fetch(base+path);assert.equal(r.status,200,path);return r.text();}
 const index=await page("/careers/culture");for(const token of ["Culture | BiTFORGE","The DNA of BiTFORGE","Different minds.","What would you do?","Download decision record","There is no hiring score.","/careers/culture.webp","/careers/benefits","/company/values","/company/mission-vision","/careers/internship","/careers/open-positions"])assert.ok(index.includes(token),token);
 for(const s of m.scenarios)assert.ok(index.includes(s.title));
 for(const p of m.principles)assert.ok(index.includes(p.title));
 const img=await fetch(base+"/careers/culture.webp");assert.equal(img.status,200);assert.equal(img.headers.get("content-type"),"image/webp");assert.deepEqual(Buffer.from(await img.arrayBuffer()),fs.readFileSync("public/careers/culture.webp"));
 for(const path of ["/careers","/careers/benefits","/careers/internship","/careers/open-positions","/company/values","/company/mission-vision"])await page(path);
 for(const path of ["/sitemap","/sitemap.xml","/search?q=DNA%20of%20BiTFORGE"])assert.ok((await page(path)).includes("/careers/culture"));
 console.log("Culture route, six principles, lab, exact image bytes, relevant links, search and both sitemaps passed.");
}
