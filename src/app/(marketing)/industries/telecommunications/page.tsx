import Image from "next/image";
import Link from "next/link";
import Inquiry from "@/features/contact/Inquiry";
import NetworkLab from "@/experiences/industries/telecommunications/NetworkLab";
import "@/experiences/services/services.css";
import "@/experiences/industries/telecommunications/telecommunications.css";
export const metadata={title:"Telecommunications",description:"Explore a possible 2036 vision for integrated terrestrial and non-terrestrial networks, intelligent orchestration and optical infrastructure."};
const futures=[
 {title:"Terrestrial + orbital networks",description:"Integrated access across land, air and orbit could support continuity across remote, urban and mobile environments, with policy-aware handover."},
 {title:"6G & intelligent spectrum",description:"Future wireless systems could coordinate spectrum, sensing and compute more closely, adapting resources to service intent and local constraints."},
 {title:"Autonomous network operations",description:"Predictive telemetry and constrained orchestration could identify degradation, model recovery and propose validated changes with operator oversight."},
 {title:"Photonic backbones",description:"Optical transport and inter-satellite links could carry growing traffic across long distances, backed by resilient paths and interoperable control systems."},
];
export default function TelecommunicationsPage(){return <div className="bf-services bf-tel">
 <section className="bf-s-hero tel-hero" aria-labelledby="tel-title"><div className="bf-s-hero-inner"><div className="bf-s-copy">
 <div className="bf-s-crumbs" role="navigation" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><Link href="/industries">Industries</Link><span aria-hidden="true">/</span><span aria-current="page">Telecommunications</span></div>
 <h1 id="tel-title">Beyond <em>connectivity.</em></h1><p className="tel-tagline">Intelligence across the spectrum.</p><p>Imagine a future where networks extend from the optical backbone to orbit, dynamically adapting to demand and keeping critical services within their constraints.</p>
 <div className="bf-s-actions"><a className="bf-s-primary" href="#network-lab">Enter network operations lab <span aria-hidden="true">↓</span></a><a className="bf-s-secondary" href="#tel-future">Explore 2036 <span aria-hidden="true">↓</span></a></div>
 </div><div className="bf-s-art tel-art" aria-hidden="true"><Image src="/industries/telecommunications.webp" width={1536} height={1024} alt="" priority unoptimized/></div></div></section>
 <section className="bf-s-block" id="tel-future" aria-labelledby="tel-future-title"><p className="bf-s-label">Telecommunications · 2036</p><h2 id="tel-future-title">One fabric. Multiple horizons.</h2><p className="tel-intro">Four possible directions for the next decade of communications engineering, not promises of deployed technology or guaranteed performance.</p><div className="tel-future-grid">{futures.map((f,i)=><article key={f.title}><i aria-hidden="true" data-tone={i}/><h3>{f.title}</h3><p>{f.description}</p></article>)}</div></section>
 <NetworkLab/>
 <section className="bf-s-block" aria-labelledby="tel-foundations"><p className="bf-s-label">Engineering foundations</p><h2 id="tel-foundations">Design for continuity, not just coverage.</h2><ol className="bf-s-process"><li><h3>Observe end to end</h3><p>Collect capacity, delay, availability and service telemetry across access, transport and compute.</p></li><li><h3>Validate before change</h3><p>Model alternate routes, enforce service constraints and preserve operator authority.</p></li><li><h3>Recover with confidence</h3><p>Verify admitted demand, maintain rollback paths and investigate unserved traffic.</p></li></ol><div className="tel-related"><Link href="/technology/edge-computing">Edge Computing ↗</Link><Link href="/technology/machine-learning">Machine Learning ↗</Link><Link href="/technology/digital-twins">Digital Twins ↗</Link></div></section>
 <section id="project" className="bf-s-block bf-s-split bf-s-project" aria-labelledby="tel-contact"><div><p className="bf-s-label">Work with BiTFORGE</p><h2 id="tel-contact">Engineer the next network.</h2><p>Discuss a transport modernization, network operations or resilient service architecture challenge without sharing credentials or confidential network topology.</p><a className="bf-s-secondary" href="mailto:info@bitforge.com">info@bitforge.com <span aria-hidden="true">↗</span></a></div><Inquiry category="Telecommunications"/></section>
 <div className="bf-s-block tel-foot"><Link href="/industries/education" className="bf-s-secondary">← Education</Link><Link href="/industries/retail" className="bf-s-secondary">Next · Retail →</Link></div>
 </div>}
