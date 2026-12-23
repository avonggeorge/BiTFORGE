// From the root, pass --simulation or the URL of a running site.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import ts from "typescript";

const source = readFileSync("src/experiences/services/transformation/model.ts","utf8");
const {outputText} = ts.transpileModule(source, {
  compilerOptions: { target: ts.ScriptTarget.ES2020, module: ts.ModuleKind.ESNext },
});
const { examples, preset, estimate, advice, duration } =
  await import("data:text/javascript;base64," + Buffer.from(outputText).toString("base64"));

assert.equal(examples.length,3);
let count = 0;
for (let index=0;index<3;index++) {
  const base = preset(index);
  assert.equal(duration(estimate(base).delta),["10 h","6 h","10 h"][index]);
  for (const share of Array.from({length:21},(_,i)=>5*i)) {
    for (const target of [base.target,base.current,String(+base.current+5)]) {
      const {before,remaining,digital,after,delta,widths,outcome}=estimate({...base,share,target});
      const expectedChange=base.volume * (base.current-target) * share;
      assert.equal(before,base.volume*base.current*100);
      assert.equal(after,before-expectedChange);
      assert.equal(after,remaining+digital);
      assert.equal(delta,expectedChange || 0);
      assert.equal(outcome,!share || target===base.current ? "unchanged" : target===base.target ? "saved" : "added");
      assert(widths.every(w=>Number.isFinite(w) && w>=0 && w<=100));
      assert(Math.abs(Math.max(widths[0],widths[1]+widths[2])-100)<1e-7);
      const phase = !share ? "Baseline" : delta<=0 ? "Review the pilot" : share<=25 ? "Pilot" : share<100 ? "Expansion" : "Full rollout";
      assert.equal(advice(index,share,delta)[0],phase);
      count++;
    }
  }
}
const sample = preset(0);
for (const key of ["volume","current","target"]) {
  const max = key==="volume" ? 100000 : 1440;
  for (const raw of ["", " ", "0", "-1", "2.3", "10x", "1e2", String(max+1)])
    assert.equal(estimate({...sample,[key]:raw}),null);
  for (const raw of ["1",String(max)]) assert(estimate({...sample,[key]:raw}));
}
for (const share of [-1,101,NaN,1.25]) assert.equal(estimate({...sample,share}),null);
assert.equal(duration(5),"0.05 min");
assert.equal(duration(-500),"5 min");
assert.equal(duration(0),"0 min");
assert.equal(duration(9000),"1.5 h");
assert.equal(duration(estimate({...sample,share:5,current:"2",target:"1",volume:"1"}).delta),"0.05 min");
console.log(count,"rollout comparisons passed across all processes and slider settings. Input and formatting checks passed.");
if (process.argv[2] === "--simulation") process.exit(0);
const base = new URL(process.argv[2] || "http://localhost:3000");
const route = "/services/digital-transformation";
async function get(path) {
  const response=await fetch(new URL(path,base), {redirect:"manual"});
  assert.equal(response.status,200,path);
  return response;
}
const html=await (await get(route)).text();
for (const token of [
  "Digital Transformation | BiTFORGE", 'href="#planner"', 'id="planner"', "Rollout planner",
  ...examples.map(x=>x.name), "Reset all", "How we estimate staff time", "From pilot to rollout",
  'href="#project"', 'id="project"', 'name="message"', "/services/transformation.webp",
]) assert(html.includes(token), "Missing " + token);
for (const path of ["/services","/sitemap","/sitemap.xml","/search?q=digital%20transformation"])
  assert((await (await get(path)).text()).includes(route), path + " missing service link");
const art=await get("/services/transformation.webp");
assert.equal(art.headers.get("content-type"),"image/webp");
assert.deepEqual(Buffer.from(await art.arrayBuffer()), readFileSync("public/services/transformation.webp"));
console.log("Digital Transformation page, image, planner, enquiry and navigation checks passed.");
