import Image from "next/image";
import Link from "next/link";
import Approach from "@/experiences/company/about/Approach";
import "@/experiences/services/services.css";
import "@/experiences/company/about/about.css";
export const metadata={title:"About BiTFORGE",description:"Meet BiTFORGE: a multidisciplinary technology company rooted in network engineering, software engineering and IT operations, with a forward-looking engineering philosophy."};
const capabilities=[
 {title:"Infrastructure that connects.",text:"From enterprise networks to cloud and edge systems, design the foundations that let people, applications and information work together.",href:"/services/network-infrastructure",label:"Network infrastructure",color:"cyan"},
 {title:"Software that creates value.",text:"Build applications, APIs and integrations around useful outcomes, with clear architecture and room for future evolution.",href:"/services/software-engineering",label:"Software engineering",color:"violet"},
 {title:"Operations that sustain.",text:"Bring operational visibility, security, reliability and controlled improvement into the life of every digital system.",href:"/services/managed-services",label:"Managed services",color:"mint"},
];
export default function AboutPage(){return <div className="bf-services bf-about">
 <section className="about-hero" aria-labelledby="about-title">
  <div className="about-hero-inner">
   <div className="about-hero-copy">
    <nav className="bf-s-crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><Link href="/company">Company</Link><span aria-hidden="true">/</span><span aria-current="page">About</span></nav>
    <p className="about-label">About BiTFORGE</p>
    <h1 id="about-title">Engineering <em>the whole system.</em></h1>
    <p>BiTFORGE is built around a multidisciplinary idea: technology is more powerful when infrastructure, software and operations are designed to work together.</p>
    <div className="about-actions"><a className="bf-s-primary" href="#identity">Discover who we are <span aria-hidden="true">↓</span></a><Link className="about-link" href="/company/our-story">Our story <span aria-hidden="true">↗</span></Link></div>
   </div>
   <figure className="about-hero-art"><Image src="/company/about.webp" width={1536} height={1024} alt="Conceptual sculpture of joined precision metal, translucent glass and illuminated components, representing integrated engineering." priority unoptimized/><figcaption>Three disciplines, one integrated system.</figcaption></figure>
  </div>
 </section>
 <section className="about-section about-identity" id="identity" aria-labelledby="about-identity-title">
  <p className="about-label">Who we are</p>
  <div className="about-heading"><h2 id="about-identity-title">Different disciplines.<br/>A shared purpose.</h2><div><p>BiTFORGE's identity draws on the intersection of network engineering, software engineering and IT operations. We see technology not as isolated products, but as systems that must be connected, useful and dependable.</p><p>Our direction is to help organizations navigate complexity with thoughtful engineering and build foundations that can adapt as technology changes.</p></div></div>
  <div className="about-capabilities">{capabilities.map(c=><article key={c.href} data-tone={c.color}><div className="about-cap-rule" aria-hidden="true"/><h3>{c.title}</h3><p>{c.text}</p><Link className="about-link" href={c.href}>{c.label} <span aria-hidden="true">↗</span></Link></article>)}</div>
 </section>
 <Approach/>
 <section className="about-section about-horizon" aria-labelledby="about-horizon-title">
  <div className="about-horizon-copy"><p className="about-label">Our next decade</p><h2 id="about-horizon-title">Designed for a world <em>that keeps changing.</em></h2><p>Our aspiration for 2036 is a technology ecosystem where intelligent applications, resilient infrastructure and responsible automation improve how people live and work. The future is not a promise of finished products; it is a direction for the engineering decisions we make today.</p><Link className="about-link" href="/company/mission-vision">Discover our mission and vision <span aria-hidden="true">↗</span></Link></div>
  <div className="about-horizon-topics"><article><h3>Intelligent by design</h3><p>Explore useful AI systems with human oversight, privacy and measurable outcomes.</p><Link href="/technology/artificial-intelligence" className="about-link">Artificial intelligence ↗</Link></article><article><h3>Resilient by default</h3><p>Design systems with recovery, observability and security in mind.</p><Link href="/technology/cybersecurity" className="about-link">Cybersecurity ↗</Link></article><article><h3>Adaptable over time</h3><p>Make change possible through modular systems, clear interfaces and maintainable foundations.</p><Link href="/solutions/infrastructure-modernization" className="about-link">Infrastructure modernization ↗</Link></article></div>
 </section>
 <section className="about-section about-cta" aria-labelledby="about-cta-title"><div><p className="about-label">Work with us</p><h2 id="about-cta-title">Let's build something that matters.</h2><p>Tell us about the challenge you're trying to solve.</p></div><Link className="bf-s-primary" href="/contact/contact-us">Start a conversation <span aria-hidden="true">↗</span></Link></section>
 <nav className="about-section about-bottom" aria-label="Company page navigation"><Link href="/company" className="about-link">← Company overview</Link><Link href="/company/our-story" className="about-link">Next · Our story →</Link></nav>
 </div>;}
