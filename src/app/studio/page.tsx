import type { Metadata } from "next";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { db } from "@/server/database";
import { can, getStudioActor } from "@/server/studio/access";
import { studioInquiries } from "@/server/studio/inquiries";
import { StudioForm } from "./studio-forms";
import styles from "./studio.module.css";

export const metadata: Metadata = { title: "Studio", robots: { index: false, follow: false } };

export default async function Studio() {
  const actor = await getStudioActor(await headers());
  if (!actor) redirect("/studio/login");

  const review = can(actor, "reviewInquiries");
  const assign = can(actor, "assignInquiries");
  const manage = can(actor, "manageAccounts");
  const [inquiries, assignees, accounts] = await Promise.all([
    review ? studioInquiries(actor) : [],
    assign ? db.user.findMany({
      where: { role: "SUPPORT", active: true }, orderBy: { name: "asc" }, select: { id: true, name: true },
    }) : [],
    manage ? db.user.findMany({
      where: { role: { not: "SUPER_ADMIN" } }, orderBy: { email: "asc" },
      select: { id: true, name: true, email: true, role: true, active: true },
    }) : [],
  ]);

  return (
    <section className={styles.shell}>
      <div className={styles.bar}>
        <h1>BiTFORGE Studio</h1>
        <StudioForm endpoint="/api/auth/sign-out" label="Sign out" signOut />
      </div>
      {review && <section aria-labelledby="studio-inquiries">
        <h2 id="studio-inquiries">Recent inquiries</h2>
        {inquiries.length === 0 && <p>No inquiries are available.</p>}
        <ul className={styles.list}>
          {inquiries.map(inquiry => <li className={styles.panel} key={inquiry.id}>
            <h3 className={styles.item}>{inquiry.category || "General inquiry"}</h3>
            <p className={styles.item}>{inquiry.name} ({inquiry.email})</p>
            <p className={styles.item}>{inquiry.message}</p>
            <StudioForm endpoint={"/api/studio/inquiries/" + inquiry.id} label="Save inquiry">
              <label>Status<select name="status" defaultValue={inquiry.status}>
                <option value="NEW">New</option>
                <option value="REVIEWING">Reviewing</option>
                <option value="RESOLVED">Resolved</option>
                <option value="ARCHIVED">Archived</option>
              </select></label>
              {assign && <label>Assigned support account
                <select name="assignedToId" defaultValue={inquiry.assignedToId ?? ""}>
                  <option value="">Unassigned</option>
                  {inquiry.assignedToId && !assignees.some(user => user.id === inquiry.assignedToId) &&
                    <option value={inquiry.assignedToId} disabled>Inactive assignment</option>}
                  {assignees.map(user => <option key={user.id} value={user.id}>{user.name}</option>)}
                </select>
              </label>}
            </StudioForm>
          </li>)}
        </ul>
      </section>}
      {manage && <section aria-labelledby="studio-accounts">
        <h2 id="studio-accounts">Accounts</h2>
        {accounts.length === 0 && <p>No staff or client accounts have been provisioned.</p>}
        <ul className={styles.list}>
          {accounts.map(account => <li className={styles.panel} key={account.id}>
            <h3 className={styles.item}>{account.name}</h3>
            <p className={styles.item}>{account.email} ({account.role})</p>
            <StudioForm endpoint={"/api/studio/accounts/" + account.id} initial={{ active: !account.active }}
              label={account.active ? "Deactivate account" : "Activate account"} />
          </li>)}
        </ul>
      </section>}
      {!review && !manage && <p>You are signed in. No Studio tools are assigned to your account.</p>}
    </section>
  );
}
