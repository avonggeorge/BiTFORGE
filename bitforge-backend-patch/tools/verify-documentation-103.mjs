import assert from "node:assert/strict";
import fs from "node:fs";
import ts from "typescript";
import {createRequire} from "node:module";
const require=createRequire(import.meta.url);
function load(path,overrides={}){
 const {outputText}=ts.transpileModule(fs.readFileSync(path,"utf8"),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}});
 const exports={};new Function("exports","require",outputText)(exports,s=>Object.hasOwn(overrides,s)?overrides[s]:require(s));return exports;
}
const m=load("src/experiences/resources/documentation/reference.ts");
assert.equal(m.guides.length,6);
assert.equal(new Set(m.guides.map(g=>g.id)).size,6);
assert.equal(m.searchGuides("").length,6);
assert.equal(m.searchGuides("GET /api/health").some(g=>g.id==="health"),true);
assert.deepEqual(m.searchGuides("prisma inquiry persistence").map(g=>g.id),["architecture"]);
assert.equal(m.searchGuides("no-such-guide-xyz").length,0);
for(const g of m.guides){assert.equal(g.steps.length,3);assert.ok(g.code.length>10);assert.ok(m.searchGuides(g.title.toUpperCase()).includes(g));}
let mockCondition="normal",writes=0;
process.env.CONTACT_INQUIRIES_ENABLED="true";
const contract=load("src/lib/contact-contract.ts");
const contactHandler=load("src/server/contact-handler.ts",{"@/lib/contact-contract":contract});
const mockDb={inquiry:{create:async({data})=>{assert.deepEqual(data.notification,{create:{}});if(mockCondition==="unavailable")throw new Error("mock unavailable");writes++;}}};
const inquiries=load("src/server/inquiries.ts",{"./database":{db:mockDb}});
const handler=load("src/app/api/v1/contact/route.ts",{
 "@/server/contact-handler":contactHandler,
 "@/server/inquiries":inquiries,
 "@/server/rate-limit":{limit:async()=>mockCondition!=="limited"}
});
const bodies=[m.exampleBody, "", "{", "null", "[]","{}", JSON.stringify({name:"a",email:"a@b.com",category:"",message:"abcdefghij"}), JSON.stringify({name:"  a  ",email:"a@b.com",category:"",message:"   abcdefghij   "}), " ".repeat(12001), " ".repeat(12000)];
const sample=JSON.parse(m.exampleBody);
for(const [key,values] of Object.entries({name:[""," ", "a".repeat(120),"a".repeat(121),null,3],email:["invalid","x@example.com",null,"a".repeat(250)+"@x.com"],category:["","a".repeat(100),"a".repeat(101),null],message:["a".repeat(9),"a".repeat(10),"a".repeat(4000),"a".repeat(4001),null]}))
 for(const value of values)bodies.push(JSON.stringify({...sample,[key]:value}));
let n=0;
for(const raw of bodies)for(const condition of ["normal","limited","unavailable"]){
 mockCondition=condition;const before=writes;const expected=m.simulateContact(raw,condition);
 const actual=await handler.POST(new Request("http://localhost/api/v1/contact",{method:"POST",body:raw,headers:{"content-type":"application/json"}}));
 assert.equal(actual.status,expected.status,condition+" "+raw.slice(0,40));
 assert.deepEqual(await actual.json(),expected.body);
 assert.equal(writes-before,expected.status===201?1:0);n++;
}
for(const [i,p] of m.presets.entries())assert.equal(m.simulateContact(p.body,p.condition).status,[201,400,400,429,503][i]);
console.log(n+" simulator/actual-handler equivalence checks passed (mocked persistence and rate limit); six guide searches and five presets passed.");
if(!process.argv[2])process.exit(0);
const origin=process.argv[2];
async function get(path){const r=await fetch(new URL(path,origin),{redirect:"manual"});assert.equal(r.status,200,path);return r;}
const html=await(await get("/resources/documentation")).text();
for(const token of ["Documentation | BiTFORGE","guide-library","doc-search","api-playground","/api/health","/api/v1/contact","Simulation","6 technical guides"])assert.ok(html.toLowerCase().includes(token.toLowerCase()),token);
const live=await get("/api/health");assert.deepEqual(await live.json(),{status:"ok"});
for(const g of m.guides)await get(g.related);
for(const path of ["/resources/case-studies","/resources/white-papers","/contact/contact-us"]){assert.ok(html.includes('href="'+path+'"'),path);await get(path);}
for(const path of ["/resources","/sitemap","/search?q=documentation"])assert.ok((await(await get(path)).text()).includes('href="/resources/documentation"'),path);
assert.ok((await(await get("/sitemap.xml")).text()).includes("/resources/documentation"));
console.log("Documentation route, live health contract, related routes, search and sitemap passed. No live POST requests were made.");
