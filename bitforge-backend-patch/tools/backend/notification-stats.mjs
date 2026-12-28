import {PrismaClient} from "@prisma/client";
const db=new PrismaClient();
try {
  for(const status of ["NEW","REVIEWING","RESOLVED","ARCHIVED"]) console.log("Inquiry",status,await db.inquiry.count({where:{status}}));
  for(const status of ["PENDING","SENDING","SENT","DEAD"]) console.log("Notification",status,await db.notificationEvent.count({where:{status}}));
} catch {console.error("Unable to inspect database counts. Check migrations and database connectivity.");process.exitCode=1;}
finally {await db.$disconnect();}
