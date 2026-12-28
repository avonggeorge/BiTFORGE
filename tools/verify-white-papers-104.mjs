import assert from "node:assert/strict";
import fs from "node:fs";
const root="src/experiences/resources/whitepapers/";
const papers=JSON.parse(fs.readFileSync(root+"papers.json","utf8"));
assert.equal(papers.length,3);assert.equal(new Set(papers.map(p=>p.slug)).size,3);
import ts from "typescript";
const {outputText}=ts.transpileModule(fs.readFileSync(root+"papers.ts","utf8"),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022,esModuleInterop:true}});
const m={};new Function("exports","require",outputText)(m,s=>{assert.equal(s,"./papers.json");return papers;});
let searches=0;
for(const topic of m.topics)for(const q of ["","2036","identity","workload","enterprise","nomatch-xyz","digital trust","policy","latency"]){
 const res=m.filterPapers(q,topic);
 assert.equal(res.length,new Set(res.map(p=>p.slug)).size);
 for(const p of res){assert.ok(topic==="All topics"||p.topic===topic);assert.ok(q.split(/\s+/).every(t=>JSON.stringify(p).toLowerCase().includes(t)));}
 searches++;
}
assert.deepEqual(m.filterPapers("cryptography","Digital trust").map(p=>p.slug),["trust-after-the-perimeter"]);
assert.equal(m.filterPapers("nomatch-xyz").length,0);
assert.equal(m.filterPapers("").length,3);
for(const p of papers){
 assert.equal(p.sections.length,3);assert.equal(new Set(p.sections.map(s=>s.id)).size,3);
 assert.ok(p.sections.every(s=>s.paragraphs.length===3&&s.callout.length>20));
 assert.equal(m.getPaper(p.slug),p);assert.ok(m.readMinutes(p)>1);
 const dir="public/resources/white-papers/"+p.slug;
 assert.ok(fs.readFileSync(dir+".pdf").subarray(0,5).equals(Buffer.from("%PDF-")));
 assert.equal(fs.readFileSync(dir+"-cover.webp").subarray(8,12).toString(),"WEBP");
}
console.log(searches+" publication filters and 3 complete paper records passed.");
if(!process.argv[2])process.exit(0);
const base=process.argv[2];
async function get(path,status=200){const r=await fetch(new URL(path,base),{redirect:"manual"});assert.equal(r.status,status,path);return r;}
const listing=await(await get("/resources/white-papers")).text();
for(const token of ["White Papers | BiTFORGE","wp-query","Publication library","Conceptual design perspectives","Next · Research Papers"])assert.ok(listing.includes(token),token);
for(const p of papers){
 const path=m.paperPath(p.slug),pdf=m.pdfPath(p.slug),cover=m.coverPath(p.slug);
 assert.ok(listing.includes('href="'+path+'"'));assert.ok(listing.includes('href="'+pdf+'"'));
 const reader=await(await get(path)).text();
 for(const token of [p.title,"executive-summary","White paper contents","Download PDF",p.thesis,p.related,pdf,cover,...p.sections.map(s=>'id="'+s.id+'"')])assert.ok(reader.includes(token),token);
 const pdfRes=await get(pdf);assert.equal(pdfRes.headers.get("content-type"),"application/pdf");assert.deepEqual(Buffer.from(await pdfRes.arrayBuffer()),fs.readFileSync("public"+pdf));
 const coverRes=await get(cover);assert.equal(coverRes.headers.get("content-type"),"image/webp");assert.deepEqual(Buffer.from(await coverRes.arrayBuffer()),fs.readFileSync("public"+cover));
 await get(p.related);
 for(const sitePath of ["/sitemap","/search?q="+encodeURIComponent(p.title)])assert.ok((await(await get(sitePath)).text()).includes('href="'+path+'"'),sitePath);
 assert.ok((await(await get("/sitemap.xml")).text()).includes(path));
}
await get("/resources/white-papers/unknown-paper",404);
for(const path of ["/resources/documentation","/resources/research-papers","/contact/contact-us"]){assert.ok(listing.includes('href="'+path+'"'));await get(path);}
console.log("White papers index, three static readers, exact PDF/cover bytes, search, sitemaps, links and unknown reader 404 passed.");
