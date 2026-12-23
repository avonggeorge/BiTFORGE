import Link from "next/link";
import type { CSSProperties } from "react";
import Inquiry from "@/features/contact/Inquiry";
import { getSolutions } from "@/experiences/solutions/catalog";
import { CivicHall, PermitDemo } from "@/experiences/solutions/government/PermitDemo";
import "@/experiences/services/services.css";
import "@/experiences/solutions/solutions.css";
import "@/experiences/solutions/government/government.css";

export const metadata = {
  title: "Government Solutions",
  description: "Design digital public services for residents and staff. Try a permit application, review a correction and track a decision with BiTFORGE.",
};

const stages = [
  ["Map the service", "Follow one request from the public counter to the final decision. Identify repeated questions, missing documents and who can resolve each issue."],
  ["Test access", "Try the form on a low-cost phone, with a keyboard and with a screen reader. Check that a slow connection or an interrupted upload won’t erase a draft."],
  ["Pilot at one office", "Let residents apply online or with staff assistance. Give them a reference they can use at the counter as well as on their phone."],
  ["Check the results", "Compare completion rates, repeat visits and review times with the previous process. Ask applicants and staff what still causes delays."],
];

const contributions: Record<string, string> = {
  "digital-transformation": "Work with frontline staff to simplify the form, agree on review steps and keep an assisted route open for residents who need it.",
  "software-engineering": "Build the application portal and staff queue. Link corrections and decisions to one case so residents can track progress without starting over.",
  cybersecurity: "Restrict access to assigned cases, separate review and administrative permissions, and record who viewed or changed sensitive details.",
};

export default function GovernmentSolutions() {
  const area = getSolutions().find(item => item.slug === "government")!;
  return <div className="bf-services bf-solutions bf-civic">
    <section className="bf-s-hero" aria-labelledby="civic-title">
      <div className="bf-s-hero-inner">
        <div className="bf-s-copy">
          <div className="bf-s-crumbs" role="navigation" aria-label="Breadcrumb">
            <Link href="/">Home</Link><span aria-hidden="true">/</span>
            <Link href="/solutions">Solutions</Link><span aria-hidden="true">/</span>
            <span aria-current="page">Government</span>
          </div>
          <h1 id="civic-title">Government <em>Solutions.</em></h1>
          <p>We help public agencies bring services online so residents can apply, correct a mistake and track a decision without another trip to the office.</p>
          <div className="bf-s-actions">
            <a className="bf-s-primary" href="#permit">Try the demo <span aria-hidden="true">↓</span></a>
            <a className="bf-s-secondary" href="#project">Plan a pilot <span aria-hidden="true">↗</span></a>
          </div>
        </div>
        <CivicHall/>
      </div>
    </section>
    <PermitDemo/>
    <section className="bf-s-block" aria-labelledby="civic-stages">
      <p className="bf-s-label">Pilot plan</p>
      <h2 id="civic-stages">Moving a public service online</h2>
      <ol className="bf-s-process">{stages.map(([title, copy]) =>
        <li key={title}><h3>{title}</h3><p>{copy}</p></li>)}</ol>
    </section>
    <section className="bf-s-block" aria-labelledby="civic-services">
      <p className="bf-s-label">Connected services</p>
      <h2 id="civic-services">From the public counter to the review desk</h2>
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
    <section id="project" className="bf-s-block bf-s-split bf-s-project" aria-labelledby="civic-contact">
      <div>
        <p className="bf-s-label">Plan a pilot</p>
        <h2 id="civic-contact">Which service would you like to improve?</h2>
        <p>Tell us who uses the service, how applications reach your team and where residents lose time. Please leave out personal records, case numbers and passwords.</p>
        <a className="bf-s-secondary" href="mailto:info@bitforge.com">info@bitforge.com <span aria-hidden="true">↗</span></a>
      </div>
      <Inquiry category={area.title}/>
    </section>
    <div className="bf-s-block cv-more">
      <Link href="/solutions#directory" className="bf-s-secondary"><span aria-hidden="true">←</span> All solutions</Link>
      <Link href="/solutions/smart-cities" className="bf-s-secondary">Smart Cities <span aria-hidden="true">→</span></Link>
    </div>
  </div>;
}
