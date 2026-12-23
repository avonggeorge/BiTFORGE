import Link from "next/link";
import Inquiry from "@/features/contact/Inquiry";
import { AutomationArt, WorkflowBuilder } from "@/experiences/services/automation/WorkflowBuilder";
import "@/experiences/services/services.css";
import "@/experiences/services/automation/automation.css";

export const metadata = {
  title: "Automation",
  description: "Connect your business applications, automate recurring tasks and keep approvals in the right hands. Build and test a sample workflow with BiTFORGE.",
};

const services = [
  ["Approvals and handovers", "Route purchase requests, staff onboarding and service changes to the right person. We define who can approve each step and where a request goes if that person is away."],
  ["Application integration", "Connect forms, customer records and accounting tools through APIs and webhooks. We validate incoming data and prevent repeated events from creating duplicate records."],
  ["IT operations and alerts", "Turn monitoring events into tickets with the affected service, recent readings and a named owner. We group related alerts so one outage doesn’t produce dozens of tasks."],
  ["Scheduled reports", "Collect data on a schedule, check for missing entries and deliver reports to authorised teams. If a source is unavailable, the workflow flags the gap before publication."],
  ["Exception handling and audit trails", "Record which rule ran, what changed and where the process stopped. We set retry limits and give staff a way to review failed tasks before resuming them."],
] as const;

const process = [
  ["Map the task", "Follow a real request from start to finish. Identify repeated work, delays and decisions that need a person."],
  ["Set the rules", "Agree on the event that starts the workflow, the checks it must pass and who handles exceptions."],
  ["Test both paths", "Run sample events through the workflow. Check what happens when data is missing, a request repeats or a rule fails."],
  ["Roll out and review", "Start with one team, track completion times and failed runs, then adjust the rules before expanding."],
] as const;

export default function Automation() {
  return <div className="bf-services bf-automation-page">
    <section className="bf-s-hero" aria-labelledby="automation-title">
      <div className="bf-s-hero-inner">
        <div className="bf-s-copy">
          <div className="bf-s-crumbs" role="navigation" aria-label="Breadcrumb">
            <Link href="/">Home</Link><span aria-hidden="true">/</span>
            <Link href="/services">Services</Link><span aria-hidden="true">/</span>
            <span aria-current="page">Automation</span>
          </div>
          <h1 id="automation-title">Auto<em>mation.</em></h1>
          <p>We connect your tools so requests reach the right people, alerts become tickets and reports arrive on time.</p>
          <div className="bf-s-actions">
            <a className="bf-s-primary" href="#builder">Build a workflow <span aria-hidden="true">↓</span></a>
            <a className="bf-s-secondary" href="#project">Start a project <span aria-hidden="true">↗</span></a>
          </div>
        </div>
        <AutomationArt />
      </div>
    </section>
    <WorkflowBuilder />
    <section className="bf-s-block bf-s-split" aria-labelledby="automation-services">
      <div>
        <p className="bf-s-label">Capabilities</p>
        <h2 id="automation-services">What we automate</h2>
      </div>
      <div className="bf-s-details">
        {services.map(([name, description], index) =>
          <details key={name} open={index === 0}><summary>{name}</summary><p>{description}</p></details>)}
      </div>
    </section>
    <section className="bf-s-block" aria-labelledby="automation-process">
      <p className="bf-s-label">Our approach</p>
      <h2 id="automation-process">From manual task to workflow</h2>
      <ol className="bf-s-process">{process.map(([name, copy]) =>
        <li key={name}><h3>{name}</h3><p>{copy}</p></li>)}</ol>
    </section>
    <section id="project" className="bf-s-block bf-s-split bf-s-project" aria-labelledby="automation-project">
      <div>
        <p className="bf-s-label">Start a project</p>
        <h2 id="automation-project">Which task slows your team down?</h2>
        <p>Tell us what starts the task, which tools you use and who needs to approve the result. Please leave out passwords and API keys.</p>
        <a className="bf-s-secondary" href="mailto:info@bitforge.com">info@bitforge.com <span aria-hidden="true">↗</span></a>
      </div>
      <Inquiry category="Automation" />
    </section>
  </div>;
}
