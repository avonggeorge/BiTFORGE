import Link from "next/link";
import { requireStudioActor } from "@/features/studio/permission-guard";
import { PageHeading, Panel, StatusBadge } from "@/features/studio/panels";
import styles from "@/features/studio/command.module.css";
import { studioOrigin } from "@/server/studio/auth";

export default async function SecurityOverview() {
  await requireStudioActor("viewOperations");
  const secure = studioOrigin()?.startsWith("https:");
  return <>
    <PageHeading title="Security" description="Authentication configuration for the current Studio instance." />
    <Panel title="Access controls" aside={<Link href="/studio/audit-logs">View audit log</Link>}>
      <ul className={styles.legend}>
        <li><span>Studio authentication</span><StatusBadge label="Active" /></li>
        <li><span>Public signup</span><StatusBadge label="Disabled" /></li>
        <li><span>Session cookie transport</span><span>{secure ? "HTTPS only" : "Loopback development HTTP"}</span></li>
      </ul>
    </Panel>
  </>;
}
