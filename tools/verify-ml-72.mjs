import assert from "node:assert/strict";
import fs from "node:fs";
import ts from "typescript";

const input=fs.readFileSync("src/experiences/technology/ml/forecast.ts","utf8");
const { outputText }=ts.transpileModule(input,{
  compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2020}
});
const model={};
new Function("exports",outputText)(model);
const {forecast,periods,scenarios,history,samples,toCSV,fit,days}=model;
assert.deepEqual(periods,[2,4,6]);
assert.deepEqual(scenarios,["Lecture week","Late starts"]);
assert.deepEqual(fit([[1,6],[3,12],[5,18]]),{slope:3,intercept:3});
assert.deepEqual(fit([[2,10],[2,20]]),{slope:0,intercept:15});
assert.equal(history.length,6);
assert.ok(history.every(week=>week.length===7));
const expected=[[41,359],[620,56],[63,359],[597,56],[135,359],[570,56]];
let i=0;
for(const period of periods) for(const scenario of scenarios){
  const result=forecast(period,scenario);
  const {rows,training,slope,intercept,mae,baselineMae,worst}=result;
  assert.deepEqual(training,history.slice(6-period).flat());
  assert.equal(training.length,period*7);
  assert.equal(rows.length,7);
  // A least-squares line with intercept has zero residual sum and zero first moment.
  const residuals=training.map(([x,y])=>y-slope*x-intercept);
  assert.ok(Math.abs(residuals.reduce((a,b)=>a+b,0))<1e-8);
  assert.ok(Math.abs(residuals.reduce((a,b,j)=>a+b*training[j][0],0))<1e-8);
  const [error,baseError]=expected[i++];
  assert.equal(mae,error/7);
  assert.equal(baselineMae,baseError/7);
  assert.equal(worst.day,"Thursday");
  const csv=toCSV(period,scenario).trimEnd().split("\r\n").map(line=>line.split(","));
  assert.equal(csv.length,training.length+8);
  assert.ok(csv.every(line=>line.length===9));
  training.forEach(([x,y],j)=>assert.deepEqual(csv[j+1],["Training",String(7-period+Math.floor(j/7)),days[j%7],String(x),String(y),"","","",""]));
  rows.forEach((row,j)=>{
    const [x,y]=samples[scenario][j];
    const predicted=Math.round(intercept+slope*x), base=history[5][j][1];
    assert.deepEqual(row,{day:days[j],morning:x,predicted,baseline:base,actual:y,
      modelError:Math.abs(predicted-y), baselineError:Math.abs(base-y)});
    assert.ok([predicted,base,y].every(n=>n>=0&&n<=400));
    assert.deepEqual(csv[training.length+j+1],[scenario,7,days[j],x,y,predicted,base,row.modelError,row.baselineError].map(String));
  });
  const saved=samples[scenario];
  samples[scenario]=saved.map(([x,y])=>[x,y+200]);
  const changed=forecast(period,scenario);
  samples[scenario]=saved;
  assert.deepEqual(changed.rows.map(r=>r.predicted),rows.map(r=>r.predicted));
}
console.log("All 6 fits, 42 daily results, scoring, held-out targets and CSV exports passed.");
if(!process.argv[2]) process.exit(0);
async function get(path){
  const res=await fetch(new URL(path,process.argv[2]),{redirect:"manual"});
  assert.equal(res.status,200,path);
  return res;
}
const route="/technology/machine-learning";
const artwork=route+".webp";
const html=(await (await get(route)).text()).replaceAll("<!-- -->","");
for(const token of ["Machine Learning | BiTFORGE","Mean absolute error","9.0","51.3","Late starts",
  "Download data (CSV)",'href="#method"','id="method"','id="forecast"','href="#forecast"','name="email"','name="message"',artwork])
  assert.ok(html.includes(token),"Missing "+token);
for(const path of ["/technology","/technology/artificial-intelligence","/technology/generative-ai"]){
  assert.ok(html.includes('href="'+path+'"'),path);
  await get(path);
}
for(const path of ["/search?q=machine","/sitemap","/technology","/technology/artificial-intelligence"]){
  const page=await (await get(path)).text();
  assert.ok(page.includes('href="'+route+'"'),path);
}
assert.ok((await (await get("/sitemap.xml")).text()).includes(route));
const art=await get(artwork);
assert.equal(art.headers.get("content-type"),"image/webp");
assert.deepEqual(Buffer.from(await art.arrayBuffer()),fs.readFileSync("public"+artwork));
console.log("Machine Learning, artwork, enquiry markup, related routes, search and sitemaps passed.");
