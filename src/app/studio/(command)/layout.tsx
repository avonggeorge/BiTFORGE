import { Suspense } from "react";
import { can, type StudioActor } from "@/server/studio/access";
import { studioHealth } from "@/server/studio/operations";
import { StatusBadge } from "@/features/studio/panels";
import type { Metadata } from "next";
import { requireStudioActor } from "@/features/studio/permission-guard";
import { studioNavigation } from "@/features/studio/navigation";
import { StudioShell } from "@/features/studio/shell";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Command Centre", robots: { index: false, follow: false } };

async function HeaderHealth({ actor }: { actor: StudioActor }) {
  const health = await studioHealth(actor);
  if (!health) return null;
  const statuses = [health.PostgreSQL, health.Redis];
  const label = statuses.includes("Unavailable") ? "Unavailable" : statuses.includes("Unverified") ? "Unverified" : "Available";
  return <span title="PostgreSQL and Redis"><StatusBadge label={label} /></span>;
}

export default async function CommandLayout({ children }: { children: React.ReactNode }) {
  const actor = await requireStudioActor();
  return <StudioShell modules={studioNavigation(actor)} name={actor.name} role={actor.role.replace("_", " ")}
    status={can(actor, "viewOperations") ? <Suspense fallback={<StatusBadge label="Unverified" />}><HeaderHealth actor={actor} /></Suspense> : undefined}>
    {children}</StudioShell>;
}
