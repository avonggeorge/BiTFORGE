import Link from "next/link";
import type { CSSProperties } from "react";
import Inquiry from "@/features/contact/Inquiry";
import { getSolutions } from "@/experiences/solutions/catalog";
import { Skyline, StreetMonitor } from "@/experiences/solutions/smart-cities/StreetMonitor";
import "@/experiences/services/services.css";
import "@/experiences/solutions/solutions.css";
import "@/experiences/solutions/smart-cities/city.css";

export const metadata = {
  title: "Smart Cities",
  description: "Connect streetlights and field sensors to city maintenance teams. Try a streetlight fault simulation and plan a smart infrastructure pilot with BiTFORGE.",
};

const steps = [
  ["Survey one road", "Give each pole a location and an ID. Check power, signal coverage and access with the crew that maintains the road."],
  ["Connect the lights", "Record normal readings after dark. Test a lamp failure and a lost connection separately so the team can tell them apart."],
  ["Test the response", "Send a sample alert to the duty team. Check that the work order identifies the right pole and that staff can report a repair from the field."],
  ["Review the pilot", "Compare detection time, repair time and repeat visits with earlier records. Investigate false alarms before adding more roads."],
];

const roles: Record<string, string> = {
  "network-infrastructure": "Connect controllers to a gateway and test coverage along the road. Flag devices that stop reporting.",
  "cloud-infrastructure": "Collect readings against each pole ID. Keep a history of alerts and repairs so operators can spot recurring faults.",
  "managed-services": "Route each alert to the right team, track the work order and check fresh readings before closing it.",
};

export default function SmartCities() {
  const city = getSolutions().find(item => item.slug === "smart-cities")!;
  return <div className="bf-services bf-solutions bf-city">
    <section className="bf-s-hero" aria-labelledby="city-title">
      <div className="bf-s-hero-inner">
        <div className="bf-s-copy">
          <div className="bf-s-crumbs" role="navigation" aria-label="Breadcrumb">
            <Link href="/">Home</Link><span aria-hidden="true">/</span>
            <Link href="/solutions">Solutions</Link><span aria-hidden="true">/</span>
            <span aria-current="page">Smart Cities</span>
          </div>
          <h1 id="city-title">Smart <em>Cities.</em></h1>
          <p>We connect streetlights and sensors to city maintenance teams so they can find a fault, send the right crew and confirm the repair.</p>
          <div className="bf-s-actions">
            <a className="bf-s-primary" href="#streetlights">Try the demo <span aria-hidden="true">↓</span></a>
            <a className="bf-s-secondary" href="#project">Plan a pilot <span aria-hidden="true">↗</span></a>
          </div>
        </div>
        <Skyline/>
      </div>
    </section>
    <StreetMonitor/>
    <section className="bf-s-block" aria-labelledby="city-steps">
      <p className="bf-s-label">Pilot plan</p>
      <h2 id="city-steps">Start with one road</h2>
      <ol className="bf-s-process">{steps.map(([title, copy]) =>
        <li key={title}><h3>{title}</h3><p>{copy}</p></li>)}</ol>
    </section>
    <section className="bf-s-block" aria-labelledby="city-services">
      <p className="bf-s-label">Connected services</p>
      <h2 id="city-services">From sensor to service crew</h2>
      <div className="bf-s-cards">
        {city.services.map(service => <Link key={service.slug} href={service.path} prefetch={false}
          style={{"--tone":service.colour} as CSSProperties}>
          <div className="bf-s-symbols" aria-hidden="true">
            <span className={"bf-icon bf-"+service.slug}><i/><i/><i/></span><span>↗</span>
          </div>
          <h3>{service.slug === "managed-services" ? "Managed Services" : service.title}</h3><p>{roles[service.slug]}</p>
        </Link>)}
      </div>
    </section>
    <section id="project" className="bf-s-block bf-s-split bf-s-project" aria-labelledby="city-contact">
      <div>
        <p className="bf-s-label">Plan a pilot</p>
        <h2 id="city-contact">What would you like to monitor?</h2>
        <p>Tell us which assets you manage, how staff learn about faults and what you’d like to test first. Leave out access credentials and sensitive site details.</p>
        <a className="bf-s-secondary" href="mailto:info@bitforge.com">info@bitforge.com <span aria-hidden="true">↗</span></a>
      </div>
      <Inquiry category={city.title}/>
    </section>
    <div className="bf-s-block city-more">
      <Link href="/solutions#directory" className="bf-s-secondary"><span aria-hidden="true">←</span> All solutions</Link>
      <Link href="/solutions/industry-4-0" className="bf-s-secondary">Industry 4.0 <span aria-hidden="true">→</span></Link>
    </div>
  </div>;
}
