import assert from "node:assert/strict";
import fs from "node:fs";
import ts from "typescript";
const {outputText}=ts.transpileModule(fs.readFileSync("src/experiences/industries/finance/transaction.ts","utf8"),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}});
const exp={};new Function("exports",outputText)(exp);
const {snapshot,evaluate,opening,presets}=exp;
let configurations=0,states=0;
for(const credential of ["valid","revoked"]) for(const beneficiary of ["known","new"]) for(const review of ["pending","approved","rejected"]) for(const rail of ["available","unavailable"]) for(const amount of [2400,12000]){
 const settings={credential,beneficiary,review,rail,amount};
 const expected=credential==="revoked"||review==="rejected"?"Blocked":beneficiary==="new"&&review!=="approved"?"Review required":amount>opening.sender?"Blocked":rail==="unavailable"?"Queued":"Settled";
 const executed=evaluate(settings);
 assert.equal(executed.at(-1).status,expected);
 for(let progress=0;progress<=5;progress++){
  const s=snapshot(settings,progress);
  assert.equal(s.complete,progress>=executed.length);
  assert.equal(s.visible,Math.min(progress,executed.length));
  assert.equal(s.settled,s.complete&&expected==="Settled");
  assert.equal(s.balances.sender+s.balances.receiver,opening.sender+opening.receiver);
  assert.ok(s.balances.sender>=0);
  assert.equal(s.balances.sender,opening.sender-(s.settled?amount:0));
  assert.equal(s.balances.receiver,opening.receiver+(s.settled?amount:0));
  assert.equal(s.stages.length,4);
  assert.equal(s.stages.filter(stage=>stage.status!=="Not run").length,s.visible);
  states++;
 }
 configurations++;
}
assert.deepEqual(presets.map(p=>snapshot(p.settings,4).outcome),["Settled","Review required","Queued","Blocked","Blocked"]);
assert.deepEqual(snapshot(presets[0].settings,4).balances,{sender:7600,receiver:3900});
console.log(configurations+" transaction configurations and "+states+" progress states passed; ledger totals conserved.");
if(!process.argv[2]) process.exit(0);
async function get(path){const res=await fetch(new URL(path,process.argv[2]),{redirect:"manual"});assert.equal(res.status,200,path);return res;}
const html=await(await get("/industries/finance")).text();
for(const token of ['Finance | BiTFORGE','id="transaction-engine"','id="finance-future"','href="#transaction-engine"','Run transaction','Next stage','Simulated ledger','name="email"','name="message"','/industries/finance.webp','href="/industries/healthcare"','href="/technology/cybersecurity"','href="/technology/machine-learning"','href="/technology/quantum-research"']) assert.ok(html.includes(token),token);
for(const route of ["/industries","/search?q=finance","/sitemap"]) assert.ok((await(await get(route)).text()).includes('href="/industries/finance"'),route);
assert.ok((await(await get("/sitemap.xml")).text()).includes("/industries/finance"));
const art=await get("/industries/finance.webp");
assert.equal(art.headers.get("content-type"),"image/webp");
assert.deepEqual(Buffer.from(await art.arrayBuffer()),fs.readFileSync("public/industries/finance.webp"));
console.log("Finance route, related navigation, artwork, search, sitemap and inquiry markup passed.");
