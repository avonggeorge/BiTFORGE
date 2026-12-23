import Link from "next/link";
import type { CSSProperties } from "react";
import Inquiry from "@/features/contact/Inquiry";
import { getSolutions } from "@/experiences/solutions/catalog";
import { Campus, OrderReview } from "@/experiences/solutions/enterprise/OrderReview";
import "@/experiences/services/services.css";
import "@/experiences/solutions/solutions.css";
import "@/experiences/solutions/enterprise/operations.css";

export const metadata = {
  title: "Enterprise Solutions",
  description: "Connect sales, dispatch and finance across branches. Try three order reconciliation examples and plan a pilot with BiTFORGE.",
};

const steps = [
  ["Choose one branch", "Pick a branch and a recurring problem. Count how many orders need manual checks and how long those checks take."],
  ["Map the records", "Agree on a shared order reference. Identify who owns the delivery note, the invoice and the payment record."],
  ["Run both processes", "Compare results with your current process. Test split deliveries, repeat messages and transfers that arrive without an order reference."],
  ["Review the evidence", "Compare review time and unresolved orders with the starting figures. Confirm balances and permissions before adding another branch."],
];

const roles: Record<string, string> = {
  "enterprise-systems": "Link each order to its delivery notes, invoices and payments so teams can trace a difference back to the source.",
  automation: "Check new records as they arrive. Send missing references to finance and quantity disputes to the warehouse.",
  cybersecurity: "Limit access by role. Require a second person to approve credits and record who changed each balance.",
};

export default function EnterpriseSolutions() {
  const enterprise = getSolutions().find(area => area.slug === "enterprise")!;
  return <div className="bf-services bf-solutions bf-ops">
    <section className="bf-s-hero" aria-labelledby="ops-title">
      <div className="bf-s-hero-inner">
        <div className="bf-s-copy">
          <div className="bf-s-crumbs" role="navigation" aria-label="Breadcrumb">
            <Link href="/">Home</Link><span aria-hidden="true">/</span>
            <Link href="/solutions">Solutions</Link><span aria-hidden="true">/</span>
            <span aria-current="page">Enterprise</span>
          </div>
          <h1 id="ops-title">Enterprise <em>Solutions.</em></h1>
          <p>We connect your branches so sales, warehouse and finance teams can see what customers ordered, what shipped and what they paid.</p>
          <div className="bf-s-actions">
            <a className="bf-s-primary" href="#review">Review an order <span aria-hidden="true">↓</span></a>
            <a className="bf-s-secondary" href="#project">Plan a pilot <span aria-hidden="true">↗</span></a>
          </div>
        </div>
        <Campus/>
      </div>
    </section>
    <OrderReview/>
    <section className="bf-s-block" aria-labelledby="ops-services">
      <p className="bf-s-label">Connected services</p>
      <h2 id="ops-services">How the records stay in sync</h2>
      <div className="bf-s-cards">
        {enterprise.services.map(service => <Link key={service.slug} href={service.path} prefetch={false}
          style={{"--tone":service.colour} as CSSProperties}>
          <div className="bf-s-symbols" aria-hidden="true">
            <span className={"bf-icon bf-"+service.slug}><i/><i/><i/></span><span>↗</span>
          </div>
          <h3>{service.title}</h3><p>{roles[service.slug]}</p>
        </Link>)}
      </div>
    </section>
    <section className="bf-s-block" aria-labelledby="ops-pilot">
      <p className="bf-s-label">Pilot plan</p>
      <h2 id="ops-pilot">Start with one branch</h2>
      <ol className="bf-s-process">{steps.map(([title, copy]) =>
        <li key={title}><h3>{title}</h3><p>{copy}</p></li>)}</ol>
    </section>
    <section id="project" className="bf-s-block bf-s-split bf-s-project" aria-labelledby="ops-contact">
      <div>
        <p className="bf-s-label">Plan a pilot</p>
        <h2 id="ops-contact">Which handover slows your team down?</h2>
        <p>Tell us which teams are involved, what tools they use and where they lose time. Please leave out customer names, financial records and passwords.</p>
        <a className="bf-s-secondary" href="mailto:info@bitforge.com">info@bitforge.com <span aria-hidden="true">↗</span></a>
      </div>
      <Inquiry category={enterprise.title}/>
    </section>
    <div className="bf-s-block ops-more">
      <Link href="/solutions#directory" className="bf-s-secondary"><span aria-hidden="true">←</span> All solutions</Link>
      <Link href="/solutions/startups" className="bf-s-secondary">Startup Solutions <span aria-hidden="true">→</span></Link>
    </div>
  </div>;
}
