import {db} from "@/server/database";
import {checkRedis} from "@/server/rate-limit";
import {readiness} from "@/server/readiness";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export function GET() {
  // Select metadata only; also verify migrations installed the required tables/columns.
  return readiness([
    () => db.inquiry.findFirst({select:{id:true,status:true,updatedAt:true,submissionKey:true}}),
    () => db.notificationEvent.findFirst({select:{id:true,status:true,attempts:true,leaseUntil:true,leaseToken:true}}),
    checkRedis,
  ]);
}
