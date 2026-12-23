import assert from "node:assert/strict";
import fs from "node:fs";
import ts from "typescript";

const source = fs.readFileSync("src/experiences/solutions/migration/traffic.ts", "utf8");
const { outputText } = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 }
});
const model = {};
new Function("exports",outputText)(model);
const { batch, limits, readings, healthy, choices, transition } = model;
const expected = {
  baseline:{pilot:"pilot"},
  pilot:{expand:"half",fault:"slow",rollback:"rollback"},
  half:{move:"full",rollback:"rollback"},
  slow:{rollback:"restored"},
  restored:{repair:"pilot"},
  rollback:{pilot:"pilot"},
  full:{verify:"done",rollback:"rollback"},
  done:{},
};
const actions = ["pilot","expand","fault","rollback","move","verify","repair","reset"];
let checks=0;
assert.equal(batch,1000);
assert.deepEqual(Object.keys(readings).sort(),Object.keys(expected).sort());
for (const [phase,edges] of Object.entries(expected)) {
  const {share,errors,p95} = readings[phase];
  assert.ok([0,10,50,100].includes(share));
  assert.ok(errors>=0 && errors<=batch && p95>0);
  assert.equal(healthy(readings[phase]),phase!=="slow");
  assert.deepEqual(choices(phase),Object.keys(edges));
  for (const action of actions) {
    const state = Object.freeze([phase]);
    const next = transition(state,action);
    assert.deepEqual(next, action==="reset" ? ["baseline"] : edges[action] ? [phase,edges[action]] : state);
    if(action==="rollback" && edges[action]) assert.equal(readings[next.at(-1)].share,0);
    checks++;
  }
}
assert.equal(healthy(limits),true);
assert.equal(healthy({...limits,errors:limits.errors+1}),false);
assert.equal(healthy({...limits,p95:limits.p95+1}),false);
const run = (...steps) => steps.reduce(transition,["baseline"]);
assert.deepEqual(run("pilot","expand","move","verify"),["baseline","pilot","half","full","done"]);
const fault = ["pilot","fault","move","verify","expand"];
assert.deepEqual(run(...fault),["baseline","pilot","slow"]);
const retry = run(...fault,"rollback","repair","expand","move","verify");
assert.deepEqual(retry,["slow","restored","pilot","half","full","done"]);
assert.deepEqual(retry.map(phase=>readings[phase].share),[50,0,10,50,100,100]);
assert.deepEqual(transition(retry,"reset"),["baseline"]);
console.log(checks,"migration transitions, limits, blocked cutover, rollback, retry and log checks passed.");
if (!process.argv[2]) process.exit(0);
async function get(path) {
  const res = await fetch(new URL(path,process.argv[2]),{redirect:"manual"});
  assert.equal(res.status,200,path);
  return res;
}
const page = "/solutions/infrastructure-modernization";
const html = await (await get(page)).text();
const destinations = ["/services/network-infrastructure","/services/cloud-infrastructure","/services/managed-services","/solutions/industry-4-0"];
for(const token of ["Infrastructure Modernization | BiTFORGE",'href="#migration"','id="migration"','href="#project"','id="project"',
  'name="email"', 'name="message"', 'href="/solutions#directory"',"/solutions/migration.webp",
  "New server","Original server","Move 10%","Migration log",...destinations.map(d=>'href="'+d+'"')])
  assert.ok(html.includes(token),"Missing "+token);
for(const path of destinations) await get(path);
for(const path of ["/solutions","/sitemap.xml","/search?q=modernization"])
  assert.ok((await (await get(path)).text()).includes(page),path);
const art=await get("/solutions/migration.webp");
assert.equal(art.headers.get("content-type"),"image/webp");
assert.deepEqual(Buffer.from(await art.arrayBuffer()),fs.readFileSync("public/solutions/migration.webp"));
console.log("Infrastructure Modernization, directory, service links, artwork, search, sitemap and enquiry markup passed.");
