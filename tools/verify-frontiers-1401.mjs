import assert from "node:assert/strict";
import fs from "node:fs";
import ts from "typescript";
const {outputText}=ts.transpileModule(fs.readFileSync("src/experiences/frontiers/content.ts","utf8"),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}});
const content={};new Function("exports",outputText)(content);
const {horizons,domains,tracks,phases,contexts,messages,buildExperimentBrief}=content;
assert.equal(horizons.length,3);assert.equal(domains.length,4);assert.equal(tracks.length,5);assert.equal(phases.length,4);assert.equal(contexts.length,3);assert.equal(messages.length,3);
const routes=new Set(JSON.parse(fs.readFileSync("src/content/pages.json","utf8")).map(p=>p.path));
for(const d of domains){assert.equal(d.stages.length,3);assert.equal(new Set(d.stages.map(s=>s.title)).size,3);assert.ok(routes.has(d.href));for(const s of d.stages){assert.equal(s.outcomes.length,2);assert.ok(s.detail.length>50);}}
for(const m of messages){assert.equal(m.paragraphs.length,3);assert.ok(routes.has(m.href));}
let count=0;
for(let t=0;t<tracks.length;t++)for(let p=0;p<phases.length;p++)for(let c=0;c<contexts.length;c++){
 const brief=buildExperimentBrief(t,p,c);for(const token of [tracks[t].label,tracks[t].question,tracks[t].prototype,...tracks[t].metrics,tracks[t].risks,phases[p].description,contexts[c].scope,"no experiment has been run"])assert.ok(brief.includes(token));assert.ok(routes.has(tracks[t].href));count++;
}
for(const args of [[-1,0,0],[0,4,0],[0,0,3],[1.2,0,0],[0,NaN,0]])assert.throws(()=>buildExperimentBrief(...args),RangeError);
console.log("12 future scenarios, "+count+" experiment configurations, invalid choices and three editorial messages passed.");
if(!process.argv[2])process.exit(0);
const base=process.argv[2];
const entries=[
 ["/future-vision","future-vision.webp","Future Vision",["The future is not waiting.","vision-explorer","vision-result","Human-centered intelligence","Trust and digital sovereignty","2034–2036"]],
 ["/innovation-lab","innovation-lab.webp","Innovation Lab",["Where questions become","lab-workbench","lab-context","lab-result","Copy experiment brief","Digital twins","Robotics &amp; automation"]],
 ["/leadership-message","leadership-message.webp","Leadership Message",["Build with intent.","leadership-messages","leadership-reading","Strategic direction","Innovation philosophy","People &amp; partnership"]]
];
for(const [path,asset,title,tokens] of entries){
 const res=await fetch(base+path);assert.equal(res.status,200,path);const html=await res.text();
 for(const token of [title+" | BiTFORGE","/frontiers/"+asset,...tokens])assert.ok(html.includes(token),path+": "+token);
 for(const other of entries.filter(x=>x[0]!==path))assert.ok(html.includes('href="'+other[0]+'"'),path+" → "+other[0]);
 const image=await fetch(base+"/frontiers/"+asset);assert.equal(image.status,200);assert.deepEqual(Buffer.from(await image.arrayBuffer()),fs.readFileSync("public/frontiers/"+asset));
}
for(const path of ["/sitemap","/sitemap.xml"]){const r=await fetch(base+path);assert.equal(r.status,200);const html=await r.text();for(const [route] of entries)assert.ok(html.includes(route));}
console.log("Three dedicated routes, cross-links, exact artwork bytes and sitemaps passed.");
