import { StudioForm } from "@/app/studio/studio-forms";
import { requireStudioActor } from "@/features/studio/permission-guard";
import { DataTable, EmptyState, PageHeading, Pagination, Panel, StatusBadge } from "@/features/studio/panels";
import { db } from "@/server/database";
import { queryPage } from "@/server/studio/dashboard";

export default async function AccountManagement({ searchParams }: { searchParams: Promise<{ page?: string }> }) {
  await requireStudioActor("manageAccounts");
  const page = queryPage((await searchParams).page);
  const accounts = await db.user.findMany({
    where: { role: { not: "SUPER_ADMIN" } }, orderBy: { email: "asc" }, skip: (page - 1) * 20, take: 21,
    select: { id: true, name: true, email: true, role: true, active: true },
  });
  return <>
    <PageHeading title="Accounts" description="Activate provisioned accounts or revoke access by deactivating them." />
    <Panel title="Staff and client accounts">
      {accounts.length ? <DataTable headers={["Account", "Role", "Status", "Access"]} rows={accounts.slice(0, 20).map(account => ({
        id: account.id, cells: [
          <><strong>{account.name}</strong><p>{account.email}</p></>, account.role.replace("_", " "),
          <StatusBadge label={account.active ? "Active" : "Inactive"} />,
          <StudioForm endpoint={"/api/studio/accounts/" + account.id} initial={{ active: !account.active }}
            label={account.active ? "Deactivate" : "Activate"} />,
        ],
      }))} /> : <EmptyState>No accounts are available on this page.</EmptyState>}
      <Pagination path="/studio/users" page={page} more={accounts.length > 20} />
    </Panel>
  </>;
}
