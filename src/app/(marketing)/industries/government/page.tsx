import Image from "next/image";
import Link from "next/link";
import Inquiry from "@/features/contact/Inquiry";
import CivicLab from "@/experiences/industries/government/CivicLab";
import "@/experiences/services/services.css";
import "@/experiences/industries/government/government.css";
export const metadata={title:"Government",description:"Explore a possible 2036 vision for accountable digital public services, privacy-preserving credentials and accessible citizen workflows."};
const futures=[
 {title:"Citizen-controlled identity",description:"Selective disclosure could let people prove the relevant attribute without sharing an entire identity record. Assisted alternatives, recovery and accessible verification would remain vital."},
 {title:"Explainable public services",description:"Digital workflows could publish clear requirements, show the reason for each decision and preserve the ability to challenge or correct an outcome."},
 {title:"Intelligent civic infrastructure",description:"City-scale models could help public teams explore transport, energy and facility demand before committing resources, with transparent assumptions and independent oversight."},
 {title:"Resilient public platforms",description:"Modular services, recoverable records and interoperable interfaces could help institutions deliver consistent services across digital and assisted channels."},
];
export default function GovernmentPage(){
 return <div className="bf-services bf-civic">
   <section className="bf-s-hero civic-hero" aria-labelledby="civic-title"><div className="bf-s-hero-inner"><div className="bf-s-copy">
     <div className="bf-s-crumbs" role="navigation" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><Link href="/industries">Industries</Link><span aria-hidden="true">/</span><span aria-current="page">Government</span></div>
     <h1 id="civic-title">The future of <em>Government.</em></h1><p className="civic-tagline">Public services without friction.</p><p>Imagine institutions where digital services are accessible, decisions are explainable, and technology brings citizens closer to the public systems that serve them.</p>
     <div className="bf-s-actions"><a className="bf-s-primary" href="#civic-lab">Enter citizen services lab <span aria-hidden="true">↓</span></a><a className="bf-s-secondary" href="#civic-future">Explore 2036 <span aria-hidden="true">↓</span></a></div>
   </div><div className="bf-s-art civic-art" aria-hidden="true"><Image src="/industries/government.webp" width={1536} height={1024} alt="" priority unoptimized/></div></div></section>
   <section className="bf-s-block" id="civic-future" aria-labelledby="civic-future-title"><p className="bf-s-label">Public technology · 2036</p><h2 id="civic-future-title">A civic ecosystem built around people.</h2><p className="civic-intro">Four possible directions for public-sector engineering. These are conceptual visions, not actual policies, government endorsements or BiTFORGE deployments.</p><div className="civic-future-grid">{futures.map((f,i)=><article key={f.title}><i aria-hidden="true" data-tone={i}/><h3>{f.title}</h3><p>{f.description}</p></article>)}</div></section>
   <CivicLab/>
   <section className="bf-s-block" aria-labelledby="civic-foundations"><p className="bf-s-label">Engineering foundations</p><h2 id="civic-foundations">Public trust is a design requirement.</h2><ol className="bf-s-process"><li><h3>Design for inclusion</h3><p>Offer accessible interfaces, plain language, assisted paths and alternative access for people who cannot use online services.</p></li><li><h3>Protect the evidence</h3><p>Minimize data collection, verify authorization, preserve decision provenance and define secure retention and recovery processes.</p></li><li><h3>Keep decisions accountable</h3><p>Make rules understandable, support correction and human review, and test service continuity before deployment.</p></li></ol><div className="civic-related"><Link href="/technology/cybersecurity">Cybersecurity ↗</Link><Link href="/technology/digital-twins">Digital Twins ↗</Link><Link href="/technology/generative-ai">Generative AI ↗</Link></div></section>
   <section id="project" className="bf-s-block bf-s-split bf-s-project" aria-labelledby="civic-contact"><div><p className="bf-s-label">Work with BiTFORGE</p><h2 id="civic-contact">Engineer accessible public services.</h2><p>Discuss a public-facing workflow, interoperability challenge or service improvement without sharing citizen identifiers, restricted records or credentials.</p><a className="bf-s-secondary" href="mailto:info@bitforge.com">info@bitforge.com <span aria-hidden="true">↗</span></a></div><Inquiry category="Government"/></section>
   <div className="bf-s-block civic-foot"><Link href="/industries/healthcare" className="bf-s-secondary">← Healthcare</Link><Link href="/industries/education" className="bf-s-secondary">Next · Education →</Link></div>
 </div>;
}
