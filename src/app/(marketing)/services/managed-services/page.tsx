import Link from "next/link";
import Inquiry from "@/features/contact/Inquiry";
import { MonitorArt, OperationsDesk } from "@/experiences/services/managed/OperationsDesk";
import "@/experiences/services/services.css";
import "@/experiences/services/managed/managed.css";

export const metadata = {
  title: "IT Operations & Managed Services",
  description: "BiTFORGE monitors networks and servers, responds to incidents and plans maintenance. Try a simulated branch outage in the operations desk.",
};

const coverage = [
  ["Network and server monitoring", "We track link availability, response times, disk space and server load. We agree on thresholds with your team so engineers know which alerts can wait and which need a call."],
  ["Incident response", "When a service fails, we trace the fault, tell affected teams what to expect and coordinate repairs with your providers. We check that staff can work again before closing the incident."],
  ["Help desk and user support", "Staff have one place to report device issues, sign-in problems and application errors. Each ticket has an owner and a clear route to specialist support."],
  ["Patching and maintenance", "We schedule updates around your working hours, test changes on a small group of systems first and prepare a rollback plan in case an update fails."],
  ["Backup and recovery", "We check backup jobs and run restore tests on agreed files and applications. Your team sees what was recovered, how long it took and which gaps still need attention."],
  ["Service reviews", "We review recurring faults, unresolved tickets and capacity trends with you. Each improvement goes into a shared plan with an owner and a review date."],
] as const;

const onboarding = [
  ["Map your systems", "Identify the sites, applications and suppliers your staff depend on."],
  ["Agree on support", "Set coverage hours, response targets, escalation contacts and access limits."],
  ["Test the handover", "Connect monitoring, run a sample incident and check who receives each alert."],
  ["Review the service", "Compare response times with agreed targets and prioritise fixes for repeat issues."],
] as const;

export default function ManagedServices() {
  return <div className="bf-services bf-managed-page">
    <section className="bf-s-hero" aria-labelledby="managed-title">
      <div className="bf-s-hero-inner">
        <div className="bf-s-copy">
          <div className="bf-s-crumbs" role="navigation" aria-label="Breadcrumb">
            <Link href="/">Home</Link><span aria-hidden="true">/</span>
            <Link href="/services">Services</Link><span aria-hidden="true">/</span>
            <span aria-current="page">Managed Services</span>
          </div>
          <h1 id="managed-title">Managed <em>Services.</em></h1>
          <p>We monitor your networks and servers, resolve incidents and help your team get back to work when systems fail.</p>
          <div className="bf-s-actions">
            <a className="bf-s-primary" href="#desk">Try the demo <span aria-hidden="true">↓</span></a>
            <a className="bf-s-secondary" href="#project">Talk to us <span aria-hidden="true">↗</span></a>
          </div>
        </div>
        <MonitorArt />
      </div>
    </section>
    <OperationsDesk />
    <section className="bf-s-block bf-s-split" aria-labelledby="managed-coverage">
      <div>
        <p className="bf-s-label">Service coverage</p>
        <h2 id="managed-coverage">What we manage</h2>
      </div>
      <div className="bf-s-details">
        {coverage.map(([label, copy], index) =>
          <details key={label} open={index === 0}><summary>{label}</summary><p>{copy}</p></details>)}
      </div>
    </section>
    <section className="bf-s-block" aria-labelledby="managed-start">
      <p className="bf-s-label">Getting started</p>
      <h2 id="managed-start">How we take over support</h2>
      <ol className="bf-s-process">{onboarding.map(([label, copy]) =>
        <li key={label}><h3>{label}</h3><p>{copy}</p></li>)}</ol>
    </section>
    <section id="project" className="bf-s-block bf-s-split bf-s-project" aria-labelledby="managed-contact">
      <div>
        <p className="bf-s-label">Talk to us</p>
        <h2 id="managed-contact">Where do you need support?</h2>
        <p>Tell us how many people and sites you support, which systems you rely on and what keeps interrupting work. Please leave out credentials and sensitive network details.</p>
        <a className="bf-s-secondary" href="mailto:info@bitforge.com">info@bitforge.com <span aria-hidden="true">↗</span></a>
      </div>
      <Inquiry category="Managed Services" />
    </section>
  </div>;
}
