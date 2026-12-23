import assert from "node:assert/strict";
import fs from "node:fs";
import ts from "typescript";
function importTs(path){const {outputText}=ts.transpileModule(fs.readFileSync(path,"utf8"),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2020}});const out={};new Function("exports",outputText)(out);return out;}
const {visions}=importTs("src/experiences/technology/horizon/visions.ts");
const {gates,state,probabilities,sample,noiseLevels,maxGates}=importTs("src/experiences/technology/quantum/qubit.ts");
const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-10,`${a} != ${b}`);
close(probabilities([],0).p0,1);close(probabilities(["H"],0).p1,.5);close(probabilities(["H","H"],0).p0,1);
close(probabilities(["H","Z","H"],0).p1,1);close(probabilities(["X"],0).p1,1);close(probabilities(["X","X"],0).p0,1);
close(probabilities(["H","Z","H"],50).p1,.75);
let count=0;
function test(seq){
 const s=state(seq);close(s.a*s.a+s.b*s.b,1);close(s.x*s.x+s.z*s.z,1);
 for(const n of noiseLevels){
  const r=probabilities(seq,n);close(r.p0+r.p1,1);assert.ok(r.p1>=0&&r.p1<=1);
  const measured=sample(r.p1,12345);assert.equal(measured.zeros+measured.ones,100);assert.deepEqual(measured,sample(r.p1,12345));
  if(r.p1===0)assert.equal(measured.ones,0);if(r.p1===1)assert.equal(measured.ones,100);
  count++;
 }
 if(seq.length<maxGates)for(const gate of gates)test([...seq,gate]);
}
test([]);assert.equal(count,4372);
const topics=Object.keys(visions);assert.equal(topics.length,8);
const apps=topics.flatMap(t=>visions[t].scenarios);assert.equal(apps.length,24);assert.equal(new Set(apps.map(a=>a.title)).size,24);
for(const app of apps){assert.equal(app.stages.length,3);assert.ok(app.story.length>40&&app.constraint.length>30);}
console.log("4372 circuit/noise combinations and 24 unique horizon scenarios passed.");
if(!process.argv[2])process.exit(0);
async function get(path){const res=await fetch(new URL(path,process.argv[2]),{redirect:"manual"});assert.equal(res.status,200,path);return res;}
for(const t of topics){
 const route="/technology/"+t, html=(await(await get(route)).text()).replaceAll("<!-- -->","");
 for(const token of ['href="#horizon"','id="horizon"',"Technology horizon · 2036","Exploratory concept","A possible direction for 2036",visions[t].headline,...visions[t].scenarios.map(s=>s.title)])assert.ok(html.includes(token),route+": missing "+token);
 assert.ok(html.indexOf('id="horizon"')<html.indexOf(t==="quantum-research"?'id="quantum-lab"':'id="foundations"'));
 if(t!=="quantum-research")assert.ok(html.includes('<details class="foundations" id="foundations">'),route);
}
const route="/technology/quantum-research",artwork=route+".webp", html=(await(await get(route)).text()).replaceAll("<!-- -->","");
for(const token of ["Quantum Research | BiTFORGE","Make the amplitudes interfere","Measure 100 shots","Phase interference","100%",'href="#quantum-lab"','id="method"','name="email"','name="message"',artwork]) assert.ok(html.includes(token),"Missing "+token);
for(const path of ["/technology","/technology/digital-twins"]){assert.ok(html.includes('href="'+path+'"'),path);await get(path);}
for(const path of ["/search?q=quantum","/sitemap","/technology","/technology/digital-twins"]){const page=await(await get(path)).text();assert.ok(page.includes('href="'+route+'"'),path);}
assert.ok((await(await get("/sitemap.xml")).text()).includes(route));
const art=await get(artwork);assert.equal(art.headers.get("content-type"),"image/webp");assert.deepEqual(Buffer.from(await art.arrayBuffer()),fs.readFileSync("public"+artwork));
console.log("Eight future-first pages, quantum lab, related routes, search, artwork and sitemaps passed.");
