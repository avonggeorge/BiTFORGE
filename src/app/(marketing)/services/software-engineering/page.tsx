import Link from "next/link";
import SignalArt from "@/experiences/services/SignalArt";
import SoftwareLab from "@/experiences/services/software/SoftwareLab";
import Inquiry from "@/features/contact/Inquiry";
import "@/experiences/services/services.css";
import "@/experiences/services/software/software.css";

export const metadata = {
  title: "Software Engineering",
  description: "Explore custom web applications, APIs and integrations from BiTFORGE. Try interactive examples for education, IT support and inventory management.",
};

const capabilities = [
  ["Web applications and portals", "Give staff, customers or students a place to complete tasks and track progress. We map each role to the screens and records it needs, then test those workflows on desktop and mobile."],
  ["APIs and integrations", "Connect existing tools so a change in one reaches the others. We document the data each system accepts and plan how to handle duplicate requests, timeouts and failed updates."],
  ["Backend systems and databases", "Design how records relate, what changes are allowed and who can make them. We build the application logic, plan data migrations and test backup recovery."],
  ["Application modernisation", "Move an existing application forward in manageable releases. We identify the busiest workflows, capture their behaviour in tests and replace the parts that slow your team down."],
  ["Testing, deployment and support", "Automate checks before each release and prepare a rollback plan. After launch, we can monitor errors, investigate performance issues and train your team to manage the application."],
];

const delivery = [
  ["Define the workflow", "We map the task with the people who perform it and agree on what a successful first release should do."],
  ["Test a prototype", "Your team tries the main screens with sample data and flags confusing steps before development."],
  ["Build and review", "We deliver working features in stages, test permissions and integrations, and review each release with you."],
  ["Launch and hand over", "We deploy the application, verify key workflows and provide source code, documentation and a support plan."],
];

export default function SoftwareEngineering() {
  return <div className="bf-services bf-software">
    <section className="bf-s-hero" aria-labelledby="software-title">
      <div className="bf-s-hero-inner">
        <div className="bf-s-copy">
          <div className="bf-s-crumbs" role="navigation" aria-label="Breadcrumb">
            <Link href="/">Home</Link><span aria-hidden="true">/</span>
            <Link href="/services">Services</Link><span aria-hidden="true">/</span>
            <span aria-current="page">Software engineering</span>
          </div>
          <h1 id="software-title">Software <em>engineering.</em></h1>
          <p>We build web applications, APIs and internal tools that fit the way your team works.</p>
          <div className="bf-s-actions">
            <a className="bf-s-primary" href="#demos">Try a demo <span aria-hidden="true">↓</span></a>
            <a className="bf-s-secondary" href="#project">Start a project <span aria-hidden="true">↗</span></a>
          </div>
        </div>
        <SignalArt software />
      </div>
    </section>

    <SoftwareLab />

    <section className="bf-s-block bf-s-split" aria-labelledby="software-capabilities">
      <div>
        <p className="bf-s-label">Capabilities</p>
        <h2 id="software-capabilities">What we build</h2>
      </div>
      <div className="bf-s-details">
        {capabilities.map(([name,copy],index)=>
          <details key={name} open={index===0}><summary>{name}</summary><p>{copy}</p></details>)}
      </div>
    </section>

    <section className="bf-s-block" aria-labelledby="software-delivery">
      <p className="bf-s-label">Our approach</p>
      <h2 id="software-delivery">From first sketch to release</h2>
      <ol className="bf-s-process">{delivery.map(([name,copy])=>
        <li key={name}><h3>{name}</h3><p>{copy}</p></li>)}</ol>
    </section>

    <section id="project" className="bf-s-block bf-s-split bf-s-project" aria-labelledby="software-project">
      <div>
        <p className="bf-s-label">Start a project</p>
        <h2 id="software-project">What should your software do?</h2>
        <p>Tell us who will use it, which tasks take the most time today and what tools you already use.</p>
        <a className="bf-s-secondary" href="mailto:info@bitforge.com">info@bitforge.com <span aria-hidden="true">↗</span></a>
      </div>
      <Inquiry category="Software Engineering" />
    </section>
  </div>;
}
