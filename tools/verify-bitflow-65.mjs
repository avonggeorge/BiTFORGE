import assert from "node:assert/strict";
import fs from "node:fs";
import ts from "typescript";

const source = fs.readFileSync("src/experiences/products/bitflow/workflows.ts", "utf8");
const { outputText } = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 }
});
const model = {};
new Function("exports",outputText)(model);
const { scenarios, stages, steps, start, advance, owner } = model;
const graph = {
  request:["review"], review:["change","revise"], revise:["recheck"], recheck:["change"],
  change:["check"], check:["done","issue"], issue:["retry"], retry:["done"], done:[],
};
assert.deepEqual(Object.keys(scenarios), ["outage","cloud"]);
assert.deepEqual(stages,["Request","Approval","Change","Check"]);
let finished = 0, blocked = 0;
function inspect(run, visited) {
  const { key, phase, log } = run;
  const c = scenarios[key];
  const step = steps(key)[phase];
  assert.ok(!visited.includes(phase));
  assert.deepEqual(step.actions.map(a=>a.to),graph[phase]);
  assert.equal(log.length,visited.length+1);
  assert.equal(log.at(-1).message,c.initial);
  assert.equal(owner(run),phase==="done"?"Verified":c.owners[phase==="issue"?2:step.stage]);
  for (const target of [...Object.keys(graph),"unknown"]) {
    if (graph[phase].includes(target)) continue;
    assert.equal(advance(run,target),run);
    blocked++;
  }
  if (phase==="done") {
    assert.ok(visited.includes("change") && visited.includes("check"));
    assert.equal(log[0].message,c.final);
    assert.equal(log.filter(e=>e.message===c.changed).length,1);
    assert.equal(visited.includes("issue"),visited.includes("retry"));
    assert.equal(visited.includes("revise"),visited.includes("recheck"));
    finished++;
  }
  for (const action of step.actions) {
    const next = advance(run,action.to);
    assert.equal(next.phase,action.to);
    assert.equal(next.key,key);
    assert.deepEqual(next.log.slice(1),log);
    assert.deepEqual(next.log[0],{owner:owner(run),message:action.event});
    if (action.to==="change") assert.equal(owner(run),c.owners[1]);
    inspect(next,[...visited,phase]);
  }
}
for(const key in scenarios) {
  inspect(start(key),[]);
  assert.equal(start(key).log.length,1);
}
assert.equal(finished,8);
console.log(finished+" workflow paths passed, including returned requests, failed checks and retries. "+blocked+" invalid transitions blocked.");
if(!process.argv[2])process.exit(0);
async function get(path) {
  const res=await fetch(new URL(path,process.argv[2]),{redirect:"manual"});
  assert.equal(res.status,200,path);
  return res;
}
const page="/products/bitflow";
const html=await (await get(page)).text();
for(const token of ["BitFlow | BiTFORGE",'href="#workflow"','id="workflow"','href="#project"','id="project"','href="#history"','id="history"',
  'name="email"','name="message"','href="/products#explorer"','href="/products/enterprise-dashboard"','/products/bitflow.webp',
  'href="/products/bitvault"', "Request approval", ...stages,...Object.values(scenarios).map(s=>s.name)])
  assert.ok(html.includes(token),"Missing "+token);
for (const url of ["/products/enterprise-dashboard",...Object.values(scenarios).map(s=>s.href)]) await get(url);
for(const path of ["/products","/products/bitvault","/sitemap.xml","/search?q=bitflow"])
  assert.ok((await (await get(path)).text()).includes(page),path);
const art=await get("/products/bitflow.webp");
assert.equal(art.headers.get("content-type"),"image/webp");
assert.deepEqual(Buffer.from(await art.arrayBuffer()),fs.readFileSync("public/products/bitflow.webp"));
console.log("BitFlow controls, links, artwork, enquiry markup, search and sitemap passed.");
