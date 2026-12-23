import assert from "node:assert/strict";
import fs from "node:fs";
import ts from "typescript";

const source = fs.readFileSync("src/experiences/solutions/industry/motor.ts", "utf8");
const { outputText } = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 }
});
const model = {};
new Function("exports",outputText)(model);
const {minutes, prior, samples, status, transition, wearPattern} = model;
const expected = {
  running:{wear:"warning",spike:"transient"},
  warning:{service:"planned",failure:"breakdown"},
  transient:{sample:"clear"}, clear:{},
  planned:{finish:"serviced"},breakdown:{finish:"repaired"},
  serviced:{compare:"breakdown"},repaired:{compare:"planned"},
};
const actions = ["wear","spike","service","failure","sample","finish","compare","reset"];
let checks = 0;
assert.deepEqual(Object.keys(status).sort(),Object.keys(expected).sort());
for (const phase of Object.keys(expected)) {
  for (const action of actions) {
    assert.equal(transition(phase,action),action==="reset"?"running":expected[phase][action]??phase);
    checks++;
  }
  assert.equal(wearPattern(samples[phase]),["warning","planned","breakdown"].includes(phase));
}
for (const series of [prior,...Object.values(samples)]) {
  assert.ok(series.length<=16);
  for (const [temp, vibration] of series)
    assert.ok(temp>=40 && temp<=100 && vibration>=0 && vibration<=9);
}
assert.equal(prior.findIndex((_,i)=>wearPattern(prior.slice(0,i+1))),9);
assert.equal(samples.warning.at(-1)[0],samples.transient.at(-1)[0]);
assert.deepEqual(samples.serviced.slice(-3),samples.repaired.slice(-3));
assert.equal(minutes.breakdown-minutes.planned,75);
assert.equal(wearPattern([[60,2],[65,3],[75,4]]),true);
for(const nonAlert of [[], [[75,4]], [[74,3],[75,4]], [[60,2],[65,3],[74,5]],
  [[60,2],[65,3],[75,3.9]], [[60,3],[65,3],[75,5]], [[60,2],[75,3],[75,5]]])
  assert.equal(wearPattern(nonAlert),false);
console.log(checks,"motor transitions passed, plus warning thresholds, comparison and chart data checks.");
if (!process.argv[2]) process.exit(0);
async function get(path) {
  const res = await fetch(new URL(path,process.argv[2]),{redirect:"manual"});
  assert.equal(res.status,200,path);
  return res;
}
const page = "/solutions/industry-4-0";
const html = await (await get(page)).text();
const destinations = ["/services/network-infrastructure","/services/artificial-intelligence","/services/automation","/solutions/infrastructure-modernization"];
for(const token of ["Industry 4.0 | BiTFORGE",'href="#motor"','id="motor"','href="#project"','id="project"',
  'name="email"', 'name="message"', 'href="/solutions#directory"',"/solutions/industry.webp",
  "Temperature","Vibration","Simulate wear","Load spike","Maintenance log",...destinations.map(d=>'href="'+d+'"')])
  assert.ok(html.includes(token),"Missing "+token);
for(const path of destinations) await get(path);
for(const path of ["/solutions","/sitemap.xml","/search?q=industry"])
  assert.ok((await (await get(path)).text()).includes(page),path);
const art=await get("/solutions/industry.webp");
assert.equal(art.headers.get("content-type"),"image/webp");
assert.deepEqual(Buffer.from(await art.arrayBuffer()),fs.readFileSync("public/solutions/industry.webp"));
console.log("Industry 4.0, directory, service links, artwork, search, sitemap and enquiry markup passed.");
