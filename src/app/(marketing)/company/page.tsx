import Image from "next/image";
import Link from "next/link";
import EngineeringFocus from "@/experiences/company/EngineeringFocus";
import {companyPages} from "@/experiences/company/company";
import "@/experiences/services/services.css";
import "@/experiences/company/company.css";
export const metadata={title:"Company",description:"Discover BiTFORGE’s purpose, engineering philosophy and vision at the intersection of network engineering, software engineering and IT operations."};
export default function CompanyPage(){return <div className="bf-services bf-company-overview">
 <section className="company-hero" aria-labelledby="company-title">
  <div className="company-hero-image" aria-hidden="true"><Image src="/company/overview.webp" alt="" width={1536} height={1024} priority unoptimized/></div>
  <div className="company-hero-inner"><div className="company-hero-copy">
   <div className="bf-s-crumbs" role="navigation" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">Company</span></div>
   <h1 id="company-title">Technology is forged <em>with purpose.</em></h1>
   <p>BiTFORGE brings network engineering, software engineering and IT operations together around a simple idea: technology should make the world more connected, capable and resilient.</p>
   <div className="company-actions"><Link href="/company/about" className="bf-s-primary">Discover BiTFORGE <span aria-hidden="true">↗</span></Link><a href="#engineering" className="company-text-link">Explore our philosophy <span aria-hidden="true">↓</span></a></div>
  </div><p className="company-image-caption">Conceptual engineering studio</p></div>
 </section>
 <section className="company-block company-purpose" aria-labelledby="company-purpose-title"><div><p className="company-kicker">Our purpose</p><h2 id="company-purpose-title">Build what matters.<br/><em>Make it last.</em></h2></div><div><p>From the smallest digital component to the infrastructure that supports entire organizations, we believe good engineering starts with understanding the problem — not choosing a technology.</p><p>Our approach is to combine thoughtful software, resilient infrastructure and responsible operations, so that systems can be useful today and evolve tomorrow.</p><Link href="/company/mission-vision" className="company-text-link">Explore our mission and vision <span aria-hidden="true">↗</span></Link></div></section>
 <EngineeringFocus/>
 <section className="company-block company-principles" aria-labelledby="company-principles-title"><div className="company-section-head"><div><p className="company-kicker">How we think</p><h2 id="company-principles-title">Precision with perspective.</h2></div><p>Principles that describe the kind of engineering culture BiTFORGE aims to build.</p></div><div className="company-principle-grid"><article><h3>Start with people.</h3><p>Understand what people need, where systems fail them and how technology can improve their experience.</p></article><article><h3>Engineer responsibly.</h3><p>Make decisions transparent, protect information and validate systems against real constraints.</p></article><article><h3>Improve continuously.</h3><p>Keep learning, measure outcomes and design solutions that can be maintained and improved.</p></article></div><Link href="/company/values" className="company-text-link">Explore our values <span aria-hidden="true">↗</span></Link></section>
 <section id="company-directory" className="company-block company-directory" aria-labelledby="company-directory-title"><div className="company-section-head"><div><p className="company-kicker">Explore the company</p><h2 id="company-directory-title">Get to know BiTFORGE.</h2></div></div><div className="company-directory-grid">{companyPages.map(p=><Link key={p.href} href={p.href} className="company-directory-link"><div><h3>{p.title}</h3><p>{p.description}</p></div><span aria-hidden="true">↗</span></Link>)}</div></section>
 <section className="company-block company-cta" aria-labelledby="company-cta-title"><div><p className="company-kicker">Let's build together</p><h2 id="company-cta-title">Good technology begins with a conversation.</h2><p>Tell us what you want to build, improve or explore.</p></div><div className="company-actions"><Link href="/contact/contact-us" className="bf-s-primary">Get in touch <span aria-hidden="true">↗</span></Link><Link href="/services" className="company-text-link">Explore services <span aria-hidden="true">↗</span></Link></div></section>
 <div className="company-block company-foot"><Link href="/industries" className="company-text-link">← Industries</Link><Link href="/company/about" className="company-text-link">Next · About BiTFORGE →</Link></div>
 </div>}
