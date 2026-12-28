import assert from "node:assert/strict";
import fs from "node:fs";
import {execFileSync} from "node:child_process";
import ts from "typescript";
const root="src/experiences/resources/videos/";
const catalog=JSON.parse(fs.readFileSync(root+"films.json","utf8"));
const {outputText}=ts.transpileModule(fs.readFileSync(root+"films.ts","utf8"),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022,esModuleInterop:true}});
const m={};new Function("exports","require",outputText)(m,s=>{assert.equal(s,"./films.json");return catalog;});
assert.equal(m.films.length,3);assert.equal(new Set(m.films.map(f=>f.slug)).size,3);
const queries=[["",3],["zero trust",1],["human oversight",1],["digital twin",1],["not-a-match",0],["  ",3]];
for(const [q,count] of queries)assert.equal(m.searchFilms(q).length,count);
for(const f of m.films){
 assert.equal(m.searchFilms("",f.topic).length,1);assert.equal(m.searchFilms(f.title)[0].slug,f.slug);
 assert.equal(f.chapters.length,4);assert.equal(f.duration,24);assert.equal(m.timecode(f.duration),"0:24");
 const p="public"+m.filmAsset(f.slug,"mp4");
 assert.ok(fs.statSync(p).size>10000);assert.ok(fs.statSync("public"+m.filmAsset(f.slug,"webp")).size>10000);
 const probe=JSON.parse(execFileSync("ffprobe",["-v","error","-show_streams","-show_format","-of","json",p],{encoding:"utf8"}));
 assert.equal(probe.streams.length,1);assert.equal(probe.streams[0].codec_name,"h264");assert.equal(probe.streams[0].width,960);assert.equal(probe.streams[0].height,540);assert.equal(Number(probe.format.duration),f.duration);assert.equal(Number(probe.streams[0].nb_frames),576);
 execFileSync("ffmpeg",["-v","error","-xerror","-i",p,"-f","null","-"]);
}
console.log("Three complete 24-second silent films decoded, checked all 1,728 frames, metadata, posters, transcript and catalog filters.");
if(process.argv[2]){
 const base=process.argv[2];async function page(path){const r=await fetch(base+path);assert.equal(r.status,200,path);return r.text();}
 const index=await page("/resources/videos"),sm=await page("/sitemap.xml"),html=await page("/sitemap");
 for(const f of m.films){
  const path=m.filmPath(f.slug);assert.ok(index.includes(path));assert.ok(sm.includes(path));assert.ok(html.includes(path));
  const doc=await page(path);assert.ok(doc.includes(f.title));assert.ok(doc.includes(f.related));assert.ok(doc.includes(f.study));assert.ok(doc.includes('preload="none"'));assert.ok(doc.includes("Full transcript"));
  for(const ch of f.chapters)assert.ok(doc.includes(ch.title),ch.title);
  const file=m.filmAsset(f.slug,"mp4");const r=await fetch(base+file,{headers:{Range:"bytes=0-1023"}});assert.equal(r.status,206);assert.equal(r.headers.get("content-type"),"video/mp4");assert.equal((await r.arrayBuffer()).byteLength,1024);
  const poster=await fetch(base+m.filmAsset(f.slug,"webp"));assert.equal(poster.status,200);assert.equal(poster.headers.get("content-type"),"image/webp");
  assert.ok((await page("/search?q="+encodeURIComponent(f.title))).includes(path));
  await page(f.related);await page(f.study);
 }
 assert.equal((await fetch(base+"/resources/videos/not-found")).status,404);
 console.log("Theatre index, three film routes, transcripts, range streaming, posters, related routes, global search, sitemap and 404 passed.");
}
