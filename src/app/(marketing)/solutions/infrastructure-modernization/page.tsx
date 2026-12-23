import Link from "next/link";
import type { CSSProperties } from "react";
import Inquiry from "@/features/contact/Inquiry";
import { getSolutions } from "@/experiences/solutions/catalog";
import { MigrationDemo, ServerBridge } from "@/experiences/solutions/migration/MigrationDemo";
import "@/experiences/services/services.css";
import "@/experiences/solutions/solutions.css";
import "@/experiences/solutions/migration/migration.css";

export const metadata = {
  title: "Infrastructure Modernization",
  description: "Plan a phased migration of servers, networks and cloud workloads. Try a traffic shift, catch a slowdown and practise a rollback.",
};

const stages = [
  ["Map dependencies", "Trace a request from a branch office to the application and its database. Record the links, identities and scheduled jobs that keep it working."],
  ["Rehearse recovery", "Restore a backup in isolation. Check the records with the service owner and agree how long recovery can take and how much data loss is acceptable."],
  ["Move in stages", "Start with a small group. Compare response times, errors and completed tasks with the original service. Agree who can pause or reverse the move."],
  ["Retire with care", "Check that no clients or overnight jobs still use the old system. Reconcile records and confirm retention requirements before removing access and equipment."],
];

const contributions: Record<string, string> = {
  "cloud-infrastructure": "Size the new environment against peak demand, copy a test dataset and measure performance and cost under load.",
  "network-infrastructure": "Test routing, DNS and firewall rules from each site. Keep the original path available until the team verifies the new one.",
  "managed-services": "Watch for unusual delays and failed requests. Give the support team a tested recovery procedure and clear escalation contacts.",
};

export default function Modernization() {
  const area = getSolutions().find(item => item.slug === "infrastructure-modernization")!;
  return <div className="bf-services bf-solutions bf-migration">
    <section className="bf-s-hero" aria-labelledby="migration-title">
      <div className="bf-s-hero-inner">
        <div className="bf-s-copy">
          <div className="bf-s-crumbs" role="navigation" aria-label="Breadcrumb">
            <Link href="/">Home</Link><span aria-hidden="true">/</span>
            <Link href="/solutions">Solutions</Link><span aria-hidden="true">/</span>
            <span aria-current="page">{area.title}</span>
          </div>
          <h1 id="migration-title">Infrastructure <em>Modernization</em></h1>
          <p>We move applications off ageing servers in stages. Your team can check each change and switch back if service slows down.</p>
          <div className="bf-s-actions">
            <a className="bf-s-primary" href="#migration">Try a migration <span aria-hidden="true">↓</span></a>
            <a className="bf-s-secondary" href="#project">Plan your move <span aria-hidden="true">↗</span></a>
          </div>
        </div>
        <ServerBridge/>
      </div>
    </section>
    <MigrationDemo/>
    <section className="bf-s-block" aria-labelledby="migration-plan">
      <p className="bf-s-label">Migration plan</p>
      <h2 id="migration-plan">What happens before the old servers go offline?</h2>
      <ol className="bf-s-process">{stages.map(([title, copy]) =>
        <li key={title}><h3>{title}</h3><p>{copy}</p></li>)}</ol>
    </section>
    <section className="bf-s-block" aria-labelledby="migration-services">
      <p className="bf-s-label">Connected services</p>
      <h2 id="migration-services">Preparing both sides of the move</h2>
      <div className="bf-s-cards">
        {area.services.map(service => <Link key={service.slug} href={service.path} prefetch={false}
          style={{"--tone":service.colour} as CSSProperties}>
          <div className="bf-s-symbols" aria-hidden="true">
            <span className={"bf-icon bf-"+service.slug}><i/><i/><i/></span><span>↗</span>
          </div>
          <h3>{service.title}</h3><p>{contributions[service.slug]}</p>
        </Link>)}
      </div>
    </section>
    <section id="project" className="bf-s-block bf-s-split bf-s-project" aria-labelledby="migration-contact">
      <div>
        <p className="bf-s-label">Plan your move</p>
        <h2 id="migration-contact">Which service has to stay online?</h2>
        <p>Tell us what you want to replace, who depends on it and when you can schedule maintenance. Please leave out credentials and private network details.</p>
        <a className="bf-s-secondary" href="mailto:info@bitforge.com">info@bitforge.com <span aria-hidden="true">↗</span></a>
      </div>
      <Inquiry category={area.title}/>
    </section>
    <div className="bf-s-block migration-more">
      <Link href="/solutions/industry-4-0" className="bf-s-secondary"><span aria-hidden="true">←</span> Industry 4.0</Link>
      <Link href="/solutions#directory" className="bf-s-secondary">All solutions <span aria-hidden="true">→</span></Link>
    </div>
  </div>;
}
