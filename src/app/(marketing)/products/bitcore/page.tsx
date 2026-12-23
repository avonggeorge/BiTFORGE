import Link from "next/link";
import Inquiry from "@/features/contact/Inquiry";
import { CoreArt, IncidentLab } from "@/experiences/products/bitcore/IncidentLab";
import "@/experiences/services/services.css";
import "@/experiences/products/bitcore/bitcore.css";

export const metadata = {
  title: "BitCore",
  description: "Explore the BitCore infrastructure mapping concept. Trace two sample outages, compare branch connectivity and verify that staff can place orders again.",
};

const questions = [
  ["Which services rely on this link?", "Start with a task such as placing an order. Trace it from the branch network through the gateway and carrier link to the application. Include the backup path and the team responsible for each connection."],
  ["How would the team confirm a fault?", "Compare branch reports with gateway checks and application responses from other sites. Record when each observation was made. An old reading can make a healthy link look like the cause."],
  ["What counts as recovery?", "Agree on a task that staff can repeat safely. Check that a test order appears exactly once, record which route carried it and keep any outstanding carrier repair open."],
];

export default function BitCorePage() {
  return <div className="bf-services bf-core">
    <section className="bf-s-hero" aria-labelledby="core-title">
      <div className="bf-s-hero-inner">
        <div className="bf-s-copy">
          <div className="bf-s-crumbs" role="navigation" aria-label="Breadcrumb">
            <Link href="/">Home</Link><span aria-hidden="true">/</span>
            <Link href="/products">Products</Link><span aria-hidden="true">/</span>
            <span aria-current="page">BitCore</span>
          </div>
          <h1 id="core-title">Bit<em>Core</em></h1>
          <p className="core-tagline">Trace an outage to its source.</p>
          <p>BitCore is a product concept for mapping the connections between branch networks, cloud services and the applications people rely on.</p>
          <div className="bf-s-actions">
            <a href="#map" className="bf-s-primary">Try the network map <span aria-hidden="true">↓</span></a>
            <a href="#project" className="bf-s-secondary">Discuss a pilot <span aria-hidden="true">↗</span></a>
          </div>
        </div>
        <CoreArt/>
      </div>
    </section>
    <IncidentLab/>
    <section className="bf-s-block bf-s-split" aria-labelledby="core-pilot">
      <div>
        <p className="bf-s-label">Pilot planning</p>
        <h2 id="core-pilot">Start with one branch and one service</h2>
      </div>
      <div className="bf-s-details">
        {questions.map(([question,answer])=><details key={question}>
          <summary>{question}</summary><p>{answer}</p>
        </details>)}
      </div>
    </section>
    <section id="project" className="bf-s-block bf-s-split bf-s-project" aria-labelledby="core-contact">
      <div>
        <p className="bf-s-label">Discuss BitCore</p>
        <h2 id="core-contact">Which outage is hardest to trace?</h2>
        <p>Tell us what goes offline, which sites it affects and how your team investigates. Leave out passwords, IP addresses and private network diagrams.</p>
        <a className="bf-s-secondary" href="mailto:info@bitforge.com">info@bitforge.com <span aria-hidden="true">↗</span></a>
      </div>
      <Inquiry category="BitCore"/>
    </section>
    <div className="bf-s-block core-more">
      <Link href="/products#explorer" className="bf-s-secondary"><span aria-hidden="true">←</span> All products</Link>
      <Link href="/products/bitai" className="bf-s-secondary">Next product · BitAI <span aria-hidden="true">→</span></Link>
    </div>
  </div>;
}
