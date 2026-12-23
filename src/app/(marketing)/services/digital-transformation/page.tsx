import Link from "next/link";
import Inquiry from "@/features/contact/Inquiry";
import { TransformationArt, RolloutPlanner } from "@/experiences/services/transformation/RolloutPlanner";
import "@/experiences/services/services.css";
import "@/experiences/services/transformation/transformation.css";

export const metadata = {
  title: "Digital Transformation",
  description: "Plan a digital rollout with BiTFORGE. Compare staff time, pilot a new process and move your records and teams over in stages.",
};

const services = [
  ["Process reviews", "We follow a request from submission to completion with the people who handle it. Together we identify where information gets entered twice, decisions stall or records go missing."],
  ["Digital forms and approvals", "We turn paper forms and email chains into shared records. Staff can see who owns a request, what is missing and which decisions still need a person."],
  ["Data migration", "We map fields, flag duplicate records and test a sample transfer. Your team checks totals, permissions and individual records before the full move."],
  ["System integration", "We connect the tools you want to keep. For example, an approved purchase can update the finance system without someone copying details from a spreadsheet."],
  ["Staff training and adoption", "We practise common tasks with a pilot group, write short guides and collect feedback. We use that feedback to fix confusing steps before the next team joins."],
  ["Performance reviews", "We compare handling time, errors and completion rates with the original process. Those results help you decide whether to expand, adjust or pause the rollout."],
] as const;

const phases = [
  ["Measure", "Choose one process and record how much staff time each case takes today."],
  ["Pilot", "Try the new process with one team. Keep a way back to the old system."],
  ["Check", "Compare the pilot with your baseline. Review errors and staff feedback alongside time saved."],
  ["Expand", "Bring teams across in stages. Retire the old process once records and access are verified."],
] as const;

export default function DigitalTransformation() {
  return <div className="bf-services bf-transform-page">
    <section className="bf-s-hero" aria-labelledby="dt-title">
      <div className="bf-s-hero-inner">
        <div className="bf-s-copy">
          <div className="bf-s-crumbs" role="navigation" aria-label="Breadcrumb">
            <Link href="/">Home</Link><span aria-hidden="true">/</span>
            <Link href="/services">Services</Link><span aria-hidden="true">/</span>
            <span aria-current="page">Digital Transformation</span>
          </div>
          <h1 id="dt-title">Digital <em>Transformation.</em></h1>
          <p>We help teams move from paper forms and scattered spreadsheets to connected systems, one process at a time.</p>
          <div className="bf-s-actions">
            <a className="bf-s-primary" href="#planner">Plan a rollout <span aria-hidden="true">↓</span></a>
            <a className="bf-s-secondary" href="#project">Talk to us <span aria-hidden="true">↗</span></a>
          </div>
        </div>
        <TransformationArt />
      </div>
    </section>
    <RolloutPlanner />
    <section className="bf-s-block bf-s-split" aria-labelledby="dt-coverage">
      <div>
        <p className="bf-s-label">Capabilities</p>
        <h2 id="dt-coverage">What we help you change</h2>
      </div>
      <div className="bf-s-details">
        {services.map(([label, copy], index) =>
          <details key={label} open={index === 0}><summary>{label}</summary><p>{copy}</p></details>)}
      </div>
    </section>
    <section className="bf-s-block" aria-labelledby="dt-approach">
      <p className="bf-s-label">Our approach</p>
      <h2 id="dt-approach">From pilot to rollout</h2>
      <ol className="bf-s-process">{phases.map(([label, copy]) =>
        <li key={label}><h3>{label}</h3><p>{copy}</p></li>)}</ol>
    </section>
    <section id="project" className="bf-s-block bf-s-split bf-s-project" aria-labelledby="dt-contact">
      <div>
        <p className="bf-s-label">Start a project</p>
        <h2 id="dt-contact">Which process would you change first?</h2>
        <p>Tell us where work gets held up, who handles it and what a better result would look like. Please leave out personal records and login details.</p>
        <a className="bf-s-secondary" href="mailto:info@bitforge.com">info@bitforge.com <span aria-hidden="true">↗</span></a>
      </div>
      <Inquiry category="Digital Transformation" />
    </section>
  </div>;
}
