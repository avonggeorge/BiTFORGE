import {PrismaClient} from "@prisma/client";
import {processNotification,webhookConfig,webhookSender} from "./notification-queue.mjs";
import {setTimeout as sleep} from "node:timers/promises";

let config;
try {config=webhookConfig();} catch {console.error("Worker configuration invalid. No notifications attempted.");process.exitCode=1;}
if(!config && !process.exitCode) console.log("Notification worker disabled. No notifications attempted.");
if(config){
  const db=new PrismaClient();
  let stopping=false;
  for(const signal of ["SIGINT","SIGTERM"]) process.on(signal,()=>{stopping=true;});
  const once=process.argv.includes("--once");
  const sender=webhookSender(config);
  try {
    do {
      const result=await processNotification(db,sender);
      console.log("Notification worker:",result);
      if(!once&&!stopping) await sleep(result==="idle"?5000:500);
    } while(!once&&!stopping);
  } catch {
    console.error("Notification worker stopped after a database or processing failure.");
    process.exitCode=1;
  } finally {await db.$disconnect();}
}
