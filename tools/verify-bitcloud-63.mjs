import assert from "node:assert/strict";
import fs from "node:fs";
import ts from "typescript";

const source = fs.readFileSync("src/experiences/products/bitcloud/usage.ts", "utf8");
const { outputText } = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 }
});
const model = {};
new Function("exports",outputText)(model);
const {start,earliest,midnight,servers,weekdays,hourlyRate,readings,clock,money,schedule,branches,checks,probe}=model;
assert.deepEqual([start,earliest,midnight,servers,weekdays,hourlyRate],[8,16,24,3,5,200]);
assert.equal(clock(8),"08:00");
assert.equal(clock(24),"Midnight");
assert.equal(money(48000),"₦48,000");
for(let stop=16;stop<=24;stop++){
  const plan=schedule(stop);
  assert.equal(plan.hours,120+15*(stop-16));
  assert.equal(plan.hours+plan.removed,240);
  assert.equal(plan.cost,(stop-8)*3000);
  assert.equal(plan.cost+plan.saving,48000);
  assert.equal(plan.saving,plan.removed*hourlyRate);
}
for(const invalid of [0,15,20.5,25,NaN,Infinity,"18"]) assert.throws(()=>schedule(invalid),RangeError);
assert.deepEqual(Object.keys(readings),["CPU","Memory"]);
for(const values of Object.values(readings)) {
  assert.equal(values.length,16);
  assert.ok(values.every(n=>n>=0 && n<=100));
}
assert.ok(Math.max(...readings.CPU.slice(8))<Math.min(...readings.CPU.slice(0,8)));
assert.deepEqual(branches,["Abuja","Kano","Lagos"]);
assert.deepEqual(checks.map(c=>c.readings.map(probe)),[["Offline","Online","Online"],Array(3).fill("Error"),Array(3).fill("Online")]);
assert.deepEqual(checks.map(c=>c.link),["/products/bitcore","/products/bitai","/services/cloud-infrastructure"]);
console.log("Nine schedules, invalid inputs, 32 hourly readings and three branch scenarios passed.");
if(!process.argv[2])process.exit(0);
async function get(path) {
  const res=await fetch(new URL(path,process.argv[2]),{redirect:"manual"});
  assert.equal(res.status,200,path);
  return res;
}
const page="/products/bitcloud";
const html=await (await get(page)).text();
for(const token of ["BitCloud | BiTFORGE",'href="#usage"','id="usage"','href="#project"','id="project"','href="#health"','id="health"',
  'name="email"','name="message"','href="/products#explorer"','href="/products/bitvault"','/products/bitcloud.webp',
  "Preview 16:00","Reset schedule","CPU","Memory","₦24,000","₦48,000",...checks.map(c=>c.label),...branches])
  assert.ok(html.includes(token),"Missing "+token);
for(const url of ["/products/bitvault",...checks.map(c=>c.link)]) await get(url);
for(const path of ["/products","/sitemap.xml","/search?q=bitcloud"])
  assert.ok((await (await get(path)).text()).includes(page),path);
const art=await get("/products/bitcloud.webp");
assert.equal(art.headers.get("content-type"),"image/webp");
assert.deepEqual(Buffer.from(await art.arrayBuffer()),fs.readFileSync("public/products/bitcloud.webp"));
console.log("BitCloud page, schedule controls, artwork, links, enquiry markup, search and sitemap passed.");
