import assert from "node:assert/strict";
import fs from "node:fs";
import ts from "typescript";

const source = fs.readFileSync("src/experiences/solutions/smart-cities/lights.ts", "utf8");
const { outputText } = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 }
});
const model = {};
new Function("exports",outputText)(model);
const {initialRoad,poles,update,reading,isOpen} = model;
assert.equal(new Set(poles).size,5);
const actions = ["lamp","signal","dispatch","repair","fail","verify"];
const expected = {
  normal:{lamp:"alert",signal:"alert"}, alert:{dispatch:"assigned"},
  assigned:{repair:"testing"}, testing:{verify:"restored",fail:"retry"},
  retry:{repair:"testing"}, restored:{lamp:"alert",signal:"alert"},
};
let checks=0;
for(const pole of poles) {
  const start=update(initialRoad(),{type:"select",pole});
  const pending=new Map([[JSON.stringify(start),start]]);
  for(const road of pending.values()) {
    const light=road.lights[pole];
    const r=reading(light);
    const open=!["normal","restored"].includes(light.stage);
    const lost=open && light.fault==="signal";
    assert.equal(isOpen(light),open);
    assert.equal(r.crew,!open ? "None" : lost ? "Network" : "Lighting");
    assert.equal(r.power,!open ? "60 W" : light.stage==="testing" ? "Checking" : lost ? "Unknown" : "0 W");
    assert.equal(r.link,light.stage==="testing" ? "Checking" : lost ? "Offline" : "Online");
    assert.equal(r.dark,open && !lost && light.stage!=="testing");
    assert.deepEqual(update(road,{type:"reset"}),initialRoad());
    for(const type of actions) {
      const before=structuredClone(road);
      const next=update(road,{type});
      assert.deepEqual(road,before);
      const target=expected[light.stage][type];
      if(!target) assert.deepEqual(next,road);
      else assert.deepEqual(next.lights[pole],{stage:target,fault:target==="alert"?type:light.fault});
      assert.equal(next.selected,pole);
      for(const other of poles) if(other!==pole) assert.deepEqual(next.lights[other],road.lights[other]);
      pending.set(JSON.stringify(next),next);
      checks++;
    }
  }
  assert.equal(pending.size,11);
}
let road=initialRoad();
for(const [i,pole] of poles.entries()) {
  road=update(road,{type:"select",pole});
  road=update(road,{type:i%2?"signal":"lamp"});
  road=update(road,{type:"dispatch"});
}
assert.equal(Object.values(road.lights).filter(isOpen).length,5);
for(const [i,pole] of [...poles].reverse().entries()) {
  road=update(road,{type:"select",pole});
  for(const type of ["repair","fail","repair","verify"]) road=update(road,{type});
  assert.equal(Object.values(road.lights).filter(isOpen).length,4-i);
}
console.log(checks,"streetlight transitions passed, plus simultaneous cases and failed checks.");
if (!process.argv[2]) process.exit(0);
async function get(path) {
  const res = await fetch(new URL(path,process.argv[2]),{redirect:"manual"});
  assert.equal(res.status,200,path);
  return res;
}
const page = "/solutions/smart-cities";
const html = await (await get(page)).text();
const destinations = ["/services/network-infrastructure","/services/cloud-infrastructure","/services/managed-services","/solutions/industry-4-0"];
for(const token of ["Smart Cities | BiTFORGE",'href="#streetlights"','id="streetlights"','href="#project"','id="project"',
  'name="email"', 'name="message"', 'href="/solutions#directory"',"/solutions/smart-cities.webp",
  "Marina Road","Simulate outage","Lose signal",...poles.map(p=>"Light "+p+", Operational"),...destinations.map(d=>'href="'+d+'"')])
  assert.ok(html.includes(token),"Missing "+token);
for(const path of destinations) await get(path);
for(const path of ["/solutions","/sitemap.xml","/search?q=smart"])
  assert.ok((await (await get(path)).text()).includes(page),path);
const art=await get("/solutions/smart-cities.webp");
assert.equal(art.headers.get("content-type"),"image/webp");
assert.deepEqual(Buffer.from(await art.arrayBuffer()),fs.readFileSync("public/solutions/smart-cities.webp"));
console.log("Smart Cities, directory, service links, artwork, search, sitemap and enquiry markup passed.");
