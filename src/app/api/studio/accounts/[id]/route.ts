import { z } from "zod";
import { db } from "@/server/database";
import { guardStudio, studioJson, studioReply } from "@/server/studio/http";

const change = z.strictObject({ active: z.boolean() });

export async function PATCH(request: Request, context: { params: Promise<{ id: string }> }) {
  const actor = await guardStudio(request, "manageAccounts");
  if (actor instanceof Response) return actor;

  const input = change.safeParse(await studioJson(request));
  if (!input.success) return studioReply({ error: "Invalid account changes" }, 400);
  const { active } = input.data;
  const { id } = await context.params;

  const updated = await db.$transaction(async tx => {
    const changed = await tx.user.updateMany({
      where: { id, role: { not: "SUPER_ADMIN" }, active: !active },
      data: { active, authChangedAt: new Date() },
    });
    if (!changed.count) {
      return !!await tx.user.findFirst({ where: { id, role: { not: "SUPER_ADMIN" }, active }, select: { id: true } });
    }

    await tx.session.deleteMany({ where: { userId: id } });
    await tx.studioAuditEvent.create({
      data: { actorId: actor.id, action: active ? "ACCOUNT_ACTIVATED" : "ACCOUNT_DEACTIVATED", targetId: id },
    });
    return true;
  });

  if (!updated) return studioReply({ error: "Account not found" }, 404);
  return studioReply({ ok: true });
}
