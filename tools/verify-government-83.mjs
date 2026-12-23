import assert from "node:assert/strict";
import fs from "node:fs";
import ts from "typescript";
const {outputText}=ts.transpileModule(fs.readFileSync("src/experiences/industries/government/civic.ts","utf8"),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}});
const m={};new Function("exports",outputText)(m);
const {snapshot,evaluate,presets}=m;
let combinations=0,states=0;
for(const channel of ["digital","assisted"]) for(const permission of [true,false]) for(const evidence of ["verified","missing","revoked"]) for(const attendees of [12,36]) for(const slot of ["open","occupied"]){
 const s={channel,permission,evidence,attendees,slot};
 const expected=!permission?"Paused":evidence!=="verified"?"Needs evidence":attendees>30?"Needs revision":slot==="occupied"?"Waitlisted":"Received";
 const staged=evaluate(s);
 assert.equal(staged.outcome,expected);
 for(const submitted of [true,false]) for(const review of [true,false]){
  const result=snapshot(s,submitted,review);
  assert.equal(result.outcome,submitted?expected:"Ready");
  const canReview=submitted&&permission&&["Needs evidence","Needs revision","Waitlisted"].includes(expected);
  assert.equal(result.canReview,canReview);
  assert.equal(result.reviewed,canReview&&review);
  assert.equal(result.steps.filter(x=>x.status!=="Not run").length,submitted?staged.steps.length:0);
  assert.equal(result.steps.filter(x=>x.status==="Stopped").length,submitted&&expected!=="Received"?1:0);
  const other=snapshot({...s,channel:channel==="digital"?"assisted":"digital"},submitted,review);
  assert.equal(other.outcome,result.outcome);
  assert.equal(other.reviewed,result.reviewed);
  states++;
 }
 combinations++;
}
assert.deepEqual(presets.map(p=>snapshot(p.settings,true,false).outcome),["Received","Received","Needs evidence","Needs evidence","Needs revision","Waitlisted","Paused"]);
console.log(combinations+" civic configurations and "+states+" review/submission states passed, including channel parity.");
if(!process.argv[2])process.exit(0);
async function get(path){const r=await fetch(new URL(path,process.argv[2]),{redirect:"manual"});assert.equal(r.status,200,path);return r;}
const html=await(await get("/industries/government")).text();
for(const token of ['Government | BiTFORGE','id="civic-lab"','id="civic-future"','href="#civic-lab"','Submit demo request','Request demo review','Published demo rules','name="email"','name="message"','/industries/government.webp','href="/industries/healthcare"','href="/industries/education"','href="/technology/cybersecurity"','href="/technology/digital-twins"','href="/technology/generative-ai"']) assert.ok(html.includes(token),token);
for(const route of ["/industries","/search?q=government","/sitemap"]) assert.ok((await(await get(route)).text()).includes('href="/industries/government"'),route);
assert.ok((await(await get("/sitemap.xml")).text()).includes("/industries/government"));
const art=await get("/industries/government.webp");
assert.equal(art.headers.get("content-type"),"image/webp");assert.deepEqual(Buffer.from(await art.arrayBuffer()),fs.readFileSync("public/industries/government.webp"));
console.log("Government route, related links, artwork, search, sitemap and inquiry markup passed.");
