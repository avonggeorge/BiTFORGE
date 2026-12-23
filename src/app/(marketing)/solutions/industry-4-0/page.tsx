import Link from "next/link";
import type { CSSProperties } from "react";
import Inquiry from "@/features/contact/Inquiry";
import { getSolutions } from "@/experiences/solutions/catalog";
import { AssemblyCell, MotorDemo } from "@/experiences/solutions/industry/MotorDemo";
import "@/experiences/services/services.css";
import "@/experiences/solutions/solutions.css";
import "@/experiences/solutions/industry/factory.css";

export const metadata = {
  title: "Industry 4.0",
  description: "Connect factory sensors to maintenance teams. Try a simulated conveyor motor, investigate a warning and compare planned maintenance with a breakdown.",
};

const stages = [
  ["Choose a machine", "Start with a recurring stoppage. Ask operators what changed before the last failure and check how much production time the line lost."],
  ["Establish a baseline", "Compare readings across shifts and loads. Match sensor timestamps to work orders so the team can trace a warning to an actual repair."],
  ["Test the alerts", "Replay previous incidents and normal load changes. Have operators flag missed faults and unnecessary alerts before connecting the maintenance queue."],
  ["Measure the result", "Track planned stops, breakdowns and time to repair. Review the results with the shift team before expanding to another line."],
];

const contributions: Record<string, string> = {
  "network-infrastructure": "Connect sensors through an industrial gateway. Separate plant traffic from office systems and buffer readings during a network interruption.",
  "artificial-intelligence": "Use labelled maintenance records to test which patterns predict a fault. Compare the model with a simple alert rule and review false alarms with operators.",
  automation: "Send an alert with the asset ID, readings and service history to the maintenance team. Track the work order through inspection and sign-off.",
};

export default function IndustrySolutions() {
  const area = getSolutions().find(item => item.slug === "industry-4-0")!;
  return <div className="bf-services bf-solutions bf-factory">
    <section className="bf-s-hero" aria-labelledby="factory-title">
      <div className="bf-s-hero-inner">
        <div className="bf-s-copy">
          <div className="bf-s-crumbs" role="navigation" aria-label="Breadcrumb">
            <Link href="/">Home</Link><span aria-hidden="true">/</span>
            <Link href="/solutions">Solutions</Link><span aria-hidden="true">/</span>
            <span aria-current="page">Industry 4.0</span>
          </div>
          <h1 id="factory-title">Industry <em>4.0</em></h1>
          <p>We connect factory equipment to maintenance teams so they can spot early signs of wear and plan repairs before a machine stops the line.</p>
          <div className="bf-s-actions">
            <a className="bf-s-primary" href="#motor">Try the simulator <span aria-hidden="true">↓</span></a>
            <a className="bf-s-secondary" href="#project">Plan a pilot <span aria-hidden="true">↗</span></a>
          </div>
        </div>
        <AssemblyCell/>
      </div>
    </section>
    <MotorDemo/>
    <section className="bf-s-block" aria-labelledby="factory-plan">
      <p className="bf-s-label">Pilot plan</p>
      <h2 id="factory-plan">Test predictive maintenance on one line</h2>
      <ol className="bf-s-process">{stages.map(([title, copy]) =>
        <li key={title}><h3>{title}</h3><p>{copy}</p></li>)}</ol>
    </section>
    <section className="bf-s-block" aria-labelledby="factory-services">
      <p className="bf-s-label">Connected services</p>
      <h2 id="factory-services">From sensor reading to work order</h2>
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
    <section id="project" className="bf-s-block bf-s-split bf-s-project" aria-labelledby="factory-contact">
      <div>
        <p className="bf-s-label">Plan a pilot</p>
        <h2 id="factory-contact">Where does your line lose time?</h2>
        <p>Tell us which machine stops most often, what your team measures and how you record repairs. Leave out credentials and sensitive plant details.</p>
        <a className="bf-s-secondary" href="mailto:info@bitforge.com">info@bitforge.com <span aria-hidden="true">↗</span></a>
      </div>
      <Inquiry category={area.title}/>
    </section>
    <div className="bf-s-block factory-more">
      <Link href="/solutions#directory" className="bf-s-secondary"><span aria-hidden="true">←</span> All solutions</Link>
      <Link href="/solutions/infrastructure-modernization" className="bf-s-secondary">Infrastructure Modernization <span aria-hidden="true">→</span></Link>
    </div>
  </div>;
}
