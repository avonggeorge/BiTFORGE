import assert from "node:assert/strict";
import fs from "node:fs";
import ts from "typescript";

const source = fs.readFileSync("src/experiences/products/bitcore/incident.ts", "utf8");
const { outputText } = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 }
});
const model = {};
new Function("exports",outputText)(model);
const {cases, labels, nodes, stages, snapshot, start, transition} = model;
const [a,b]=cases;
const expected = {
  report:{trace:"link"}, link:{backup:"tested",escalate:"link"}, tested:{approve:"approved"},
  approved:{switch:"switched"}, switched:{verify:"recovered"}, recovered:{compare:"report"},
  app:{backup:"app",escalate:"assigned"}, assigned:{repair:"repaired"}, repaired:{verify:"resolved"},
  resolved:{compare:"report"},
};
const checks = [...Object.keys(labels),...cases,"reset"];
assert.deepEqual(Object.keys(stages).sort(),Object.keys(expected).sort());
let total=0;
for(const scenario of cases) {
  const reachable=[start(scenario)];
  const seen=new Set();
  while(reachable.length) {
    const state=Object.freeze(reachable.pop());
    const {phase,hint}=state;
    if(seen.has(phase+hint)) continue;
    seen.add(phase+hint);
    const data=snapshot(phase);
    assert.deepEqual(stages[phase].actions,Object.keys(expected[phase]));
    assert.equal(data.verified,["recovered","resolved"].includes(phase));
    assert.equal(data.reachable,["switched","repaired","recovered","resolved"].includes(phase));
    for (const node of nodes) assert.ok(data.states[node] && data.details[node]);
    assert.equal(data.sites.length,3);
    if(data.verified) assert.deepEqual(data.sites,["Online","Online","Online"]);
    for(const action of checks){
      const next=transition(state,action);
      total++;
      if(action==="reset" || cases.includes(action)) assert.deepEqual(next,start(action==="reset"?scenario:action));
      else if(!stages[phase].actions.includes(action)) assert.equal(next,state);
      else if(action==="compare") assert.deepEqual(next,start(scenario===a?b:a));
      else {
        const target=action==="trace" && scenario===b?"app":expected[phase][action];
        assert.equal(next.phase,target);
        assert.equal(next.scenario,scenario);
        assert.equal(Boolean(next.hint),target===phase);
        reachable.push(next);
      }
    }
  }
  assert.ok(seen.has(scenario===a?"recovered":"resolved"));
}
assert.deepEqual(snapshot("link").sites,["Offline","Online","Online"]);
assert.deepEqual(snapshot("app").sites,Array(3).fill("Error 503"));
assert.equal(snapshot("recovered").primary,"failed");
assert.equal(snapshot("recovered").backup,"active");
assert.equal(snapshot("resolved").primary,"active");
assert.equal(snapshot("resolved").backup,"standby");
assert.equal(snapshot("approved").backup,"ready");
console.log(total,"BitCore transitions passed, including wrong turns, approval, test orders and both recovery paths.");
if(!process.argv[2])process.exit(0);
async function get(path) {
  const res=await fetch(new URL(path,process.argv[2]),{redirect:"manual"});
  assert.equal(res.status,200,path);
  return res;
}
const page="/products/bitcore";
const html=await (await get(page)).text();
for(const token of ["BitCore | BiTFORGE",'href="#map"','id="map"','href="#project"','id="project"',
  'name="email"','name="message"','href="/products#explorer"','href="/products/bitai"','/products/bitcore.webp',
  "Trace the fault","Incident A","Incident B",...nodes.map(n=>'data-node="'+n+'"')])
  assert.ok(html.includes(token),"Missing "+token);
await get("/products/bitai");
for(const path of ["/products","/sitemap.xml","/search?q=bitcore"])
  assert.ok((await (await get(path)).text()).includes(page),path);
const art=await get("/products/bitcore.webp");
assert.equal(art.headers.get("content-type"),"image/webp");
assert.deepEqual(Buffer.from(await art.arrayBuffer()),fs.readFileSync("public/products/bitcore.webp"));
console.log("BitCore route, map, links, search, sitemap, artwork and enquiry markup passed.");
