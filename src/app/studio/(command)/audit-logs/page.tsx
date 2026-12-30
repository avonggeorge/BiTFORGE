import { requireStudioActor } from "@/features/studio/permission-guard";
import { ActivityFeed, PageHeading, Pagination, Panel } from "@/features/studio/panels";
import { queryPage } from "@/server/studio/dashboard";
import { auditEvents } from "@/server/studio/operations";

export default async function AuditLog({ searchParams }: { searchParams: Promise<{ page?: string }> }) {
  const actor = await requireStudioActor("viewAudit");
  const page = queryPage((await searchParams).page);
  const events = await auditEvents(actor, page);
  return <>
    <PageHeading title="Audit log" description="Session and administrative events from the last 30 days." />
    <Panel title="Recorded events"><ActivityFeed events={events.slice(0, 20)} />
      <Pagination path="/studio/audit-logs" page={page} more={events.length > 20} />
    </Panel>
  </>;
}
