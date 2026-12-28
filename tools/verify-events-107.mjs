import assert from "node:assert/strict";
import fs from "node:fs";
import ts from "typescript";
const root="src/experiences/resources/events/";
const {outputText}=ts.transpileModule(fs.readFileSync(root+"events.ts","utf8"),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}});
const m={};new Function("exports","require",outputText)(m,()=>{throw Error("Unexpected import");});
assert.equal(m.events.length,6);assert.equal(new Set(m.events.map(e=>e.slug)).size,6);
assert.equal(m.planningMonths.length,3);
const counts=[6,1,2,2,1];
let cases=0;
for(const [i,f] of m.formats.entries()){
 assert.equal(m.searchEvents("",f).length,counts[i]);
 for(const day of [null,...m.events.map(e=>e.date)]){
  const expected=m.events.filter(e=>(f==="All formats"||e.format===f)&&(!day||e.date===day));
  assert.deepEqual(m.searchEvents("",f,day),expected);cases++;
  for(const q of ["AI","zero trust","cloud","software","operations","digital twin","unmatched 123","  "]){
   const terms=q.trim().toLowerCase().split(/\s+/).filter(Boolean);
   assert.deepEqual(m.searchEvents(q,f,day),expected.filter(e=>terms.every(t=>[e.title,e.topic,e.format,e.description,e.audience,...e.keywords,...e.outcomes].join(" ").toLowerCase().includes(t))));cases++;
  }
 }
}
const expectedDays=[28,31,30];
for(const [i,month] of m.planningMonths.entries()){
 const cells=m.calendarDays(month);
 assert.equal(cells.length%7,0);assert.equal(cells.filter(Boolean).length,expectedDays[i]);
 for(const [j,d] of cells.entries())if(d){assert.equal((new Date(d+"T00:00:00Z").getUTCDay()+6)%7,j%7);}
 assert.equal(m.events.filter(e=>e.date.startsWith(month)).length,2);
}
for(const e of m.events){
 assert.equal(m.getEvent(e.slug),e);assert.equal(m.searchEvents(e.title)[0],e);assert.ok(m.planningMonths.includes(e.date.slice(0,7)));
 assert.ok(e.agenda.every(a=>Number.isInteger(a.minutes)&&a.minutes>0));assert.equal(e.agenda.reduce((n,a)=>n+a.minutes,0),e.minutes);
 const agenda=m.agendaText(e);assert.ok(agenda.includes("NOT CONFIRMED"));assert.ok(agenda.includes(m.dateLabel(e.date)));assert.ok(agenda.includes("not an event invitation"));assert.ok(e.agenda.every(a=>agenda.includes(a.title)));assert.ok(fs.existsSync("public"+e.image));
}
console.log(cases+" filter combinations; all calendar dates, Monday alignment, agenda sums, proposal metadata and draft downloads passed.");
if(process.argv[2]){
 const base=process.argv[2];async function page(path){const r=await fetch(base+path);assert.equal(r.status,200,path);return r.text();}
 const index=await page("/resources/events"),sm=await page("/sitemap.xml"),html=await page("/sitemap");
 assert.ok(index.includes("Illustrative dates only"));assert.ok(index.includes("No ticketing or booking is open"));
 const hero=await fetch(base+"/resources/events/innovation-arena.webp");assert.equal(hero.status,200);assert.equal(hero.headers.get("content-type"),"image/webp");assert.ok((await hero.arrayBuffer()).byteLength>10000);
 for(const e of m.events){
  const path=m.eventPath(e.slug);assert.ok(index.includes(path));assert.ok(sm.includes(path));assert.ok(html.includes(path));
  const doc=await page(path);assert.ok(doc.includes(e.title));assert.ok(doc.includes("have not been confirmed"));assert.ok(doc.includes("Download draft agenda"));assert.ok(doc.includes("Send an inquiry"));assert.ok(doc.includes("does not reserve a place"));assert.ok(doc.includes(e.related));assert.ok(doc.includes(e.resource));
  for(const a of e.agenda)assert.ok(doc.includes(a.title),a.title);
  assert.ok((await page("/search?q="+encodeURIComponent(e.title))).includes(path));
  await page(e.related);await page(e.resource);
 }
 assert.equal((await fetch(base+"/resources/events/not-found")).status,404);
 console.log("Arena index, six proposal routes, inquiry disclosure, artwork, related destinations, search, sitemap and unknown proposal 404 passed.");
}
