import assert from "node:assert/strict";
import fs from "node:fs";
import ts from "typescript";
const {outputText}=ts.transpileModule(fs.readFileSync("src/experiences/resources/cases/scenarios.ts","utf8"),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}});
const m={};new Function("exports",outputText)(m);
assert.deepEqual(m.cases.map(c=>c.id),["campus","software","recovery"]);
function close(a,b){assert.ok(Math.abs(a-b)<1e-9,`${a} != ${b}`);}
const capacities={campus:[[500,900],[0,400]],software:[[500,900],[0,600]],recovery:[[60,120],[0,60]]};
let configs=0;
for(const c of m.cases){
 assert.equal(c.nodes.length,4);assert.equal(new Set(c.nodes.map(n=>n.name)).size,4);assert.equal(c.presets.length,3);
 for(const demand of [...new Set([...c.presets,...Array.from({length:120},(_,i)=>(i+1)*10)])]){
  for(const impaired of [false,true]){
   const {baseline,candidate}=m.evaluate(c.id,demand,impaired),cap=capacities[c.id][Number(impaired)],mult=c.id==="recovery"?4:1;
   for(const [i,r] of [baseline,candidate].entries()){
    assert.equal(r.capacity,cap[i]);assert.equal(r.fulfilled,Math.min(demand,cap[i]*mult));assert.equal(r.unmet,demand-r.fulfilled);
    close(r.ratio,r.fulfilled/demand);assert.ok(r.ratio>=0&&r.ratio<=1);assert.ok(r.unmet>=0);close(r.fulfilled+r.unmet,demand);
    if(c.id==="recovery"&&cap[i]>0)close(r.hours,demand/cap[i]);else assert.equal(r.hours,null);
   }
   assert.ok(candidate.fulfilled>=baseline.fulfilled);
   configs++;
  }
 }
}
for(const invalid of [0,-1,NaN,Infinity])assert.throws(()=>m.evaluate("campus",invalid,false),RangeError);
const checks=[
 ["campus",650,false,500,650],["campus",650,true,0,400],
 ["software",700,false,500,700],["software",700,true,0,600],
 ["recovery",300,false,240,300],["recovery",300,true,0,240],
];
for(const [id,demand,impaired,b,c] of checks){const r=m.evaluate(id,demand,impaired);assert.equal(r.baseline.fulfilled,b);assert.equal(r.candidate.fulfilled,c);}
console.log(configs+" scenario configurations verified: fulfillment, remaining demand, capacity, ratios and restore duration; six independent examples passed.");
if(!process.argv[2])process.exit(0);
async function get(path){const r=await fetch(new URL(path,process.argv[2]),{redirect:"manual"});assert.equal(r.status,200,path);return r;}
const html=await(await get("/resources/case-studies")).text();
for(const token of ['Case Studies | BiTFORGE','id="case-explorer"','id="case-study"','id="case-layer-detail"','aria-label="Select case study"','aria-label="Architecture layers"','Scenario simulator','Proposed design','Model assumptions &amp; limitations','not descriptions of completed client engagements','2036 concept illustration','/resources/cases/validation-lab.webp'])assert.ok(html.includes(token),token);
for(const c of m.cases){assert.ok(html.includes(c.label));await get(c.related);assert.equal((await get(c.image)).headers.get("content-type"),"image/webp");}
for(const path of ["/resources/blog","/resources/documentation","/contact/request-demo","/contact/contact-us"]){assert.ok(html.includes('href="'+path+'"'),path);await get(path);}
for(const path of ["/resources","/resources/blog","/sitemap","/search?q=case%20studies"])assert.ok((await(await get(path)).text()).includes('href="/resources/case-studies"'),path);
assert.ok((await(await get("/sitemap.xml")).text()).includes("/resources/case-studies"));
const asset=await get("/resources/cases/validation-lab.webp");assert.equal(asset.headers.get("content-type"),"image/webp");assert.deepEqual(Buffer.from(await asset.arrayBuffer()),fs.readFileSync("public/resources/cases/validation-lab.webp"));
console.log("Case studies route, architecture controls, existing destinations, concept art, search and sitemap passed.");
