import assert from "node:assert/strict";
import fs from "node:fs";
import ts from "typescript";
const {outputText}=ts.transpileModule(fs.readFileSync("src/experiences/careers/life.ts","utf8"),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}});
const m={};new Function("exports",outputText)(m);
const stops=m.dayStops,ids=stops.map(s=>s.id);
assert.equal(stops.length,5);assert.equal(new Set(ids).size,5);assert.equal(new Set(stops.map(s=>s.image)).size,5);
for(const s of stops){assert.ok(fs.existsSync("public"+s.image),s.image);assert.equal(s.moments.length,3);assert.ok(s.practice&&s.story&&s.alt&&s.related.href);}
assert.deepEqual(stops.map(s=>s.time),stops.map(s=>s.time).sort());
for(const i of [-1,5,NaN,0.1,Infinity])assert.equal(m.getStop(i),null);
let transitions=0;
for(let bits=0;bits<32;bits++){
 const selected=ids.filter((_,i)=>bits&(1<<i));
 assert.deepEqual(m.normalizeVisited([...selected].reverse().concat(selected,"invalid")),selected);
 for(let n=0;n<stops.length;n++){const expected=ids.filter(id=>selected.includes(id)||id===ids[n]);assert.deepEqual(m.visitStop(selected,n),expected);transitions++;}
 const t=m.journeyText(selected);assert.ok(t.includes("Fictional 2036"));assert.ok(t.includes("Explored "+selected.length+" of 5 moments"));assert.equal((t.match(/\[explored\]/g)||[]).length,selected.length);
 for(const s of stops){assert.ok(t.includes(s.title));assert.ok(t.includes(s.practice));assert.ok(t.includes(s.related.href));}
}
console.log("Five distinct moments, 32 exploration states, "+transitions+" transitions and narrative exports passed.");
if(process.argv[2]){
 const base=process.argv[2];async function page(path){const r=await fetch(base+path);assert.equal(r.status,200,path);return r.text();}
 const index=await page("/careers/life-at-bitforge");for(const token of ["Life at BiTFORGE | BiTFORGE","A day in","Step inside tomorrow.","fictional vision","Download the day","/careers/life-at-bitforge.webp","/careers/benefits","/careers/culture","/careers/learning-programs","/innovation-lab","/careers/open-positions"])assert.ok(index.includes(token),token);
 for(const s of stops){assert.ok(index.includes(s.title.replaceAll("&","&amp;")),s.title);await page(s.related.href);const asset=await fetch(base+s.image);assert.equal(asset.status,200,s.image);assert.equal(asset.headers.get("content-type"),"image/webp");assert.deepEqual(Buffer.from(await asset.arrayBuffer()),fs.readFileSync("public"+s.image));}
 const hero=await fetch(base+"/careers/life-at-bitforge.webp");assert.equal(hero.status,200);assert.deepEqual(Buffer.from(await hero.arrayBuffer()),fs.readFileSync("public/careers/life-at-bitforge.webp"));
 for(const path of ["/sitemap","/sitemap.xml","/search?q=A%20Day%20in%20Tomorrow"])assert.ok((await page(path)).includes("/careers/life-at-bitforge"),path);
 console.log("Life route, five images, relevant links, hero bytes, search and sitemaps passed.");
}
