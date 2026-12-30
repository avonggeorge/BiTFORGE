import Link from "next/link";
import type { ReactNode } from "react";
import styles from "./command.module.css";

const dateFormat = new Intl.DateTimeFormat("en", { month: "short", day: "numeric", timeZone: "UTC" });
const timeFormat = new Intl.DateTimeFormat("en", { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit", hourCycle: "h23", timeZone: "UTC" });
export function shortDate(date: string | Date) { return dateFormat.format(new Date(date)); }
export function formatTime(date: Date) { return timeFormat.format(date) + " UTC"; }

export function PageHeading({ title, description, children }: { title: string; description?: string; children?: ReactNode }) {
  return <div className={styles.hero}><div><h1>{title}</h1>{description && <p>{description}</p>}</div>{children}</div>;
}

export function Panel({ title, aside, children }: { title: string; aside?: ReactNode; children: ReactNode }) {
  return <section className={styles.panel}><div className={styles.sectionHead}><h2>{title}</h2>{aside}</div>{children}</section>;
}

export function MetricCard({ label, count }: { label: string; count: number }) {
  return <div className={styles.metric}><p>{label}</p><strong>{count.toLocaleString("en")}</strong></div>;
}

export const inquiryStates = { NEW: "New", REVIEWING: "Under review", RESOLVED: "Resolved", ARCHIVED: "Archived" };
const tones: Record<string, string> = {
  Available: "good", Active: "good", Resolved: "good", New: "info", "Under review": "review",
  Unavailable: "danger", Unverified: "warning", Disabled: "neutral", Inactive: "neutral",
};

export function StatusBadge({ label }: { label: string }) {
  return <span className={styles.badge} data-tone={tones[label] ?? "neutral"}>{label}</span>;
}

export function EmptyState({ children }: { children: ReactNode }) { return <p className={styles.empty}>{children}</p>; }
export function LoadingState() { return <p className={styles.empty} role="status">Loading Studio data...</p>; }

export function DataTable({ headers, rows }: { headers: string[]; rows: { id: string; cells: ReactNode[] }[] }) {
  return <div className={styles.tableWrap} tabIndex={0} role="region" aria-label={headers[0] + " table"}>
    <table className={styles.table}><thead><tr>{headers.map(label => <th scope="col" key={label}>{label}</th>)}</tr></thead>
      <tbody>{rows.map(row => <tr id={"studio-row-" + row.id} key={row.id}>{row.cells.map((cell, index) => <td key={headers[index]}>{cell}</td>)}</tr>)}</tbody>
    </table>
  </div>;
}

export function Pagination({ path, page, more, label = "Pagination", parameter = "page", query = {} }: {
  path: string; page: number; more: boolean; label?: string; parameter?: string; query?: Record<string, string>;
}) {
  const href = (number: number) => path + "?" + new URLSearchParams({ ...query, [parameter]: String(number) });
  if (!more && page === 1) return null;
  return <nav className={styles.pager} aria-label={label}>
    {page > 1 && <Link href={href(page - 1)} prefetch={false}>Previous</Link>}
    <span>Page {page}</span>
    {more && page < 999 && <Link href={href(page + 1)} prefetch={false}>Next</Link>}
  </nav>;
}

export function ActivityFeed({ events }: { events: { id: string; action: string; createdAt: Date }[] }) {
  if (!events.length) return <EmptyState>No audit events in the last 30 days on this page.</EmptyState>;
  return <ul className={styles.feed}>{events.map(event => <li key={event.id}><span>{event.action}</span>
    <time dateTime={event.createdAt.toISOString()}>{formatTime(event.createdAt)}</time></li>)}</ul>;
}

export function SystemHealthPanel({ health }: { health: Record<string, string> }) {
  return <Panel title="Service health"><ul className={styles.legend}>
    {Object.entries(health).map(([name, status]) => <li key={name}><span>{name}</span><StatusBadge label={status} /></li>)}
  </ul></Panel>;
}

export function InquiryTrendChart({ points }: { points: { date: string; count: number }[] }) {
  const maximum = Math.max(0, ...points.map(point => point.count));
  return <Panel title="Inquiry volume" aside={<small>Daily (UTC)</small>}>
    <div className={styles.trend} aria-hidden="true">{points.map(point => <i key={point.date}
      title={shortDate(point.date) + ": " + point.count} style={{ height: maximum ? point.count / maximum * 100 + "%" : 0 }} />)}</div>
    <div className={styles.chartDates}><span>{shortDate(points[0].date)}</span><span>{shortDate(points[points.length - 1].date)}</span></div>
    {maximum === 0 ? <EmptyState>No inquiries in this date range.</EmptyState> : <details className={styles.details}>
      <summary>View daily counts</summary><DataTable headers={["Date", "Inquiries"]}
        rows={points.map(point => ({ id: point.date, cells: [shortDate(point.date), point.count] }))} />
    </details>}
  </Panel>;
}

export function InquiryStatusChart({ counts, total }: { counts: Record<keyof typeof inquiryStates, number>; total: number }) {
  const states = Object.keys(inquiryStates) as (keyof typeof inquiryStates)[];
  return <Panel title="Inquiry status"><div className={styles.distribution} aria-hidden="true">{states.map(state => <i key={state}
    style={{ width: total ? counts[state] / total * 100 + "%" : 0 }} />)}</div>
    <ul className={styles.legend}>{states.map(state => <li key={state}><StatusBadge label={inquiryStates[state]} /><strong>{counts[state]}</strong></li>)}</ul>
  </Panel>;
}
