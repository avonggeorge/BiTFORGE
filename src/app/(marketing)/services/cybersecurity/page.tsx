import Link from "next/link";
import Inquiry from "@/features/contact/Inquiry";
import { SecurityDesk, ShieldArt } from "@/experiences/services/security/SecurityDesk";
import "@/experiences/services/services.css";
import "@/experiences/services/security/security.css";

export const metadata = {
  title: "Cybersecurity",
  description: "Explore how BiTFORGE protects accounts, networks and data. Try a simulated security dashboard and review our approach to incident response.",
};

const services = [
  ["Identity and access management", "We check who can reach critical applications, remove unused accounts and set up role-based permissions. We also help teams adopt multi-factor authentication and review access when staff change roles."],
  ["Network protection", "We separate staff, guest and device traffic, review firewall rules and check remote access. You receive a map of which systems can communicate and a record of approved exceptions."],
  ["Application and cloud security", "We review permissions, configuration and how applications handle sensitive data. We work with your developers to add security checks to the release process."],
  ["Monitoring and incident response", "We bring relevant events from identity systems, devices and applications into one view. Together we define when to raise an alert, who responds and what evidence to keep."],
  ["Backup and recovery", "We review backup access and retention, then rehearse a restore with your team. We record the recovery time and compare the restored data with the last known good copy."],
  ["Staff training and incident exercises", "We run exercises based on situations your team might encounter, from a lost device to a suspicious sign-in. Each exercise ends with named actions and a date to review progress."],
] as const;

const process = [
  ["Identify priorities", "Map the systems your business depends on, who owns them and what an interruption would cost."],
  ["Review controls", "Check access, network boundaries and monitoring. Rank gaps by their likely impact on your operations."],
  ["Make changes", "Agree on a change window, apply the fixes and verify that staff can still complete their work."],
  ["Test the response", "Rehearse an incident, confirm who makes each decision and hand over an updated response plan."],
] as const;

export default function Cybersecurity() {
  return <div className="bf-services bf-security">
    <section className="bf-s-hero" aria-labelledby="security-title">
      <div className="bf-s-hero-inner">
        <div className="bf-s-copy">
          <div className="bf-s-crumbs" role="navigation" aria-label="Breadcrumb">
            <Link href="/">Home</Link><span aria-hidden="true">/</span>
            <Link href="/services">Services</Link><span aria-hidden="true">/</span>
            <span aria-current="page">Cybersecurity</span>
          </div>
          <h1 id="security-title">Cyber<em>security.</em></h1>
          <p>We help your team control access, spot unusual activity and respond to security incidents.</p>
          <div className="bf-s-actions">
            <a className="bf-s-primary" href="#dashboard">Try the dashboard <span aria-hidden="true">↓</span></a>
            <a className="bf-s-secondary" href="#project">Start a project <span aria-hidden="true">↗</span></a>
          </div>
        </div>
        <ShieldArt />
      </div>
    </section>
    <SecurityDesk />
    <section className="bf-s-block bf-s-split" aria-labelledby="security-capabilities">
      <div>
        <p className="bf-s-label">Capabilities</p>
        <h2 id="security-capabilities">How we protect your business</h2>
      </div>
      <div className="bf-s-details">
        {services.map(([name, description], index) =>
          <details key={name} open={index === 0}>
            <summary>{name}</summary><p>{description}</p>
          </details>)}
      </div>
    </section>
    <section className="bf-s-block" aria-labelledby="security-process">
      <p className="bf-s-label">Our approach</p>
      <h2 id="security-process">From assessment to rehearsal</h2>
      <ol className="bf-s-process">
        {process.map(([name, copy]) =>
          <li key={name}><h3>{name}</h3><p>{copy}</p></li>)}
      </ol>
    </section>
    <section id="project" className="bf-s-block bf-s-split bf-s-project" aria-labelledby="security-project">
      <div>
        <p className="bf-s-label">Start a project</p>
        <h2 id="security-project">What do you need to protect?</h2>
        <p>Tell us which services matter most and where your team needs help. Please leave out passwords, access keys and incident logs.</p>
        <a className="bf-s-secondary" href="mailto:info@bitforge.com">info@bitforge.com <span aria-hidden="true">↗</span></a>
      </div>
      <Inquiry category="Cybersecurity" />
    </section>
  </div>;
}
