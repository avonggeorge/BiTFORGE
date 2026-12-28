import assert from "node:assert/strict";
import fs from "node:fs";
import ts from "typescript";
const root="src/experiences/resources/research/";
function load(name,imports={}){const {outputText}=ts.transpileModule(fs.readFileSync(root+name+".ts","utf8"),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}});const m={};new Function("exports","require",outputText)(m,s=>{assert.ok(Object.hasOwn(imports,s),s);return imports[s];});return m;}
const s=load("studies"),m=load("models",{"./studies":s});
assert.deepEqual(s.studies.map(v=>v.id),["threshold","trust","queue"]);
assert.equal(s.searchStudies(" ").length,3);
assert.equal(s.searchStudies("false positives")[0].id,"threshold");
assert.equal(s.searchStudies("dependency control plane")[0].id,"trust");
assert.equal(s.searchStudies("queue workers")[0].id,"queue");
assert.equal(s.searchStudies("no-match-test-xyz").length,0);
let configs=0;
const scoreP=[22,31,40,46,49,51,55,58,60,62,64,67,70,72,75,77,81,85,90,96],scoreN=[5,10,14,19,23,27,29,31,35,38,41,43,47,49,53,57,61,65,70,82];
for(const shift of [0,15,30]){
 let previous=Infinity;
 for(const t of [30,40,50,60,70,90]){
  const r=m.classifier(t,shift),tp=scoreP.filter(v=>v>=t).length,fp=scoreN.filter(v=>Math.min(100,v+shift)>=t).length;
  assert.deepEqual([r.tp,r.fp,r.tn,r.fn],[tp,fp,20-fp,20-tp]);assert.equal(r.records.length,40);
  assert.equal(r.tp+r.fp+r.tn+r.fn,40);assert.ok(r.tp+r.fp<=previous);previous=r.tp+r.fp;
  const result=m.runStudy("threshold",t,shift);assert.deepEqual(result.rows.find(v=>v[0]===t),[t,tp,fp,20-fp,20-tp]);
  assert.equal(result.csvRows.length,40);assert.ok(result.csvRows.every(row=>row[5]===t&&row[6]===shift));
  assert.equal(result.metrics[0].value,(100*tp/(tp+fp)).toFixed(1)+"%");
  configs++;
 }
}
const failed=[[],["A"],["B"],["C"],["D"],["A","B"],["C","D"]];
for(let f=0;f<7;f++)for(const distribution of [0,1]){
 const result=m.dependencyModel(f,distribution);const domains=distribution===0?["A","B","C","D","A","B","C","D"]:["A","A","A","A","B","B","C","D"];
 const up=d=>!failed[f].includes(d);
 const expected=domains.map(d=>[up(d)&&up("A")&&up("B"),up(d)&&(up("A")||up("D"))&&(up("B")||up("C"))]);
 assert.deepEqual(result.rows.map(v=>[v.base,v.dual]),expected);
 assert.ok(result.dual>=result.base);assert.equal(result.base,expected.filter(v=>v[0]).length);assert.equal(result.dual,expected.filter(v=>v[1]).length);
 const out=m.runStudy("trust",f,distribution);assert.equal(out.csvRows.length,8);assert.equal(out.chart.rows.reduce((a,b)=>a+b.a,0),result.base);assert.equal(out.chart.rows.reduce((a,b)=>a+b.b,0),result.dual);
 configs++;
}
const traces=[[18,22,20,24,19,21,22,23,20,24,22,19],[12,16,24,72,84,60,36,18,12,15,30,20]];
for(let profile=0;profile<2;profile++){
 let previous=null;
 for(const workers of [1,2,3,4]){
  const r=m.queueTrace(profile,workers);let carried=0,arrived=0,done=0;
  for(const [i,row] of r.entries()){
   assert.equal(row.interval,i+1);assert.equal(row.before,carried);assert.equal(row.arrivals,traces[profile][i]);
   assert.equal(row.done,Math.min(traces[profile][i]+carried,workers*24));
   assert.equal(row.backlog,carried+row.arrivals-row.done);
   carried=row.backlog;arrived+=row.arrivals;done+=row.done;assert.equal(arrived,done+carried);
   if(previous)assert.ok(row.backlog<=previous[i].backlog);
  }
  previous=r;
  const out=m.runStudy("queue",profile,workers);assert.equal(out.csvRows.length,12);assert.deepEqual(out.chart.rows.map(v=>v.b),r.map(v=>v.backlog));
  configs++;
 }
}
for(const v of s.studies){
 for(const a of v.controls[0].values)for(const b of v.controls[1].values){
  const r=m.runStudy(v.id,a,b);
  assert.equal(r.metrics.length,4);assert.ok(r.chart.max>0);assert.ok(r.chart.rows.every(v=>v.a>=0&&v.b>=0&&v.a<=r.chart.max&&v.b<=r.chart.max));
  assert.ok(r.rows.every(v=>v.length===r.headers.length));assert.ok(r.csvRows.every(v=>v.length===r.csvHeaders.length));
  const csv=m.toCsv(r);assert.equal(csv.trim().split("\r\n").length,r.csvRows.length+1);assert.equal(csv,m.toCsv(m.runStudy(v.id,a,b)));
 }
 assert.throws(()=>m.runStudy(v.id,-1,0),RangeError);assert.throws(()=>m.runStudy(v.id,0,100),RangeError);
}
assert.throws(()=>m.runStudy("unknown",0,0),RangeError);
console.log(configs+" modeled configurations passed: classification counts and threshold monotonicity, dependency availability, queue conservation and backlog monotonicity, chart bounds, CSV structure and reproducibility.");
if(!process.argv[2])process.exit(0);
const origin=process.argv[2];async function get(path,status=200){const res=await fetch(new URL(path,origin),{redirect:"manual"});assert.equal(res.status,status,path);return res;}
const html=await(await get("/resources/research-papers")).text();
for(const token of ["Research Papers | BiTFORGE","rs-query","Synthetic experiment","Experimental studies","Next · Videos"])assert.ok(html.includes(token),token);
for(const study of s.studies){
 const path=s.researchPath(study.slug);assert.ok(html.includes('href="'+path+'"'));
 const body=await(await get(path)).text();
 for(const token of [study.title,"id=\"methodology\"","id=\"experiment\"","Download current run CSV","Experimental method","Limitations",study.related,"Results table"])assert.ok(body.includes(token),token);
 assert.equal((await get(study.image)).headers.get("content-type"),"image/webp");
 await get(study.related);
 for(const sitePath of ["/sitemap","/search?q="+encodeURIComponent(study.title)])assert.ok((await(await get(sitePath)).text()).includes('href="'+path+'"'),sitePath);
 assert.ok((await(await get("/sitemap.xml")).text()).includes(path));
}
await get("/resources/research-papers/unknown-study",404);
for(const path of ["/resources/white-papers","/resources/videos","/contact/contact-us"]){assert.ok(html.includes('href="'+path+'"'));await get(path);}
console.log("Research index, three experimental reader routes, links, art, search, sitemaps and unknown study 404 passed.");
