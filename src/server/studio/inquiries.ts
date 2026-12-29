import { db } from "@/server/database";
import { inquiryScope, type StudioActor } from "./access";

export function studioInquiries(actor: StudioActor) {
  return db.inquiry.findMany({
    where: inquiryScope(actor),
    orderBy: [{ createdAt: "desc" }, { id: "desc" }],
    take: 50,
    select: { id: true, name: true, email: true, category: true, message: true, status: true, assignedToId: true },
  });
}
