import { webhookConfig } from "../../../tools/backend/notification-queue.mjs";
import { cache } from "react";
import { db } from "@/server/database";
import { withDeadline } from "@/server/deadline";
import { checkRedis } from "@/server/rate-limit";
import { can, type StudioActor } from "./access";

async function probe(configured: boolean, check: () => Promise<unknown>) {
  if (!configured) return "Unverified" as const;
  try {
    await withDeadline(check(), 3200);
    return "Available" as const;
  } catch {
    return "Unavailable" as const;
  }
}

function notificationConfiguration() {
  try {
    return webhookConfig() ? "Unverified" : "Disabled";
  } catch {
    return "Unavailable";
  }
}

export const studioHealth = cache(async (actor: StudioActor) => {
  if (!can(actor, "viewOperations")) return null;
  const [postgres, redis] = await Promise.all([
    probe(Boolean(process.env.DATABASE_URL), () => db.$queryRaw`SELECT 1`),
    probe(Boolean(process.env.REDIS_URL), checkRedis),
  ]);
  return { Application: "Available", PostgreSQL: postgres, Redis: redis, "Notification worker": notificationConfiguration() };
});

export async function operationsSummary(actor: StudioActor) {
  if (!can(actor, "viewOperations")) return null;
  const [active, queue] = await Promise.all([
    db.user.count({ where: { active: true } }),
    db.notificationEvent.groupBy({ by: ["status"], _count: { _all: true } }),
  ]);
  return { active, queue };
}

const auditLabels: Readonly<Record<string, string>> = {
  SIGN_IN: "Session opened", SIGN_OUT: "Session closed", ACCOUNT_ACTIVATED: "Account activated",
  ACCOUNT_DEACTIVATED: "Account deactivated", ACCOUNT_PROVISIONED: "Account provisioned",
  SUPER_ADMIN_BOOTSTRAPPED: "Administrator provisioned", INQUIRY_ASSIGNED: "Inquiry assigned",
  INQUIRY_UNASSIGNED: "Inquiry unassigned", INQUIRY_STATUS_NEW: "Inquiry moved to New",
  INQUIRY_STATUS_REVIEWING: "Inquiry moved to Under review", INQUIRY_STATUS_RESOLVED: "Inquiry resolved",
  INQUIRY_STATUS_ARCHIVED: "Inquiry archived",
};

export async function auditEvents(actor: StudioActor, page = 1, limit = 21) {
  if (!can(actor, "viewAudit")) return [];
  const events = await db.studioAuditEvent.findMany({
    where: { createdAt: { gte: new Date(Date.now() - 30 * 86_400_000) } },
    skip: (page - 1) * 20, take: limit, orderBy: [{ createdAt: "desc" }, { id: "desc" }],
    select: { id: true, action: true, createdAt: true },
  });
  return events.map(event => ({ ...event, action: Object.hasOwn(auditLabels, event.action) ? auditLabels[event.action] : "Studio event" }));
}
