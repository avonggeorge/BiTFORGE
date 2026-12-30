import { StudioForm } from "@/app/studio/studio-forms";
import { requireStudioActor } from "@/features/studio/permission-guard";
import { DataTable, EmptyState, inquiryStates, PageHeading, Pagination, Panel, StatusBadge } from "@/features/studio/panels";
import { db } from "@/server/database";
import { can } from "@/server/studio/access";
import { queryPage } from "@/server/studio/dashboard";
import { studioInquiries } from "@/server/studio/inquiries";

export default async function InquiryManagement({ searchParams }: { searchParams: Promise<{ page?: string; assigneePage?: string }> }) {
  const actor = await requireStudioActor("reviewInquiries");
  const assign = can(actor, "assignInquiries");
  const params = await searchParams;
  const page = queryPage(params.page);
  const assigneePage = assign ? queryPage(params.assigneePage) : 1;
  const records = await studioInquiries(actor, page);
  const visible = records.slice(0, 20);
  const current = [...new Set(visible.flatMap(row => row.assignedToId ? [row.assignedToId] : []))];
  const [assigneeRows, existing] = assign ? await Promise.all([
    db.user.findMany({ where: { role: "SUPPORT", active: true }, skip: (assigneePage - 1) * 40,
      orderBy: [{ name: "asc" }, { id: "asc" }], take: 41, select: { id: true, name: true } }),
    current.length ? db.user.findMany({ where: { id: { in: current } }, select: { id: true, name: true, active: true } }) : [],
  ]) : [[], []];
  const assignees = assigneeRows.slice(0, 40);

  return <>
    <PageHeading title="Inquiries" description={assign ? "Review incoming requests, update their status and assign support." : "Review and update the inquiries assigned to you."} />
    <Panel title="Inquiry queue">
      {assign && <Pagination path="/studio/inquiries" label="Support assignee pages" parameter="assigneePage"
        page={assigneePage} more={assigneeRows.length > 40} query={{ page: String(page) }} />}
      {visible.length ? <DataTable headers={["Inquiry", "Status", "Actions"]} rows={visible.map(row => {
        const matching = existing.find(person => person.id === row.assignedToId);
        return { id: row.id, cells: [
          <><strong>{row.category || "General inquiry"}</strong><p>{row.name}</p></>,
          <StatusBadge label={inquiryStates[row.status]} />,
          <details><summary>Edit inquiry</summary>
            <p>{row.email}</p><p>{row.message}</p>
            <StudioForm endpoint={"/api/studio/inquiries/" + row.id} label="Save inquiry">
              <label>Status<select name="status" defaultValue={row.status}>{Object.entries(inquiryStates).map(([value, label]) =>
                <option key={value} value={value}>{label}</option>)}</select></label>
              {assign && <label>Assigned support account<select name="assignedToId" defaultValue={row.assignedToId ?? ""}>
                <option value="">Unassigned</option>
                {row.assignedToId && !assignees.some(person => person.id === row.assignedToId) &&
                  <option value={row.assignedToId} disabled={!matching?.active}>{matching?.name ?? "Inactive assignment"}</option>}
                {assignees.map(person => <option key={person.id} value={person.id}>{person.name}</option>)}
              </select></label>}
            </StudioForm>
          </details>,
        ] };
      })} /> : <EmptyState>No inquiries are available on this page.</EmptyState>}
      <Pagination path="/studio/inquiries" page={page} more={records.length > 20} query={assign ? { assigneePage: String(assigneePage) } : undefined} />
    </Panel>
  </>;
}
