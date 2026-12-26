import Image from "next/image";
import Link from "next/link";
import Horizon from "@/experiences/company/vision/Horizon";
import "@/experiences/services/services.css";
import "@/experiences/company/vision/vision.css";
export const metadata={title:"Mission & Vision",description:"Explore BiTFORGE’s mission to build dependable digital systems and its aspiration for an intelligent, resilient and inclusive technology future by 2036."};
const commitments=[
 {title:"Technology with purpose.",description:"Understand the real challenge first. Choose technology for the value it creates rather than its novelty.",href:"/solutions",link:"Explore solutions"},
 {title:"Reliability as a responsibility.",description:"Design security, maintainability and operational resilience into systems from the beginning.",href:"/services",link:"Explore services"},
 {title:"Progress that includes people.",description:"Consider accessibility, responsible innovation and the environments in which technology will be used.",href:"/industries",link:"Explore industries"},
];
export default function MissionVision(){return <div className="bf-services bf-mv">
 <section className="mv-hero" aria-labelledby="mv-title">
  <div className="mv-hero-intro">
   <nav className="bf-s-crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><Link href="/company">Company</Link><span aria-hidden="true">/</span><span aria-current="page">Mission & vision</span></nav>
   <p className="mv-label">Mission & vision</p>
   <h1 id="mv-title">Purpose today. <em>Possibility tomorrow.</em></h1>
   <p>Engineering technology that solves real problems now, while building the foundations for a more capable, connected future.</p>
   <div className="mv-actions"><a href="#purpose" className="bf-s-primary">Discover our purpose <span aria-hidden="true">↓</span></a><a href="#horizon" className="mv-link">Vision 2036 <span aria-hidden="true">↓</span></a></div>
  </div>
  <figure className="mv-hero-art"><Image src="/company/mission-vision.webp" width={1536} height={1024} priority unoptimized alt="Conceptual future innovation district with sustainable architecture, greenery and electric transit in an African landscape."/><figcaption>Vision 2036 · Conceptual innovation district</figcaption></figure>
 </section>
 <section className="mv-section mv-purpose" id="purpose" aria-labelledby="mv-purpose-title">
  <p className="mv-label">Our purpose</p><h2 id="mv-purpose-title">What drives us.<br/>Where we are going.</h2>
  <div className="mv-statements">
   <article className="mv-statement"><p className="mv-label">Our mission</p><h3>Build secure, dependable and intelligent digital systems that solve meaningful problems.</h3><p>Bring infrastructure, software engineering and IT operations together to help people and organizations make effective use of technology — with solutions designed for real conditions and long-term usefulness.</p><Link className="mv-link" href="/services">How we can help ↗</Link></article>
   <article className="mv-statement mv-statement-vision"><p className="mv-label">Our vision</p><h3>A future where technology expands what people and organizations can achieve.</h3><p>From our roots in Nigeria, aspire to help shape a technology ecosystem that is resilient, accessible and intelligent. Support the progress of communities and businesses through engineering, learning and responsible innovation.</p><Link className="mv-link" href="/technology">Explore the technology horizon ↗</Link></article>
  </div>
 </section>
 <Horizon/>
 <section className="mv-section mv-commitments" aria-labelledby="mv-commitments-title">
  <div className="mv-heading"><div><p className="mv-label">Putting purpose into practice</p><h2 id="mv-commitments-title">Let the work reflect the ambition.</h2></div><p>Our proposed mission is a guide for the everyday choices that shape an enduring technology company.</p></div>
  <div className="mv-commitment-grid">{commitments.map(c=><article key={c.href}><h3>{c.title}</h3><p>{c.description}</p><Link href={c.href} className="mv-link">{c.link} ↗</Link></article>)}</div>
 </section>
 <section className="mv-section mv-cta" aria-labelledby="mv-cta-title"><div><p className="mv-label">The future is a shared effort</p><h2 id="mv-cta-title">Let's build what comes next.</h2><p>Bring us a challenge, an idea or a possible collaboration.</p></div><Link href="/contact/contact-us" className="bf-s-primary">Start a conversation <span aria-hidden="true">↗</span></Link></section>
 <nav className="mv-section mv-bottom" aria-label="Company page navigation"><Link href="/company/our-story" className="mv-link">← Our story</Link><Link href="/company/values" className="mv-link">Next · Our values →</Link></nav>
 </div>;}
