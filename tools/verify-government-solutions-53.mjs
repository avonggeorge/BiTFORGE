import assert from "node:assert/strict";
import fs from "node:fs";
import ts from "typescript";

const source = fs.readFileSync("src/experiences/solutions/government/permit.ts", "utf8");
const { outputText } = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 }
});
const model = {};
new Function("exports",outputText)(model);
const {events,roles,history,initialPermit,transition} = model;
const actions = [
  ...roles.map(role=>({type:"view",role})),
  ...events.map(event=>({type:"event",event})),
  ...[true,false].map(marked=>({type:"plan",marked})),
  ...["submit","return","approve","connection","reset"].map(type=>({type})),
];
const reachable = new Map();
function add(state) { reachable.set(JSON.stringify(state),state); }
add(initialPermit());
const outcomes = new Set();
let checks = 0;
for(const state of reachable.values()) {
  const {stage,role,event,marked,offline,wasReturned} = state;
  const applicant = role==="Applicant";
  const editing = applicant && (stage==="draft" || stage==="returned");
  const review = !applicant && ["submitted","resubmitted"].includes(stage);
  assert.equal(history(state).length, {
    draft:1, submitted:2, returned:3, resubmitted:4, approved:wasReturned ? 5 : 3
  }[stage]);
  if(stage==="approved") {
    assert.ok(marked);
    outcomes.add(event+":"+wasReturned);
  }
  for(const action of actions) {
    const expected = {...state};
    switch(action.type) {
      case "reset": Object.assign(expected,initialPermit());break;
      case "view": expected.role=action.role;break;
      case "connection": expected.offline=!offline;break;
      case "event": if(editing && stage==="draft") expected.event=action.event;break;
      case "plan": if(editing) expected.marked=action.marked;break;
      case "submit":
        if(!offline && editing) {
          if(stage==="draft") expected.stage="submitted";
          else if(marked) expected.stage="resubmitted";
        }
        break;
      case "return":
        if(!offline && review && !marked) { expected.stage="returned"; expected.wasReturned=true; }
        break;
      case "approve": if(!offline && review && marked) expected.stage="approved";break;
    }
    const next = transition(Object.freeze(state),action);
    assert.deepEqual(next,expected);
    add(next);
    checks++;
  }
}
assert.equal(outcomes.size,6);
console.log(checks,"permit transitions passed across",reachable.size,"states, including offline, role and approval checks.");
if (!process.argv[2]) process.exit(0);
async function get(path) {
  const res = await fetch(new URL(path,process.argv[2]),{redirect:"manual"});
  assert.equal(res.status,200,path);
  return res;
}
const page = "/solutions/government";
const html = await (await get(page)).text();
const destinations = ["/services/software-engineering","/services/digital-transformation","/services/cybersecurity","/solutions/smart-cities"];
for(const token of ["Government Solutions | BiTFORGE",'href="#permit"','id="permit"','href="#project"','id="project"',
  'name="email"', 'name="message"', 'href="/solutions#directory"',"/solutions/government.webp",
  ...events,...roles,...destinations.map(d=>'href="'+d+'"')])
  assert.ok(html.includes(token),"Missing "+token);
for(const path of destinations) await get(path);
for(const path of ["/solutions","/sitemap.xml","/search?q=government"])
  assert.ok((await (await get(path)).text()).includes(page),path);
const art=await get("/solutions/government.webp");
assert.equal(art.headers.get("content-type"),"image/webp");
assert.deepEqual(Buffer.from(await art.arrayBuffer()),fs.readFileSync("public/solutions/government.webp"));
console.log("Government Solutions, directory, service links, artwork, search, sitemap and enquiry markup passed.");
