// Queue runner uses Prisma's conditional updates for an optimistic, token-fenced lease.
// It can run independently from Next.js and uses only server-configured destinations.
import {randomUUID} from "node:crypto";

export const MAX_ATTEMPTS = 8;
const LEASE_MS = 60_000;
export function retryDelay(attempt) {
  return Math.min(60 * 60_000, 30_000 * 2 ** Math.max(0, attempt - 1));
}

export async function claimNotification(db, now = new Date()) {
  // Expired final attempts cannot be retried indefinitely. Delivery may have happened.
  await db.notificationEvent.updateMany({
    where:{status:"SENDING",leaseUntil:{lte:now},attempts:{gte:MAX_ATTEMPTS}},
    data:{status:"DEAD",leaseToken:null,leaseUntil:null,lastError:"LEASE_EXPIRED_FINAL_ATTEMPT"},
  });
  const eligible = {
    attempts:{lt:MAX_ATTEMPTS},
    OR:[
      {status:"PENDING",availableAt:{lte:now}},
      {status:"SENDING",leaseUntil:{lte:now}},
    ],
  };
  const event = await db.notificationEvent.findFirst({
    where:eligible,orderBy:[{availableAt:"asc"},{id:"asc"}],
    select:{id:true,inquiryId:true,attempts:true,createdAt:true},
  });
  if(!event) return null;
  const leaseToken=randomUUID();
  const result=await db.notificationEvent.updateMany({
    where:{...eligible,id:event.id,attempts:event.attempts},
    data:{status:"SENDING",attempts:{increment:1},leaseToken,leaseUntil:new Date(now.getTime()+LEASE_MS)},
  });
  return result.count===1 ? {...event,attempts:event.attempts+1,leaseToken} : null;
}

const failureCode = code => ["HTTP_4XX","HTTP_5XX","HTTP_OTHER","NETWORK"].includes(code) ? code : "NETWORK";
export async function processNotification(db, deliver, {clock=()=>new Date()}={}) {
  const event=await claimNotification(db,clock());
  if(!event) return "idle";
  let result;
  try { result=await deliver(event); }
  catch { result={ok:false,retryable:true,code:"NETWORK"}; }
  const now=clock();
  const where={id:event.id,status:"SENDING",leaseToken:event.leaseToken};
  if(result?.ok===true){
    const saved=await db.notificationEvent.updateMany({where,data:{
      status:"SENT",deliveredAt:now,leaseUntil:null,leaseToken:null,lastError:null,
    }});
    return saved.count===1 ? "sent" : "lease-lost";
  }
  const terminal=result?.retryable===false || event.attempts>=MAX_ATTEMPTS;
  const saved=await db.notificationEvent.updateMany({where,data:{
    status:terminal?"DEAD":"PENDING",
    availableAt:new Date(now.getTime()+retryDelay(event.attempts)),
    leaseUntil:null,leaseToken:null,lastError:failureCode(result?.code),
  }});
  return saved.count!==1 ? "lease-lost" : terminal ? "dead" : "retry";
}

export function webhookConfig(env=process.env){
  if(env.NOTIFICATION_WORKER_ENABLED!=="true") return null;
  if(!env.NOTIFICATION_WEBHOOK_URL || !env.NOTIFICATION_WEBHOOK_TOKEN || env.NOTIFICATION_WEBHOOK_TOKEN.length<32)
    throw new Error("Notification configuration missing");
  const url=new URL(env.NOTIFICATION_WEBHOOK_URL);
  if(url.protocol!=="https:"||url.username||url.password||url.hash||url.search)
    throw new Error("Use a configured HTTPS notification endpoint without credentials, query or fragment");
  return {url:url.href,token:env.NOTIFICATION_WEBHOOK_TOKEN};
}

export function webhookSender(config, transport=fetch){
  return async event => {
    try {
      const response=await transport(config.url,{
        method:"POST",redirect:"error",signal:AbortSignal.timeout(10_000),
        headers:{"Content-Type":"application/json",Authorization:"Bearer "+config.token,"Idempotency-Key":event.id},
        // No inquiry names, email addresses, message bodies, or category enter the webhook.
        body:JSON.stringify({type:"inquiry.received",eventId:event.id,inquiryId:event.inquiryId,createdAt:event.createdAt.toISOString()}),
      });
      if(response.body) void response.body.cancel().catch(()=>{});
      if(response.ok) return {ok:true};
      const status=response.status;
      return {ok:false,retryable:status===408||status===429||status>=500,
        code:status>=500?"HTTP_5XX":status>=400?"HTTP_4XX":"HTTP_OTHER"};
    } catch { return {ok:false,retryable:true,code:"NETWORK"}; }
  };
}
