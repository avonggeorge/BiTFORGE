import type { Prisma, StudioRole } from "@prisma/client";
import { db } from "@/server/database";
import { getStudioAuth } from "./auth";

const permissions = {
  SUPER_ADMIN: ["reviewInquiries", "assignInquiries", "manageAccounts"],
  ADMIN: ["reviewInquiries", "assignInquiries"],
  EDITOR: [],
  ENGINEER: [],
  SUPPORT: ["reviewInquiries"],
  CLIENT: [],
} as const satisfies Record<StudioRole, readonly string[]>;

type Permission = (typeof permissions)[StudioRole][number];
export type StudioActor = { id: string; role: StudioRole };

export function can(actor: StudioActor, permission: Permission) {
  const allowed: readonly Permission[] = permissions[actor.role];
  return allowed.includes(permission);
}

export function inquiryScope(actor: StudioActor): Prisma.InquiryWhereInput {
  if (actor.role === "SUPPORT") return { assignedToId: actor.id };
  if (can(actor, "assignInquiries")) return {};
  return { id: { in: [] } };
}

export async function getStudioActor(headers: Headers): Promise<StudioActor | null> {
  const session = await getStudioAuth()?.api.getSession({ headers });
  if (!session) return null;

  const user = await db.user.findUnique({
    where: { id: session.user.id },
    select: { id: true, role: true, active: true, authChangedAt: true },
  });
  if (!user?.active || new Date(session.session.createdAt).getTime() < user.authChangedAt.getTime()) return null;
  return { id: user.id, role: user.role };
}
