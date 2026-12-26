import Image from "next/image";
import Link from "next/link";
import Inquiry from "@/features/contact/Inquiry";
import EnergyLab from "@/experiences/industries/energy/EnergyLab";
import "@/experiences/services/services.css";
import "@/experiences/industries/energy/energy.css";
export const metadata={title:"Energy",description:"Explore a possible 2036 vision for intelligent microgrids, distributed renewable generation, resilient storage and coordinated energy systems."};
const futures=[
 {title:"Intelligent microgrids",description:"Local energy systems could coordinate generation, flexible demand and storage to support service continuity through disruptions, subject to certified protection and operator control."},
 {title:"Adaptive battery ecosystems",description:"Battery telemetry and predictive models could help operators evaluate available capacity, reserve needs and degradation before scheduling dispatch."},
 {title:"Virtual power plants",description:"Distributed resources could participate in coordinated energy services with explicit owner consent, interoperable controls and validated network limits."},
 {title:"Energy digital twins",description:"Forecasts and virtual replicas could reveal renewable variability, equipment condition and potential shortfalls before approved interventions are deployed."},
];
export default function EnergyPage(){return <div className="bf-services bf-energy">
 <section className="bf-s-hero energy-hero" aria-labelledby="energy-title"><div className="bf-s-hero-inner"><div className="bf-s-copy">
 <div className="bf-s-crumbs" role="navigation" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><Link href="/industries">Industries</Link><span aria-hidden="true">/</span><span aria-current="page">Energy</span></div>
 <h1 id="energy-title">Power that <em>adapts.</em></h1><p className="energy-tagline">Intelligence in every watt.</p><p>Imagine energy ecosystems where renewable generation, intelligent storage and distributed infrastructure work together to meet changing demand and preserve essential services.</p>
 <div className="bf-s-actions"><a className="bf-s-primary" href="#energy-lab">Enter microgrid lab <span aria-hidden="true">↓</span></a><a className="bf-s-secondary" href="#energy-future">Explore 2036 <span aria-hidden="true">↓</span></a></div>
 </div><div className="bf-s-art energy-art" aria-hidden="true"><Image src="/industries/energy.webp" width={1536} height={1024} alt="" priority unoptimized/></div></div></section>
 <section className="bf-s-block" id="energy-future" aria-labelledby="energy-future-title"><p className="bf-s-label">Energy technology · 2036</p><h2 id="energy-future-title">From generation to intelligence.</h2><p className="energy-intro">Four possible directions for the next decade of energy engineering, not predictions of specific performance or claims of deployed systems.</p><div className="energy-future-grid">{futures.map((f,i)=><article key={f.title}><i aria-hidden="true" data-tone={i}/><h3>{f.title}</h3><p>{f.description}</p></article>)}</div></section>
 <EnergyLab/>
 <section className="bf-s-block" aria-labelledby="energy-foundations"><p className="bf-s-label">Engineering foundations</p><h2 id="energy-foundations">Resilience starts with a measurable system.</h2><ol className="bf-s-process"><li><h3>Observe the energy balance</h3><p>Use validated generation, consumption and storage telemetry, with clear units and data quality.</p></li><li><h3>Respect physical boundaries</h3><p>Model capacity, reserve and losses while retaining qualified engineering oversight and independent protection.</p></li><li><h3>Plan before dispatch</h3><p>Compare scenarios, identify unmet demand and validate operational changes before applying them.</p></li></ol><div className="energy-related"><Link href="/technology/digital-twins">Digital Twins ↗</Link><Link href="/technology/edge-computing">Edge Computing ↗</Link><Link href="/services/automation">Automation ↗</Link></div></section>
 <section id="project" className="bf-s-block bf-s-split bf-s-project" aria-labelledby="energy-contact"><div><p className="bf-s-label">Work with BiTFORGE</p><h2 id="energy-contact">Engineer smarter energy operations.</h2><p>Discuss digital monitoring, energy data integration or a microgrid planning interface without sharing confidential operating credentials or protected infrastructure records.</p><a className="bf-s-secondary" href="mailto:info@bitforge.com">info@bitforge.com <span aria-hidden="true">↗</span></a></div><Inquiry category="Energy"/></section>
 <div className="bf-s-block energy-foot"><Link href="/industries/retail" className="bf-s-secondary">← Retail</Link><Link href="/industries/manufacturing" className="bf-s-secondary">Next · Manufacturing →</Link></div>
 </div>}
