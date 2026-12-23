import assert from "node:assert/strict";
import fs from "node:fs";
import ts from "typescript";

const source = fs.readFileSync("src/experiences/products/integrations/delivery.ts", "utf8");
const { outputText } = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 }
});
const model = {};
new Function("exports",outputText)(model);
const {samples, tests, mapEvent, begin, advance, guidance}=model;
const routes={
  normal:["ready","created","matched"],
  expired:["ready","blocked","renewed","created","matched"],
  lost:["ready","unknown","matched"],
};
assert.deepEqual(Object.keys(tests),Object.keys(routes));
assert.deepEqual(Object.keys(samples),["network","cloud"]);
for (const [key,sample] of Object.entries(samples)) {
  const fields=mapEvent(sample.event);
  assert.equal(fields.external_id,sample.event.event_id);
  assert.equal(fields.queue,key==="network"?"Network operations":"Cloud operations");
  assert.equal(fields.reported_at,key==="network"?"09:08 WAT":"10:05 WAT");
  assert.equal(fields.description,sample.event.detail);
  assert.deepEqual(mapEvent({...sample.event,secret:"excluded"}),fields);
  assert.ok(!JSON.stringify(fields).includes(sample.event.internal_note));
  assert.ok(!("internal_note" in fields));
  for (const [test,path] of Object.entries(routes)) {
    let state=begin(key,test);
    for (const [i,phase] of path.entries()) {
      assert.equal(state.phase,phase);
      assert.ok(guidance[phase].action);
      assert.equal(state.attempts,test==="expired" && i>1 ? i-1 : i);
      assert.equal(state.history.length,i);
      if (["ready","blocked","renewed"].includes(phase)) assert.equal(state.ticket,null);
      else assert.deepEqual(state.ticket,{id:sample.ticket,fields});
      const next=advance(state);
      if (state.ticket) assert.equal(next.ticket,state.ticket);
      if (phase==="matched") assert.equal(next,state);
      state=next;
    }
    assert.match(state.history.at(-1),/200 · Matched/);
    assert.equal(begin(key,test).ticket,null);
  }
}
console.log("Two sources, six delivery paths, expired access, lost responses, duplicate prevention and field selection passed.");
if(!process.argv[2])process.exit(0);
async function get(path) {
  const res=await fetch(new URL(path,process.argv[2]),{redirect:"manual"});
  assert.equal(res.status,200,path);
  return res;
}
const page="/products/integrations";
const html=await (await get(page)).text();
for(const token of ["Integrations | BiTFORGE",'href="#delivery"','id="delivery"','href="#project"','id="project"','href="#fields"','id="fields"',
  'name="email"','name="message"','href="/products#explorer"','href="/technology"','/products/integrations.webp',
  'Download ticket JSON', 'Send event',...Object.values(tests),...Object.values(samples).map(s=>s.label)])
  assert.ok(html.includes(token),"Missing "+token);
for(const [route,anchor] of [["/products/bitflow","workflow"],["/products/enterprise-dashboard","desk"]]){
  assert.ok(html.includes(route+"#"+anchor),route);
  assert.ok((await (await get(route)).text()).includes('id="'+anchor+'"'),anchor);
}
await get("/technology");
for(const path of ["/products","/products/enterprise-dashboard","/sitemap.xml","/search?q=integrations"])
  assert.ok((await (await get(path)).text()).includes(page),path);
const art=await get(page+".webp");
assert.equal(art.headers.get("content-type"),"image/webp");
assert.deepEqual(Buffer.from(await art.arrayBuffer()),fs.readFileSync("public/products/integrations.webp"));
console.log("Integration controls, JSON link, product destinations, enquiry markup, search, sitemap and artwork passed.");
