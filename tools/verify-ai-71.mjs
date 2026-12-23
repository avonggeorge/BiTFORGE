import assert from "node:assert/strict";
import fs from "node:fs";
import ts from "typescript";

const input = fs.readFileSync("src/experiences/technology/ai/model.ts", "utf8");
const {outputText} = ts.transpileModule(input, {
  compilerOptions: {module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020}
});
const model = {};
new Function("exports",outputText)(model);
const {reports, review, examples} = model;
assert.equal(examples.length,12);
assert.deepEqual(reports.map(row=>row.id),["B02","B03","B04","A02"]);
const baseline = review(2,{});
assert.deepEqual(baseline.map(row=>row.votes),[3,2,1,0]);
assert.deepEqual(baseline.map(row=>row.matches.map(m=>m.gap)),[[1,2,3],[3,5,2],[6,5,9],[1,3,6]]);
assert.deepEqual(baseline.map(row=>row.correct),[true,false,false,true]);
assert.deepEqual(review(3,{}).map(row=>row.correct),[true,true,false,true]);
for(const threshold of [2,3]) {
  for(let combination=0;combination<81;combination++) {
    const decisions={};
    for(const [i,row] of reports.entries()){
      const choice=Math.floor(combination/3**i)%3;
      if(choice) decisions[row.id]=choice===1;
    }
    review(threshold,decisions).forEach((row,i)=>{
      const manual = Object.hasOwn(decisions,row.id);
      assert.equal(row.manual,manual);
      const suggested = i===0 || (i===1 && threshold===2);
      assert.equal(row.suggested,suggested);
      const selected = manual ? decisions[row.id] : suggested;
      assert.equal(row.grouped,selected);
      assert.equal(row.correct,selected===(i===0||i===2));
    });
  }
}
console.log("All 162 review configurations, nearest cases, thresholds and decisions passed.");
if(!process.argv[2]) process.exit(0);
async function get(path){
  const res=await fetch(new URL(path,process.argv[2]),{redirect:"manual"});
  assert.equal(res.status,200,path);
  return res;
}
const route="/technology/artificial-intelligence";
const artwork=route+".webp";
const html=(await (await get(route)).text()).replaceAll("<!-- -->","");
for(const token of ["Artificial Intelligence | BiTFORGE","Study hall","09:04","2 of 3 votes to group",
  "Check against repairs",'href="#method"','id="method"','id="review"','href="#review"','name="email"','name="message"',artwork])
  assert.ok(html.includes(token),"Missing "+token);
for(const path of ["/technology","/services/artificial-intelligence","/technology/machine-learning"]){
  assert.ok(html.includes('href="'+path+'"'),path);
  await get(path);
}
for(const path of ["/search?q=artificial","/sitemap","/technology"]){
  const page=await (await get(path)).text();
  assert.ok(page.includes('href="'+route+'"'),path);
}
assert.ok((await (await get("/sitemap.xml")).text()).includes(route));
const art=await get(artwork);
assert.equal(art.headers.get("content-type"),"image/webp");
assert.deepEqual(Buffer.from(await art.arrayBuffer()),fs.readFileSync("public"+artwork));
console.log("AI page, artwork, enquiry markup, related routes, search and sitemaps passed.");
