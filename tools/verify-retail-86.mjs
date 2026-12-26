import assert from "node:assert/strict";
import fs from "node:fs";
import ts from "typescript";
const {outputText}=ts.transpileModule(fs.readFileSync("src/experiences/industries/retail/fulfilment.ts","utf8"),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}});
const m={};new Function("exports",outputText)(m);
const {cases,allocate}=m;
let tests=0;
const compare=(a,b)=>{for(let i=0;i<a.length;i++)if(a[i]!==b[i])return a[i]-b[i];return 0;};
const rank=(alloc,policy)=>{const n=alloc.filter(v=>v>0).length,latest=Math.max(0,...alloc.map((v,i)=>v?[1,2,4][i]:0)),weighted=alloc.reduce((sum,v,i)=>sum+v*[1,2,4][i],0);return policy==="fastest"?[latest,weighted,n]:[n,latest,weighted];};
for(const s of cases)for(let qty=1;qty<=12;qty++)for(const policy of ["fastest","consolidated"])for(const partial of [true,false]){
 const a=allocate(s.id,qty,policy,partial);
 const eligible=s.stock.map((v,i)=>s.verified[i]?Math.min(v,s.capacity[i]):0);
 const max=Math.min(qty,eligible.reduce((x,y)=>x+y,0));
 assert.equal(a.fulfilled,partial||max===qty?max:0);
 assert.equal(a.unfilled+a.fulfilled,qty);
 assert.equal(a.nodes.reduce((sum,p)=>sum+p.reserved,0),a.fulfilled);
 for(const p of a.nodes){assert.ok(p.reserved>=0&&p.reserved<=Math.min(p.stock,p.capacity));if(!p.verified)assert.equal(p.reserved,0);}
 const winner=a.nodes.map(p=>p.reserved);
 for(let x=0;x<=eligible[0];x++)for(let y=0;y<=eligible[1];y++)for(let z=0;z<=eligible[2];z++){
  if(x+y+z===a.fulfilled)assert.ok(compare(rank(winner,policy),rank([x,y,z],policy))<=0);
 }
 tests++;
}
assert.deepEqual(allocate("normal",8,"fastest",false).nodes.map(p=>p.reserved),[5,3,0]);
assert.deepEqual(allocate("normal",8,"consolidated",false).nodes.map(p=>p.reserved),[0,8,0]);
assert.equal(allocate("disruption",8,"fastest",false).fulfilled,0);
assert.equal(allocate("disruption",8,"fastest",true).fulfilled,5);
assert.equal(allocate("unverified",8,"fastest",true).fulfilled,0);
console.log(tests+" fulfilment configurations passed, including exhaustive allocation optimality, stock, dispatch capacity, provenance and partial-order consent.");
if(!process.argv[2])process.exit(0);
async function get(path){const r=await fetch(new URL(path,process.argv[2]),{redirect:"manual"});assert.equal(r.status,200,path);return r;}
const html=await(await get("/industries/retail")).text();
for(const token of ['Retail | BiTFORGE','id="retail-lab"','id="retail-future"','href="#retail-lab"','Confirm demo reservation','Release reservation','name="email"','name="message"','/industries/retail.webp','href="/industries/telecommunications"','href="/industries/energy"','href="/technology/generative-ai"','href="/services/automation"'])assert.ok(html.includes(token),token);
for(const route of ["/industries","/search?q=retail","/sitemap"])assert.ok((await(await get(route)).text()).includes('href="/industries/retail"'),route);
assert.ok((await(await get("/sitemap.xml")).text()).includes("/industries/retail"));
const art=await get("/industries/retail.webp");assert.equal(art.headers.get("content-type"),"image/webp");assert.deepEqual(Buffer.from(await art.arrayBuffer()),fs.readFileSync("public/industries/retail.webp"));
console.log("Retail route, artwork, inquiry, search, sitemap and related links passed.");
