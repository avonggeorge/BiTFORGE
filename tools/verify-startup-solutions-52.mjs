import assert from "node:assert/strict";
import fs from "node:fs";
import ts from "typescript";

const source = fs.readFileSync("src/experiences/solutions/startups/schedule.ts", "utf8");
const { outputText } = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 }
});
const model = {};
new Function("exports",outputText)(model);
const {customers, initialSchedule, review, schedule, times} = model;
assert.equal(times.length,6);
assert.equal(new Set(times).size,6);
assert.deepEqual(customers,["Ada","Timi"]);
let runs = 0;
for (const first of customers) for (const a of times) for (const b of times) {
  let state = initialSchedule();
  const send = (type, data={}) => {
    const old = structuredClone(state);
    const next = schedule(state,{ type, ...data });
    assert.deepEqual(state,old);
    state = next;
    const reserved = customers.map(person=>state.slots[person].confirmed).filter(Boolean);
    assert.equal(reserved.length,new Set(reserved).size);
  };
  send("switch",{customer:first});
  const second = review(state).other;
  send("choose",{time:a});
  send("confirm");
  send("confirm");
  assert.equal(state.slots[first].confirmed,a);
  send("switch",{customer:second});
  send("choose",{time:b});
  assert.equal(review(state).conflict,a===b);
  send("confirm");
  assert.equal(state.slots[second].confirmed,a===b ? null : b);
  if(a===b) {
    const next = review(state).alternative;
    assert.ok(times.includes(next) && next!==a);
    send("choose",{time:next});
    send("confirm");
  }
  const saved = state.slots[second].confirmed;
  send("choose",{time:a});
  send("confirm");
  assert.equal(state.slots[second].confirmed,saved);
  assert.equal(state.slots[first].confirmed,a);
  const next = review(state).alternative;
  assert.ok(times.includes(next) && next!==a && next!==saved);
  send("choose",{time:next});
  assert.equal(state.slots[second].confirmed,saved);
  send("confirm");
  assert.equal(state.slots[second].confirmed,next);
  send("cancel");
  assert.equal(state.slots[second].confirmed,null);
  send("switch",{customer:first});
  send("choose",{time:next});
  send("confirm");
  assert.equal(state.slots[first].confirmed,next);
  send("reset");
  assert.deepEqual(state,initialSchedule());
  runs++;
}
console.log(runs,"booking sequences passed, including conflict, duplicate confirmation, change, cancellation, reuse and reset.");
if (!process.argv[2]) process.exit(0);
async function get(path) {
  const res = await fetch(new URL(path,process.argv[2]),{redirect:"manual"});
  assert.equal(res.status,200,path);
  return res;
}
const page = "/solutions/startups";
const html = await (await get(page)).text();
const destinations = ["/services/software-engineering","/services/cloud-infrastructure","/services/cybersecurity","/solutions/government"];
for(const token of ["Startup Solutions | BiTFORGE",'href="#prototype"','id="prototype"','href="#project"','id="project"',
  'name="email"', 'name="message"', 'href="/solutions#directory"',"/solutions/startups.webp",
  ...customers,...times,...destinations.map(d=>'href="'+d+'"')])
  assert.ok(html.includes(token),"Missing "+token);
for(const path of destinations) await get(path);
for(const path of ["/solutions","/sitemap.xml","/search?q=startup"])
  assert.ok((await (await get(path)).text()).includes(page),path);
const art=await get("/solutions/startups.webp");
assert.equal(art.headers.get("content-type"),"image/webp");
assert.deepEqual(Buffer.from(await art.arrayBuffer()),fs.readFileSync("public/solutions/startups.webp"));
console.log("Startup Solutions, directory, service links, artwork, search, sitemap and enquiry markup passed.");
