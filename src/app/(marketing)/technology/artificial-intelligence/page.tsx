import { Horizon } from "@/experiences/technology/horizon/Horizon";
import Link from "next/link";
import Inquiry from "@/features/contact/Inquiry";
import { Brain, FaultReview } from "@/experiences/technology/ai/FaultReview";
import "@/experiences/services/services.css";
import "@/experiences/technology/ai/ai.css";

export const metadata = {
  title: "Artificial Intelligence",
  description: "Explore future AI systems, autonomous research, robotics and human-governed agents."
};

export default function ArtificialIntelligence() {
  return <div className="bf-services bf-ai-tech">
    <section className="bf-s-hero" aria-labelledby="ai-title">
      <div className="bf-s-hero-inner">
        <div className="bf-s-copy">
          <div className="bf-s-crumbs" role="navigation" aria-label="Breadcrumb">
            <Link href="/">Home</Link><span aria-hidden="true">/</span>
            <Link href="/technology">Technology</Link><span aria-hidden="true">/</span>
            <span aria-current="page">Artificial Intelligence</span>
          </div>
          <h1 id="ai-title">Artificial <em>Intelligence</em></h1>
          <p>Intelligence that goes beyond prediction: adaptive agents, embodied reasoning and collaborative systems that could change how the world works.</p>
          <div className="bf-s-actions">
            <a className="bf-s-primary" href="#horizon">Explore 2036 <span aria-hidden="true">↓</span></a>
            <a className="bf-s-secondary" href="#foundations">Technical foundations <span aria-hidden="true">↓</span></a>
          </div>
        </div>
        <Brain/>
      </div>
    </section>
    <Horizon topic="artificial-intelligence"/>
    <details className="foundations" id="foundations"><summary>Explore the foundational experiment</summary>
    <div><a className="foundation-link" href="#review">Interactive experiment</a> · <a className="foundation-link" href="#method">How the model works</a></div>
    <FaultReview/>
    <section id="method" className="bf-s-block" aria-labelledby="ai-method">
      <p className="bf-s-label">Inside the model</p>
      <h2 id="ai-method">How a report gets its votes</h2>
      <ol className="bf-s-process">
        <li><h3>Compare reports</h3><p>Each report is paired with B01. The model checks how many minutes apart they arrived, whether they use the same switch and whether the symptoms match.</p></li>
        <li><h3>Find similar cases</h3><p>A nearest-neighbour classifier finds the three closest pairs in a set of 12 fictional examples. Each past pair with a shared fault casts one vote to group the reports.</p></li>
        <li><h3>Check the evidence</h3><p>The model cannot read the technician’s notes. An unplugged cable or a late report can change your decision. Compare the final groups with the repair records.</p></li>
      </ol>
      <details className="air-details">
        <summary>How does the model measure similarity?</summary>
        <p>Start with the absolute difference between the two time gaps in minutes. Add 10 points if the pairs differ on the same-switch check and another 10 if they differ on the symptom check. The lowest scores win. Ties follow the original example order.</p>
        <p>These weights are teaching choices. Votes count similar examples and do not measure probability. Judge a real deployment on independent cases, including missed connections and unrelated reports grouped by mistake.</p>
      </details>
      <Link className="bf-s-secondary" href="/services/artificial-intelligence">Explore AI services <span aria-hidden="true">↗</span></Link>
    </section>
    </details>
    <section className="bf-s-block bf-s-split bf-s-project" aria-labelledby="ai-enquiry">
      <div>
        <p className="bf-s-label">Talk to BiTFORGE</p>
        <h2 id="ai-enquiry">Which decisions take your team the most time?</h2>
        <p>Describe the decision, the information your team uses and the cost of a mistake. Please leave out personal details from support tickets and private logs.</p>
        <a className="bf-s-secondary" href="mailto:info@bitforge.com">info@bitforge.com <span aria-hidden="true">↗</span></a>
      </div>
      <Inquiry category="Artificial Intelligence"/>
    </section>
    <div className="bf-s-block air-row air-foot">
      <Link href="/technology" className="bf-s-secondary"><span aria-hidden="true">←</span> Technology</Link>
      <Link href="/technology/machine-learning" className="bf-s-secondary">Next · Machine Learning <span aria-hidden="true">→</span></Link>
    </div>
  </div>;
}
