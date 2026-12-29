import { z } from "zod";
import { db } from "@/server/database";
import { can, inquiryScope } from "@/server/studio/access";
import { guardStudio, studioJson, studioReply } from "@/server/studio/http";

const changes = z.strictObject({
  status: z.enum(["NEW", "REVIEWING", "RESOLVED", "ARCHIVED"]).optional(),
  assignedToId: z.string().min(1).max(128).nullable().optional(),
}).refine(value => value.status !== undefined || value.assignedToId !== undefined);

export async function PATCH(request: Request, context: { params: Promise<{ id: string }> }) {
  const actor = await guardStudio(request, "reviewInquiries");
  if (actor instanceof Response) return actor;

  const input = changes.safeParse(await studioJson(request));
  if (!input.success) return studioReply({ error: "Invalid inquiry changes" }, 400);
  const { status, assignedToId } = input.data;
  if (assignedToId !== undefined && !can(actor, "assignInquiries")) {
    return studioReply({ error: "Access denied" }, 403);
  }

  const { id } = await context.params;
  const outcome = await db.$transaction(async tx => {
    if (assignedToId && !await tx.user.findFirst({ where: { id: assignedToId, active: true, role: "SUPPORT" }, select: { id: true } })) {
      return "invalid";
    }

    const updated = await tx.inquiry.updateMany({
      where: { id, ...inquiryScope(actor) },
      data: { status, assignedToId },
    });
    if (!updated.count) return "missing";

    if (status) {
      await tx.studioAuditEvent.create({ data: { actorId: actor.id, action: "INQUIRY_STATUS_" + status, targetId: id } });
    }
    if (assignedToId !== undefined) {
      await tx.studioAuditEvent.create({
        data: { actorId: actor.id, action: assignedToId ? "INQUIRY_ASSIGNED" : "INQUIRY_UNASSIGNED", targetId: id },
      });
    }
    return "ok";
  });

  if (outcome === "invalid") return studioReply({ error: "Select an active support account" }, 400);
  if (outcome === "missing") return studioReply({ error: "Inquiry not found" }, 404);
  return studioReply({ ok: true });
}
