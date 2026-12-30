import { Prisma } from "@prisma/client";
import { db } from "@/server/database";
import { can, inquiryScope, type StudioActor } from "./access";

export const rangeOptions = [7, 30, 90] as const;
export type Range = (typeof rangeOptions)[number];

export function queryRange(value: string | string[] | undefined): Range {
  return rangeOptions.find(days => String(days) === value) ?? 30;
}

export function queryPage(value: string | string[] | undefined) {
  return typeof value === "string" && /^[1-9]\d{0,2}$/.test(value) ? Number(value) : 1;
}

const dayMs = 86_400_000;

export async function inquiryDashboard(actor: StudioActor, days: Range) {
  if (!can(actor, "reviewInquiries")) return null;

  const now = new Date();
  const today = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
  const start = new Date(today - (days - 1) * dayMs);
  const scope = inquiryScope(actor);
  const where = { ...scope, createdAt: { gte: start, lte: now } };
  const assigned = scope.assignedToId;
  const assignmentFilter = typeof assigned === "string" ? Prisma.sql `AND "assignedToId" = ${assigned}` : can(actor, "assignInquiries") ? Prisma.empty : Prisma.sql `AND FALSE`;
  const [statuses, daily, recent, workload, assignedCount] = await db.$transaction(tx => Promise.all([
    tx.inquiry.groupBy({ by: ["status"], where, orderBy: { status: "asc" }, _count: { _all: true } }),
    tx.$queryRaw<{ day: string; count: bigint }[]>(Prisma.sql `
      SELECT to_char("createdAt", 'YYYY-MM-DD') AS day, count(*) AS count
      FROM "Inquiry"
      WHERE "createdAt" >= ${start} AND "createdAt" <= ${now} ${assignmentFilter}
      GROUP BY 1 ORDER BY 1
    `),
    tx.inquiry.findMany({
      where, take: 5, orderBy: [{ createdAt: "desc" }, { id: "desc" }],
      select: { id: true, status: true, createdAt: true },
    }),
    tx.inquiry.groupBy({
      by: ["assignedToId"], where: { AND: [where, { assignedToId: { not: null } }] },
      _count: { assignedToId: true }, orderBy: [{ _count: { assignedToId: "desc" } }, { assignedToId: "asc" }], take: 6,
    }),
    tx.inquiry.count({ where: { AND: [where, { assignedToId: { not: null } }] } }),
  ]), { isolationLevel: "RepeatableRead" });
  const staff = can(actor, "assignInquiries") && workload.length ? await db.user.findMany({
    where: { id: { in: workload.flatMap(row => row.assignedToId ? [row.assignedToId] : []) } },
    select: { id: true, name: true },
  }) : [];
  const counts = new Map(daily.map(row => [row.day, Number(row.count)]));

  return {
    total: statuses.reduce((total, row) => total + row._count._all, 0),
    assigned: assignedCount,
    statuses: {
      NEW: statuses.find(row => row.status === "NEW")?._count._all ?? 0,
      REVIEWING: statuses.find(row => row.status === "REVIEWING")?._count._all ?? 0,
      RESOLVED: statuses.find(row => row.status === "RESOLVED")?._count._all ?? 0,
      ARCHIVED: statuses.find(row => row.status === "ARCHIVED")?._count._all ?? 0,
    },
    trend: Array.from({ length: days }, (_, index) => {
      const date = new Date(start.getTime() + index * dayMs).toISOString().slice(0, 10);
      return { date, count: counts.get(date) ?? 0 };
    }),
    recent,
    workload: workload.map(row => ({
      name: actor.role === "SUPPORT" ? "Your assignments" : staff.find(person => person.id === row.assignedToId)?.name ?? "Support account",
      count: row._count.assignedToId,
    })),
  };
}
