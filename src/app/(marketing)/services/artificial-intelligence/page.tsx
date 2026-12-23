import Link from "next/link";
import Inquiry from "@/features/contact/Inquiry";
import { NeuralArt, IntelligenceLab } from "@/experiences/services/ai/IntelligenceLab";
import "@/experiences/services/services.css";
import "@/experiences/services/ai/intelligence.css";

export const metadata = {
  title: "Artificial Intelligence",
  description: "Explore AI tools for ticket routing, network monitoring and document search. Try interactive demos and plan a pilot with BiTFORGE.",
};

const capabilities = [
  ["Document search and assistants", "Help staff find the right passage in a manual, policy or knowledge base. We connect approved sources, respect access permissions and link each answer to the material behind it."],
  ["Ticket routing and classification", "Use past support requests to suggest which team should handle a new issue. Staff can correct the suggestion or send an ambiguous request for review."],
  ["Anomaly detection", "Compare incoming network or application metrics with typical behaviour. We test alerts against past incidents and tune the thresholds with the people who respond to them."],
  ["Document processing", "Extract fields from invoices, forms and reports. Check each value against your business rules and send incomplete records to a reviewer before updating another system."],
  ["Model evaluation and monitoring", "Measure errors on representative examples, including rare cases. After launch, we track changes in performance and document when to retrain, roll back or pause the system."],
] as const;

const delivery = [
  ["Pick one task", "Choose a recurring decision and record how long it takes today, how often it goes wrong and who checks it."],
  ["Prepare examples", "Review data access, remove unnecessary personal details and set aside cases the model will only see during testing."],
  ["Run a pilot", "Compare suggestions with your team’s decisions. Examine mistakes together and agree on when a person needs to step in."],
  ["Deploy and review", "Connect the tool to your workflow, train reviewers and track mistakes alongside the time saved."],
] as const;

export default function ArtificialIntelligence() {
  return <div className="bf-services bf-intelligence">
    <section className="bf-s-hero" aria-labelledby="ai-title">
      <div className="bf-s-hero-inner">
        <div className="bf-s-copy">
          <div className="bf-s-crumbs" role="navigation" aria-label="Breadcrumb">
            <Link href="/">Home</Link><span aria-hidden="true">/</span>
            <Link href="/services">Services</Link><span aria-hidden="true">/</span>
            <span aria-current="page">Artificial intelligence</span>
          </div>
          <h1 id="ai-title">Artificial <em>intelligence.</em></h1>
          <p>We build AI tools that help teams find answers in documents, route requests and spot problems in their networks.</p>
          <div className="bf-s-actions">
            <a className="bf-s-primary" href="#demos">Try the demos <span aria-hidden="true">↓</span></a>
            <a className="bf-s-secondary" href="#project">Start a project <span aria-hidden="true">↗</span></a>
          </div>
        </div>
        <NeuralArt />
      </div>
    </section>

    <IntelligenceLab />

    <section className="bf-s-block bf-s-split" aria-labelledby="ai-capabilities">
      <div>
        <p className="bf-s-label">Capabilities</p>
        <h2 id="ai-capabilities">What we build</h2>
      </div>
      <div className="bf-s-details">
        {capabilities.map(([name, copy], i) =>
          <details key={name} open={i === 0}><summary>{name}</summary><p>{copy}</p></details>)}
      </div>
    </section>
    <section className="bf-s-block" aria-labelledby="ai-delivery">
      <p className="bf-s-label">Our approach</p>
      <h2 id="ai-delivery">From pilot to production</h2>
      <ol className="bf-s-process">{delivery.map(([title, copy]) =>
        <li key={title}><h3>{title}</h3><p>{copy}</p></li>)}</ol>
    </section>
    <section id="project" className="bf-s-block bf-s-split bf-s-project" aria-labelledby="ai-project">
      <div>
        <p className="bf-s-label">Start a project</p>
        <h2 id="ai-project">Which task takes up your team’s time?</h2>
        <p>Describe the task, the tools you use and what a better result would look like. Please leave out confidential records and customer details.</p>
        <a className="bf-s-secondary" href="mailto:info@bitforge.com">info@bitforge.com <span aria-hidden="true">↗</span></a>
      </div>
      <Inquiry category="Artificial Intelligence" />
    </section>
  </div>;
}
