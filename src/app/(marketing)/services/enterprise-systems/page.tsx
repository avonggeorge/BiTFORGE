import Link from "next/link";
import Inquiry from "@/features/contact/Inquiry";
import { EnterpriseArt, OrderDesk } from "@/experiences/services/enterprise/OrderDesk";
import "@/experiences/services/services.css";
import "@/experiences/services/enterprise/enterprise.css";

export const metadata = {
  title: "Enterprise Systems",
  description: "Connect sales, inventory and finance with BiTFORGE. Try an interactive order demo and see how shared records change from reservation to payment.",
};

const capabilities = [
  ["Business system integration", "We connect your sales, warehouse and accounting tools through APIs or scheduled data transfers. Each record has a clear owner so teams know where to correct a mistake."],
  ["Orders and inventory", "Give sales teams a reliable count of what they can promise. We connect reservations, dispatches and returns to stock records across your locations."],
  ["Finance and reconciliation", "We link invoices and payments to the original order. Unmatched transfers, duplicate entries and balance differences go to a review queue with the information staff need to investigate."],
  ["Access and approvals", "Define who can create a supplier, authorise a purchase or release a payment. We separate conflicting duties and keep a record of changes for review."],
  ["Data migration", "We match customer accounts and product codes across systems, flag duplicates and compare balances before moving records. Your team checks a trial migration before approving the switch."],
  ["Reporting and support", "We agree on how to calculate figures such as available stock and overdue balances. Shared reports show when each source last updated, and alerts flag transfers that need attention."],
] as const;

const stages = [
  ["Trace a transaction", "Follow a real order through each team and find where staff copy data or wait for an update."],
  ["Agree on ownership", "Choose which system owns each record and who handles corrections and exceptions."],
  ["Test the connections", "Run sample orders, returns and duplicate messages. Check that stock and account balances agree."],
  ["Roll out in stages", "Start with one location. Monitor transfers and reconcile results before adding other sites."],
] as const;

export default function EnterpriseSystems() {
  return <div className="bf-services bf-enterprise-page">
    <section className="bf-s-hero" aria-labelledby="es-title">
      <div className="bf-s-hero-inner">
        <div className="bf-s-copy">
          <div className="bf-s-crumbs" role="navigation" aria-label="Breadcrumb">
            <Link href="/">Home</Link><span aria-hidden="true">/</span>
            <Link href="/services">Services</Link><span aria-hidden="true">/</span>
            <span aria-current="page">Enterprise Systems</span>
          </div>
          <h1 id="es-title">Enterprise <em>Systems.</em></h1>
          <p>We connect sales, inventory and finance so teams can track an order from the first stock check to the final payment.</p>
          <div className="bf-s-actions">
            <a className="bf-s-primary" href="#orders">Try the demo <span aria-hidden="true">↓</span></a>
            <a className="bf-s-secondary" href="#project">Talk to us <span aria-hidden="true">↗</span></a>
          </div>
        </div>
        <EnterpriseArt/>
      </div>
    </section>
    <OrderDesk/>
    <section className="bf-s-block bf-s-split" aria-labelledby="es-coverage">
      <div>
        <p className="bf-s-label">Capabilities</p>
        <h2 id="es-coverage">What we connect</h2>
      </div>
      <div className="bf-s-details">
        {capabilities.map(([label, copy], i) =>
          <details key={label} open={i === 0}><summary>{label}</summary><p>{copy}</p></details>)}
      </div>
    </section>
    <section className="bf-s-block" aria-labelledby="es-approach">
      <p className="bf-s-label">Our approach</p>
      <h2 id="es-approach">How we bring systems together</h2>
      <ol className="bf-s-process">{stages.map(([label, copy]) =>
        <li key={label}><h3>{label}</h3><p>{copy}</p></li>)}</ol>
    </section>
    <section id="project" className="bf-s-block bf-s-split bf-s-project" aria-labelledby="es-contact">
      <div>
        <p className="bf-s-label">Start a project</p>
        <h2 id="es-contact">Where do your records fall out of sync?</h2>
        <p>Tell us which systems you use, who relies on them and where work gets delayed. Leave out customer records, financial details and passwords.</p>
        <a className="bf-s-secondary" href="mailto:info@bitforge.com">info@bitforge.com <span aria-hidden="true">↗</span></a>
      </div>
      <Inquiry category="Enterprise Systems"/>
    </section>
  </div>;
}
