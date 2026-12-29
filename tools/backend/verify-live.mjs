import assert from "node:assert/strict";
import {randomUUID,createHmac,randomBytes} from "node:crypto";
import {PrismaClient} from "@prisma/client";
import {createClient} from "redis";
import {processNotification,claimNotification} from "./notification-queue.mjs";

// Require explicit opt-in and a dedicated disposable local database. Never run against production.
const loopback = host => ["localhost","127.0.0.1","[::1]"].includes(host);
const database = new URL(process.env.DATABASE_URL||"postgresql://localhost/invalid");
const redisUrl = new URL(process.env.REDIS_URL||"redis://localhost");
const base=new URL(process.argv[2]||"http://127.0.0.1:3000");
assert.equal(process.env.BITFORGE_LIVE_TEST,"true","Set BITFORGE_LIVE_TEST=true for disposable local testing");
assert.ok(loopback(database.hostname) && database.pathname==="/bitforge_test","Use dedicated local database bitforge_test");
assert.ok(loopback(redisUrl.hostname) && loopback(base.hostname) && base.protocol==="http:","Loopback test services only");
assert.equal(process.env.TRUST_PROXY_HEADERS,"true","Use TRUST_PROXY_HEADERS=true for the isolated local test server; never expose that server directly");
const secret=process.env.RATE_LIMIT_SECRET;
assert.ok(secret && secret.length>=32,"Test rate-limit secret must contain at least 32 characters");
const bytes=randomBytes(3);
const ip="10."+[...bytes].join(".");
const key="bf:contact:"+createHmac("sha256",secret).update(ip).digest("hex");
const db=new PrismaClient();
const redis=createClient({url:redisUrl.href,socket:{connectTimeout:3000,reconnectStrategy:false}});
redis.on("error",()=>{});
const email="studio141-"+randomUUID()+"@example.invalid";
const payload={name:"Synthetic QA",email,category:"Studio 14.1 integration test",message:"Synthetic test record; safe to delete."};
const headers={"Content-Type":"application/json","X-Forwarded-For":ip};
const submissionKey = randomUUID();
const post = (body, submission = submissionKey) => fetch(new URL("/api/v1/contact", base), {
  method: "POST",
  headers: { ...headers, "Idempotency-Key": submission },
  body: typeof body === "string" ? body : JSON.stringify(body),
  signal: AbortSignal.timeout(15_000),
});
try {
 await redis.connect();
 assert.equal(await db.inquiry.count(),0,"Disposable test database must be empty");
 assert.equal(await db.notificationEvent.count(),0,"Disposable test queue must be empty");
 const ready=await fetch(new URL("/api/ready",base),{signal:AbortSignal.timeout(15_000)});
 assert.equal(ready.status,200);assert.deepEqual(await ready.json(),{status:"ready"});
 const submissions = await Promise.all([post(payload), post(payload)]);
 assert.deepEqual(submissions.map(response => response.status), [201, 201]);
 const [receipt, replay] = await Promise.all(submissions.map(response => response.json()));
 assert.deepEqual(receipt, replay);
 assert.deepEqual(Object.keys(receipt).sort(), ["ok", "reference"]);
 assert.equal(receipt.ok, true);
 assert.equal((await post({...payload, name: "Changed"})).status, 409);
 assert.equal((await post("{")).status, 400);
 assert.equal((await post(" ".repeat(12001))).status, 413);
 assert.equal((await post(payload, "invalid")).status, 400);
 const row=await db.inquiry.findFirst({where:{email},include:{notification:true}});
 assert.ok(row,"API must persist to the test database");
 assert.equal(receipt.reference, row.id);
 assert.equal(row.status, "NEW");
 for (const field of ["name", "email", "category", "message"]) assert.equal(row[field], payload[field]);
 assert.equal(row.notification?.status, "PENDING");
 for(let i=0;i<4;i++)assert.equal((await post({name:"bad"})).status,400);
 const rejected=await post(payload);assert.equal(rejected.status,429);assert.equal(rejected.headers.get("retry-after"),"60");
 assert.equal(await db.inquiry.count(),1);assert.equal(await db.notificationEvent.count(),1);
 assert.equal(await redis.get(key),"11");
 const claims=await Promise.all([claimNotification(db),claimNotification(db)]);
 assert.equal(claims.filter(Boolean).length,1,"Concurrent claims must not duplicate an event");
 const claimed=claims.find(Boolean);assert.equal(claimed.id,row.notification.id);
 // Force the synthetic lease to expire and exercise the real database claim/finalize path.
 await db.notificationEvent.update({where:{id:claimed.id},data:{leaseUntil:new Date(Date.now()-1000)}});
 let deliveries=0;
 const result=await processNotification(db,async ev=>{assert.equal(ev.id,claimed.id);deliveries++;return {ok:true};});
 assert.equal(result,"sent");assert.equal(deliveries,1);
 const delivered=await db.notificationEvent.findUnique({where:{id:claimed.id}});
 assert.equal(delivered.status,"SENT");assert.equal(delivered.attempts,2);assert.ok(delivered.deliveredAt);
 assert.equal(await processNotification(db,async()=>{throw Error("must not send twice");}),"idle");
 await redis.del(key);
 const fresh = await post(payload, randomUUID());
 assert.equal(fresh.status, 201);
 const freshReceipt = await fresh.json();
 assert.notEqual(freshReceipt.reference, receipt.reference);
 assert.equal(await db.inquiry.count(), 2);
 assert.equal(await db.notificationEvent.count(), 2);
 assert.equal(await processNotification(db, async () => ({ok:false, retryable:true, code:"HTTP_5XX"})), "retry");
 const deferred = await db.notificationEvent.findUnique({where:{inquiryId:freshReceipt.reference}});
 assert.equal(deferred.status, "PENDING");
 assert.ok(deferred.availableAt.getTime() > Date.now());
 await db.notificationEvent.update({where:{id:deferred.id},data:{availableAt:new Date(0)}});
 assert.equal(await processNotification(db, async () => ({ok:false, retryable:false, code:"HTTP_4XX"})), "dead");
 assert.equal((await db.notificationEvent.findUnique({where:{id:deferred.id}})).status, "DEAD");
 console.log("Live PostgreSQL/Redis checks passed: readiness, atomic persistence, concurrent replay, conflicting payload, input errors, 429, fresh key, and notification claims, lease recovery, retry, and terminal failure.");
} finally {
 // Clean only the uniquely identified synthetic inquiry and our rate key.
 try {await db.inquiry.deleteMany({where:{email}});} finally {
  if(redis.isReady)await redis.del(key).catch(()=>{});
  if(redis.isOpen)await redis.disconnect().catch(()=>{});
  await db.$disconnect();
 }
}
