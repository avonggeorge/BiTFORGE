import Link from "next/link";
import Inquiry from "@/features/contact/Inquiry";
import { CloudArt, CloudLab } from "@/experiences/services/cloud/CloudLab";
import "@/experiences/services/services.css";
import "@/experiences/services/cloud/cloud.css";

export const metadata = {
  title: "Cloud Infrastructure",
  description: "Plan a cloud migration, protect your data and scale your applications with BiTFORGE. Try a traffic spike or a server outage in our interactive demo.",
};

const capabilities = [
  ["Cloud architecture and networking", "We map how users, applications and databases connect. You get a network plan with private subnets, routing rules and secure links to your offices or data centre."],
  ["Migration and cutover", "We identify dependencies, rehearse data transfers and agree on a rollback point. Before switching traffic, we test the workflows your team relies on."],
  ["Scaling and availability", "We measure how much traffic each application instance can handle, configure health checks and spread workloads across failure zones. Load tests show when to add capacity."],
  ["Identity and access", "We separate production access from development, assign permissions by role and record administrative changes so your team can review who changed what."],
  ["Backups and disaster recovery", "We agree on how much data you can afford to lose and how quickly services need to return. Then we schedule backups and time a test restore against those targets."],
  ["Monitoring and cost control", "We connect service alerts to the people responsible for each application. Usage reports and budget alerts help your team spot idle resources and unexpected spending."],
] as const;

const steps = [
  ["Assess", "List the applications, data and network links that need to move. Agree on budget and downtime limits."],
  ["Design", "Choose where each workload will run and document how users will reach it during a failure."],
  ["Rehearse", "Move a test workload, simulate peak traffic and practise restoring the last working version."],
  ["Go live", "Switch traffic in stages, check errors and response times, then hand over the dashboards and recovery guide."],
] as const;

export default function CloudInfrastructure() {
  return <div className="bf-services bf-cloud">
    <section className="bf-s-hero" aria-labelledby="cloud-title">
      <div className="bf-s-hero-inner">
        <div className="bf-s-copy">
          <div className="bf-s-crumbs" role="navigation" aria-label="Breadcrumb">
            <Link href="/">Home</Link><span aria-hidden="true">/</span>
            <Link href="/services">Services</Link><span aria-hidden="true">/</span>
            <span aria-current="page">Cloud infrastructure</span>
          </div>
          <h1 id="cloud-title">Cloud <em>infrastructure.</em></h1>
          <p>We move your applications to the cloud and design them to handle traffic spikes, recover from outages and stay within budget.</p>
          <div className="bf-s-actions">
            <a className="bf-s-primary" href="#simulator">Try the simulator <span aria-hidden="true">↓</span></a>
            <a className="bf-s-secondary" href="#project">Start a project <span aria-hidden="true">↗</span></a>
          </div>
        </div>
        <CloudArt />
      </div>
    </section>
    <CloudLab />
    <section className="bf-s-block bf-s-split" aria-labelledby="cloud-services">
      <div>
        <p className="bf-s-label">Capabilities</p>
        <h2 id="cloud-services">What we manage</h2>
      </div>
      <div className="bf-s-details">
        {capabilities.map(([name, description], index) =>
          <details key={name} open={index === 0}>
            <summary>{name}</summary>
            <p>{description}</p>
          </details>)}
      </div>
    </section>
    <section className="bf-s-block" aria-labelledby="cloud-steps">
      <p className="bf-s-label">Our approach</p>
      <h2 id="cloud-steps">Your migration plan</h2>
      <ol className="bf-s-process">
        {steps.map(([name, description]) =>
          <li key={name}><h3>{name}</h3><p>{description}</p></li>)}
      </ol>
    </section>
    <section id="project" className="bf-s-block bf-s-split bf-s-project" aria-labelledby="cloud-project">
      <div>
        <p className="bf-s-label">Start a project</p>
        <h2 id="cloud-project">What needs to stay online?</h2>
        <p>Tell us where your application runs today, when it gets busiest and how downtime affects your team. Please leave out passwords and access keys.</p>
        <a className="bf-s-secondary" href="mailto:info@bitforge.com">info@bitforge.com <span aria-hidden="true">↗</span></a>
      </div>
      <Inquiry category="Cloud Infrastructure" />
    </section>
  </div>;
}
