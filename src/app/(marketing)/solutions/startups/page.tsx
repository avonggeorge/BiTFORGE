import Link from "next/link";
import type { CSSProperties } from "react";
import Inquiry from "@/features/contact/Inquiry";
import { getSolutions } from "@/experiences/solutions/catalog";
import { Launch, BookingDemo } from "@/experiences/solutions/startups/BookingDemo";
import "@/experiences/services/services.css";
import "@/experiences/solutions/solutions.css";
import "@/experiences/solutions/startups/startups.css";

export const metadata = {
  title: "Startup Solutions",
  description: "Turn one customer need into a working first release with BiTFORGE. Try a booking prototype and see how we test, launch and improve a product.",
};

const stages = [
  ["Find the problem", "Watch a customer book a session. Where do they have to wait, repeat a step or call someone for help?"],
  ["Test the idea", "Put a clickable prototype in front of a few customers. Check whether they can finish the task without instructions."],
  ["Launch a pilot", "Open bookings at one location. Test competing requests, cancellations and recovery after a dropped connection."],
  ["Choose what’s next", "Compare completed bookings with abandoned attempts. Ask customers where they got stuck before deciding which feature to build next."],
];

const contributions: Record<string, string> = {
  "software-engineering": "Build the customer screen and staff calendar. Check availability when saving each booking so two requests cannot claim the same time.",
  "cloud-infrastructure": "Set up separate test and live environments, monitor failed requests and rehearse a database restore before opening bookings.",
  cybersecurity: "Give customers access to their own appointments and staff access to their location. Test those boundaries before launch.",
};

export default function StartupSolutions() {
  const startup = getSolutions().find(area => area.slug === "startups")!;
  return <div className="bf-services bf-solutions bf-startup">
    <section className="bf-s-hero" aria-labelledby="su-title">
      <div className="bf-s-hero-inner">
        <div className="bf-s-copy">
          <div className="bf-s-crumbs" role="navigation" aria-label="Breadcrumb">
            <Link href="/">Home</Link><span aria-hidden="true">/</span>
            <Link href="/solutions">Solutions</Link><span aria-hidden="true">/</span>
            <span aria-current="page">Startups</span>
          </div>
          <h1 id="su-title">Startup <em>Solutions.</em></h1>
          <p>What should your first customers be able to do? We help you build that first feature, test it with real people and decide what to ship next.</p>
          <div className="bf-s-actions">
            <a className="bf-s-primary" href="#prototype">Try the prototype <span aria-hidden="true">↓</span></a>
            <a className="bf-s-secondary" href="#project">Discuss your idea <span aria-hidden="true">↗</span></a>
          </div>
        </div>
        <Launch/>
      </div>
    </section>
    <BookingDemo/>
    <section className="bf-s-block" aria-labelledby="su-stages">
      <p className="bf-s-label">From idea to launch</p>
      <h2 id="su-stages">What goes into a first release?</h2>
      <ol className="bf-s-process">{stages.map(([title, copy]) =>
        <li key={title}><h3>{title}</h3><p>{copy}</p></li>)}</ol>
    </section>
    <section className="bf-s-block" aria-labelledby="su-services">
      <p className="bf-s-label">Connected services</p>
      <h2 id="su-services">Behind the booking screen</h2>
      <div className="bf-s-cards">
        {startup.services.map(service => <Link key={service.slug} href={service.path} prefetch={false}
          style={{"--tone":service.colour} as CSSProperties}>
          <div className="bf-s-symbols" aria-hidden="true">
            <span className={"bf-icon bf-"+service.slug}><i/><i/><i/></span><span>↗</span>
          </div>
          <h3>{service.title}</h3><p>{contributions[service.slug]}</p>
        </Link>)}
      </div>
    </section>
    <section id="project" className="bf-s-block bf-s-split bf-s-project" aria-labelledby="su-contact">
      <div>
        <p className="bf-s-label">Plan your first release</p>
        <h2 id="su-contact">What are you building?</h2>
        <p>Tell us who your first users are, what they need to do and what you’ve tried so far. Leave out passwords and private customer details.</p>
        <a className="bf-s-secondary" href="mailto:info@bitforge.com">info@bitforge.com <span aria-hidden="true">↗</span></a>
      </div>
      <Inquiry category={startup.title}/>
    </section>
    <div className="bf-s-block su-more">
      <Link href="/solutions#directory" className="bf-s-secondary"><span aria-hidden="true">←</span> All solutions</Link>
      <Link href="/solutions/government" className="bf-s-secondary">Government Solutions <span aria-hidden="true">→</span></Link>
    </div>
  </div>;
}
