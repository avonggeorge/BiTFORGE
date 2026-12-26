import Image from "next/image";
import Link from "next/link";
import LeadershipModel from "@/experiences/company/leadership/LeadershipModel";
import "@/experiences/services/services.css";
import "@/experiences/company/leadership/leadership.css";
export const metadata={title:"Leadership",description:"Explore the engineering perspective behind BiTFORGE and a proposed leadership model grounded in purpose, technical judgment, accountability and collaboration."};
export default function LeadershipPage(){return <div className="bf-services bf-leadership">
 <section className="lead-hero" aria-labelledby="lead-title">
  <div className="lead-hero-art"><Image src="/company/leadership.webp" alt="" width={1536} height={1024} priority unoptimized/></div>
  <div className="lead-hero-inner"><div className="lead-hero-copy">
   <nav className="bf-s-crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><Link href="/company">Company</Link><span aria-hidden="true">/</span><span aria-current="page">Leadership</span></nav>
   <p className="lead-label">Leadership</p>
   <h1 id="lead-title">Lead with purpose. <em>Build with conviction.</em></h1>
   <p>Leadership in technology means connecting vision to execution, making difficult decisions responsibly and creating the conditions for people to do meaningful work.</p>
   <div className="lead-actions"><a href="#perspective" className="bf-s-primary">Explore our perspective <span aria-hidden="true">↓</span></a><a href="#leadership-model" className="lead-link">Leadership model ↓</a></div>
  </div><p className="lead-hero-caption">Strategic direction · Concept illustration</p></div>
 </section>
 <section id="perspective" className="lead-section lead-perspective" aria-labelledby="lead-perspective-title">
  <div className="lead-perspective-name"><p className="lead-label">The perspective behind BiTFORGE</p><div className="lead-name-card"><span className="lead-initials" aria-hidden="true">GA</span><h2 id="lead-perspective-title">George Avong</h2><p>Network engineering · Software engineering · IT operations</p></div></div>
  <div className="lead-perspective-copy"><h3>Engineering is a responsibility, not just a capability.</h3><p>George’s professional background brings together the design of connected infrastructure, the practical demands of operating technology and the creative discipline of building software. These perspectives inform the BiTFORGE concept and its multidisciplinary direction.</p><p>The founding idea is to approach technology as an integrated system: understand what people need, choose the right architecture, build deliberately, and continue improving after deployment.</p><div className="lead-actions"><Link className="lead-link" href="/company/our-story">Our story ↗</Link><Link className="lead-link" href="/company/about">About BiTFORGE ↗</Link></div></div>
 </section>
 <LeadershipModel/>
 <section className="lead-section lead-principles" aria-labelledby="lead-principles-title">
  <div className="lead-heading"><div><p className="lead-label">Leading toward 2036</p><h2 id="lead-principles-title">Technology changes.<br/>Responsibility remains.</h2></div><p>Leadership must adapt as systems become more intelligent, interconnected and consequential.</p></div>
  <div className="lead-principle-grid"><article><h3>Accountable decisions.</h3><p>Keep human judgment, transparent trade-offs and clear ownership at the center of engineering decisions.</p><Link className="lead-link" href="/company/values">Our values ↗</Link></article><article><h3>Learning and adaptability.</h3><p>Develop capabilities across disciplines, question assumptions and make knowledge sharing part of how work improves.</p><Link className="lead-link" href="/careers/learning-programs">Learning programs ↗</Link></article><article><h3>Long-term thinking.</h3><p>Balance immediate needs with resilient systems and responsible innovation that can evolve over time.</p><Link className="lead-link" href="/company/mission-vision">Mission & vision ↗</Link></article></div>
 </section>
 <section className="lead-section lead-cta" aria-labelledby="lead-cta-title"><div><p className="lead-label">Work with BiTFORGE</p><h2 id="lead-cta-title">The best ideas are rarely built alone.</h2><p>For leadership, organizational or collaboration inquiries, start a conversation with us.</p></div><Link className="bf-s-primary" href="/contact/contact-us">Get in touch <span aria-hidden="true">↗</span></Link></section>
 <nav className="lead-section lead-bottom" aria-label="Company page navigation"><Link href="/company/values" className="lead-link">← Our values</Link><Link href="/company/partnerships" className="lead-link">Next · Partnerships →</Link></nav>
 </div>;}
