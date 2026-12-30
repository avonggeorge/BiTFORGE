import { db } from "@/server/database";
import { inquiryScope, type StudioActor } from "./access";

export function studioInquiries(actor: StudioActor, page?: number) {
  return db.inquiry.findMany({
    where: inquiryScope(actor),
    orderBy: [{ createdAt: "desc" }, { id: "desc" }],
    take: page === undefined ? 50 : 21,
    skip: page === undefined ? undefined : (page - 1) * 20,
    select: { id: true, name: true, email: true, category: true, message: true, status: true, assignedToId: true },
  });
}
