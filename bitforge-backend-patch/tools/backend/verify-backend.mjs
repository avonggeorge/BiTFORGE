import assert from "node:assert/strict";
import fs from "node:fs";
import ts from "typescript";
import {createRequire} from "node:module";
import {claimNotification,processNotification,retryDelay,MAX_ATTEMPTS,webhookConfig,webhookSender} from "./notification-queue.mjs";
const require=createRequire(import.meta.url);
function load(path,imports={}){
 const {outputText}=ts.transpileModule(fs.readFileSync(path,"utf8"),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}});
 const exports={};new Function("exports","require",outputText)(exports,id=>imports[id]??require(id));return exports;
}
const deadline=load("src/server/deadline.ts");
const {readiness}=load("src/server/readiness.ts",{"./deadline":deadline});
for(const [checks,expected] of [[[async()=>1,async()=>2],200],[[async()=>{throw Error("private url");}],503],[[()=>new Promise(()=>{})],503]]){
 const out=await readiness(checks,20);assert.equal(out.status,expected);assert.equal(out.headers.get("cache-control"),"no-store");
 assert.deepEqual(await out.json(),{status:expected===200?"ready":"unavailable"});
}
let nested;
const {persistInquiry}=load("src/server/inquiries.ts",{"./database":{db:{inquiry:{create:async arg=>{nested=arg;return{id:"id"}}}}}});
const payload={name:"Synthetic",email:"test@example.invalid",category:"Contact",message:"Synthetic inquiry test."};
assert.deepEqual(await persistInquiry(payload),{id:"id"});
assert.deepEqual(nested,{data:{...payload,notification:{create:{}}},select:{id:true}});

// A small in-memory model exercises conditional transitions, not SQL execution.
function matches(row,where){
 return Object.entries(where).every(([k,v])=>{
   if(k==="OR")return v.some(w=>matches(row,w));
   if(v!==null&&typeof v==="object"){
     if("lt" in v)return row[k]<v.lt;
     if("lte" in v)return row[k]!==null&&row[k]<=v.lte;
     if("gte" in v)return row[k]>=v.gte;
   }
   return row[k]===v;
 });
}
function mockQueue(base){
 const state={id:"ev",inquiryId:"inq",status:"PENDING",attempts:0,availableAt:base,createdAt:base,leaseToken:null,leaseUntil:null,...{}};
 return {state,db:{notificationEvent:{
  findFirst:async({where})=>matches(state,where)?{id:state.id,inquiryId:state.inquiryId,attempts:state.attempts,createdAt:state.createdAt}:null,
  updateMany:async({where,data})=>{
   if(!matches(state,where))return {count:0};
   for(const [k,v] of Object.entries(data))state[k]=v&&typeof v==="object"&&"increment" in v?state[k]+v.increment:v;
   return {count:1};
  },
 }}};
}
const base=new Date("2026-12-28T00:00:00Z");
let now=base;
const clock=()=>now;
{
 const {state,db}=mockQueue(base);
 const claimed=await Promise.all([claimNotification(db,base),claimNotification(db,base)]);
 assert.equal(claimed.filter(Boolean).length,1);assert.equal(state.attempts,1);
 assert.equal(await claimNotification(db,base),null);
 now=new Date(base.getTime()+61_000);
 const re=await claimNotification(db,now);assert.equal(re.attempts,2);assert.notEqual(re.leaseToken,claimed.find(Boolean).leaseToken);
}
{
 now=base;const {state,db}=mockQueue(base);
 assert.equal(await processNotification(db,async()=>({ok:false,retryable:true,code:"HTTP_5XX"}),{clock}),"retry");
 assert.equal(state.status,"PENDING");assert.equal(state.availableAt.getTime(),base.getTime()+retryDelay(1));
 assert.equal(await processNotification(db,async()=>({ok:true}),{clock}),"idle");
 now=state.availableAt;
 assert.equal(await processNotification(db,async()=>({ok:true}),{clock}),"sent");
 assert.equal(state.status,"SENT");assert.equal(state.leaseToken,null);
}
{
 now=base;const {state,db}=mockQueue(base);
 for(let i=1;i<=MAX_ATTEMPTS;i++){
  assert.equal(await processNotification(db,async()=>{throw Error("secret");},{clock}),i===MAX_ATTEMPTS?"dead":"retry");
  assert.equal(state.lastError,"NETWORK");now=state.availableAt;
 }
 assert.equal(await processNotification(db,async()=>({ok:true}),{clock}),"idle");
}
{
 now=base;const {state,db}=mockQueue(base);
 state.attempts=MAX_ATTEMPTS-1;await claimNotification(db,base);
 now=new Date(base.getTime()+61_000);assert.equal(await claimNotification(db,now),null);assert.equal(state.status,"DEAD");
}
{
 now=base;const {state,db}=mockQueue(base);
 assert.equal(await processNotification(db,async()=>({ok:false,retryable:false,code:"HTTP_4XX"}),{clock}),"dead");assert.equal(state.attempts,1);
}
{
 now=base;const {state,db}=mockQueue(base);
 const result=await processNotification(db,async()=>{now=new Date(base.getTime()+61_000);await claimNotification(db,now);return {ok:true};},{clock});
 assert.equal(result,"lease-lost");assert.equal(state.status,"SENDING");
}
const token="x".repeat(32);
assert.equal(webhookConfig({}),null);
for(const url of ["http://example.org","https://user:pass@example.org","https://example.org/#x","https://example.org/?x=1"])
 assert.throws(()=>webhookConfig({NOTIFICATION_WORKER_ENABLED:"true",NOTIFICATION_WEBHOOK_URL:url,NOTIFICATION_WEBHOOK_TOKEN:token}));
const cfg=webhookConfig({NOTIFICATION_WORKER_ENABLED:"true",NOTIFICATION_WEBHOOK_URL:"https://example.org/notifications",NOTIFICATION_WEBHOOK_TOKEN:token});
for(const status of [200,202,204,400,401,408,429,500,503]){
 const sender=webhookSender(cfg,async(url,options)=>{
  assert.equal(url,cfg.url);assert.equal(options.redirect,"error");assert.equal(options.headers["Idempotency-Key"],"ev");
  assert.equal(options.headers.Authorization,"Bearer "+token);
  assert.deepEqual(JSON.parse(options.body),{type:"inquiry.received",eventId:"ev",inquiryId:"inq",createdAt:base.toISOString()});
  return new Response(null,{status});
 });
 const result=await sender({id:"ev",inquiryId:"inq",createdAt:base,...payload});
 assert.equal(result.ok,status<300);if(status>=400)assert.equal(result.retryable,status===408||status===429||status>=500);
}
console.log("Readiness, atomic persistence adapter, queue claim/fencing, retry/dead-letter and privacy-safe webhook tests passed (in-memory/injected dependencies).");
