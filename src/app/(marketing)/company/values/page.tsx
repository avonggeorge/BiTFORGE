import Image from "next/image";
import Link from "next/link";
import ValuesExplorer from "@/experiences/company/values/ValuesExplorer";
import "@/experiences/services/services.css";
import "@/experiences/company/values/values.css";
export const metadata={title:"Our Values",description:"Explore six proposed BiTFORGE engineering values: precision, integrity, innovation, resilience, collaboration and continuous improvement."};
export default function OurValues(){return <div className="bf-services bf-values">
 <section className="val-hero" aria-labelledby="val-title">
  <div className="val-hero-inner">
   <div className="val-hero-copy">
    <nav className="bf-s-crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><Link href="/company">Company</Link><span aria-hidden="true">/</span><span aria-current="page">Our values</span></nav>
    <p className="val-label">Our values</p>
    <h1 id="val-title">What we build <em>reflects who we are.</em></h1>
    <p>Engineering is more than technical capability. It is the care, responsibility and judgment behind every decision that gives technology its lasting value.</p>
    <div className="val-actions"><a className="bf-s-primary" href="#principles">Explore our values <span aria-hidden="true">↓</span></a><Link href="/company/mission-vision" className="val-link">Mission & vision ↗</Link></div>
   </div>
   <figure className="val-art"><Image src="/company/values.webp" width={1536} height={1024} alt="Conceptual image of engineers collaborating on a precision-machined component." priority unoptimized/><figcaption>Precision and collaboration · Concept illustration</figcaption></figure>
  </div>
 </section>
 <section className="val-section val-intro" aria-labelledby="val-intro-title"><div><p className="val-label">Our engineering culture</p><h2 id="val-intro-title">Standards for the decisions that matter.</h2></div><div><p>BiTFORGE’s proposed values connect the way we think with the way we design, deliver and sustain technology. They are a shared standard to aspire to, especially when choices involve complexity, uncertainty or competing priorities.</p><Link href="/company/about" className="val-link">Discover our engineering approach ↗</Link></div></section>
 <ValuesExplorer/>
 <section className="val-section val-culture" aria-labelledby="val-culture-title"><div className="val-heading"><div><p className="val-label">A culture for 2036</p><h2 id="val-culture-title">Principles that outlast the technology.</h2></div><p>Tools will change. The responsibility to build systems that serve people, respect information and respond to new challenges should not.</p></div><div className="val-culture-grid"><article><h3>Human judgment in intelligent systems.</h3><p>Explore AI and automation with transparent goals, accountable decisions and appropriate human oversight.</p><Link className="val-link" href="/technology/artificial-intelligence">Artificial intelligence ↗</Link></article><article><h3>Trust in an interconnected world.</h3><p>Design privacy, security and recoverability into digital environments as they become more complex.</p><Link className="val-link" href="/technology/cybersecurity">Cybersecurity ↗</Link></article><article><h3>Learning across disciplines.</h3><p>Improve how teams share knowledge, connect technologies and respond to changing needs.</p><Link className="val-link" href="/careers/learning-programs">Learning programs ↗</Link></article></div></section>
 <section className="val-section val-cta" aria-labelledby="val-cta-title"><div><p className="val-label">Shared principles</p><h2 id="val-cta-title">Let's build with purpose.</h2><p>Explore opportunities to work with BiTFORGE on meaningful technology.</p></div><Link href="/contact/contact-us" className="bf-s-primary">Start a conversation <span aria-hidden="true">↗</span></Link></section>
 <nav className="val-section val-bottom" aria-label="Company page navigation"><Link href="/company/mission-vision" className="val-link">← Mission & vision</Link><Link href="/company/leadership" className="val-link">Next · Leadership →</Link></nav>
 </div>;}
