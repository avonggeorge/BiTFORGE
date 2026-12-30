import Link from "next/link";
import { Suspense } from "react";
import { requireStudioActor } from "@/features/studio/permission-guard";
import { ActivityFeed, EmptyState, formatTime, InquiryStatusChart, InquiryTrendChart, inquiryStates, LoadingState, MetricCard, PageHeading, Panel, StatusBadge, SystemHealthPanel } from "@/features/studio/panels";
import styles from "@/features/studio/command.module.css";
import { can, type StudioActor } from "@/server/studio/access";
import { inquiryDashboard, queryRange, rangeOptions, type Range } from "@/server/studio/dashboard";
import { auditEvents, operationsSummary, studioHealth } from "@/server/studio/operations";

const landing: Partial<Record<StudioActor["role"], string>> = {
  EDITOR: "Content tools will appear here when the Studio CMS is available.",
  ENGINEER: "Your account has no operational modules assigned.",
  CLIENT: "Your account has access to this workspace landing page.",
};

async function OverviewData({ actor, range }: { actor: StudioActor; range: Range }) {
  const [data, operations, health, activity] = await Promise.all([
    inquiryDashboard(actor, range), operationsSummary(actor), studioHealth(actor), auditEvents(actor, 1, 5),
  ]);
  if (!data) return null;
  const queue = operations?.queue ?? [];
  const metrics: [string, number][] = [
    ["Total inquiries", data.total], ["New inquiries", data.statuses.NEW], ["Under review", data.statuses.REVIEWING],
    ["Resolved inquiries", data.statuses.RESOLVED], ["Assigned inquiries", data.assigned],
  ];
  if (operations) metrics.push(["Active accounts", operations.active], ["Queued notifications", queue.find(row => row.status === "PENDING")?._count._all ?? 0]);

  return <>
    <section className={styles.metrics} aria-label="Key metrics">{metrics.map(([label, count]) => <MetricCard key={label} label={label} count={count} />)}</section>
    <div className={styles.charts}><InquiryTrendChart points={data.trend} /><InquiryStatusChart counts={data.statuses} total={data.total} /></div>
    <div className={styles.split}>
      <Panel title="Recent inquiries" aside={<Link href="/studio/inquiries">View inquiries</Link>}>
        {data.recent.length ? <ul className={styles.feed}>{data.recent.map(row => <li key={row.id}>
          <Link href={"/studio/inquiries#studio-row-" + row.id} aria-label={"Open inquiry " + row.id}>#{row.id.slice(0, 8)}</Link> <StatusBadge label={inquiryStates[row.status]} /><time dateTime={row.createdAt.toISOString()}>{formatTime(row.createdAt)}</time>
        </li>)}</ul> : <EmptyState>No inquiries in this date range.</EmptyState>}
      </Panel>
      <Panel title="Assignment workload" aside={<small>{actor.role === "SUPPORT" ? "Your queue" : "Top 6 by volume"}</small>}>
        {data.workload.length ? <ul className={styles.legend}>{data.workload.map((row, index) => <li key={index}>
          <span>{row.name}</span><strong>{row.count}</strong></li>)}</ul> : <EmptyState>No assigned inquiries in this date range.</EmptyState>}
      </Panel>
    </div>
    {health && <div className={styles.split}><SystemHealthPanel health={health} />
      <Panel title="Recent activity" aside={<Link href="/studio/audit-logs">View audit log</Link>}><ActivityFeed events={activity} /></Panel></div>}
    {operations && <Panel title="Notification queue"><ul className={styles.legend}>
      {Object.entries({ PENDING: "Pending", SENDING: "Sending", SENT: "Sent", DEAD: "Terminal failure" }).map(([key, label]) =>
        <li key={key}><span>{label}</span><strong>{queue.find(row => row.status === key)?._count._all ?? 0}</strong></li>)}
    </ul></Panel>}
  </>;
}

export default async function StudioOverview({ searchParams }: { searchParams: Promise<{ range?: string | string[] }> }) {
  const actor = await requireStudioActor();
  const range = queryRange((await searchParams).range);
  if (!can(actor, "reviewInquiries")) return <>
    <PageHeading title="Workspace overview" description="BiTFORGE Command Centre" />
    <Panel title="Your workspace"><p>{landing[actor.role] ?? "No modules are assigned to your account."}</p></Panel>
  </>;

  return <>
    <PageHeading title="Operations overview" description={actor.role === "SUPPORT"
      ? "Track inquiry activity and assignments in your support queue."
      : "Track inquiry activity and workload across the Studio workspace."}>
      <nav className={styles.range} aria-label="Inquiry date range">{rangeOptions.map(days =>
        <Link key={days} href={"/studio?range=" + days} prefetch={false} aria-label={"Last " + days + " days"}
          aria-current={days === range ? "true" : undefined}>{days}d</Link>)}</nav>
    </PageHeading>
    <Suspense fallback={<LoadingState />}><OverviewData actor={actor} range={range} /></Suspense>
  </>;
}
