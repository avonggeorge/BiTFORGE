import Image from "next/image";
import Link from "next/link";
import Inquiry from "@/features/contact/Inquiry";
import FactoryLab from "@/experiences/industries/manufacturing/FactoryLab";
import "@/experiences/services/services.css";
import "@/experiences/industries/manufacturing/manufacturing.css";
export const metadata={title:"Manufacturing",description:"Explore a possible 2036 vision for collaborative robotics, adaptive factories, industrial digital twins and traceable production."};
const futures=[
 {title:"Human-centered robotics",description:"Collaborative systems could help people perform repetitive and precision tasks while retaining trained operator authority and validated physical safeguards."},
 {title:"Adaptive production cells",description:"Reconfigurable manufacturing lines could accommodate smaller batches and evolving designs through validated recipes and observable workflow state."},
 {title:"Industrial digital twins",description:"Virtual replicas could help teams compare capacity, quality and maintenance scenarios before approving changes to physical equipment."},
 {title:"Additive and circular production",description:"Digitally managed materials and additive processes could support repair, customization and resource-aware production, backed by traceable quality evidence."},
];
export default function ManufacturingPage(){return <div className="bf-services bf-manufacturing">
 <section className="bf-s-hero factory-hero" aria-labelledby="factory-title"><div className="bf-s-hero-inner"><div className="bf-s-copy">
 <div className="bf-s-crumbs" role="navigation" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><Link href="/industries">Industries</Link><span aria-hidden="true">/</span><span aria-current="page">Manufacturing</span></div>
 <h1 id="factory-title">Make the <em>future.</em></h1><p className="factory-tagline">Precision meets intelligence.</p><p>Imagine adaptive factories where people, robotics and digital models work together to produce with greater visibility, consistency and flexibility.</p>
 <div className="bf-s-actions"><a className="bf-s-primary" href="#factory-lab">Enter factory digital twin <span aria-hidden="true">↓</span></a><a className="bf-s-secondary" href="#factory-future">Explore 2036 <span aria-hidden="true">↓</span></a></div>
 </div><div className="bf-s-art factory-art" aria-hidden="true"><Image src="/industries/manufacturing.webp" width={1536} height={1024} alt="" priority unoptimized/></div></div></section>
 <section className="bf-s-block" id="factory-future" aria-labelledby="factory-future-title"><p className="bf-s-label">Manufacturing technology · 2036</p><h2 id="factory-future-title">The intelligent production ecosystem.</h2><p className="factory-intro">Four possible directions for advanced manufacturing, centered on adaptable engineering, human oversight and verified quality.</p><div className="factory-future-grid">{futures.map((f,i)=><article key={f.title}><i aria-hidden="true" data-tone={i}/><h3>{f.title}</h3><p>{f.description}</p></article>)}</div></section>
 <FactoryLab/>
 <section className="bf-s-block" aria-labelledby="factory-foundations"><p className="bf-s-label">Engineering foundations</p><h2 id="factory-foundations">Production quality is a system property.</h2><ol className="bf-s-process"><li><h3>Expose the process state</h3><p>Integrate verified production events, inventory, maintenance and quality records across work cells.</p></li><li><h3>Validate before changing</h3><p>Use representative models, approved recipes and independent safeguarding to evaluate interventions.</p></li><li><h3>Trace every unit</h3><p>Reconcile material, work in progress, inspected output and rejects with operator review and audit evidence.</p></li></ol><div className="factory-related"><Link href="/technology/digital-twins">Digital Twins ↗</Link><Link href="/services/automation">Automation ↗</Link><Link href="/solutions/industry-4-0">Industry 4.0 ↗</Link></div></section>
 <section id="project" className="bf-s-block bf-s-split bf-s-project" aria-labelledby="factory-contact"><div><p className="bf-s-label">Work with BiTFORGE</p><h2 id="factory-contact">Engineer the factory of tomorrow.</h2><p>Discuss manufacturing data integration, digital twins or workflow visibility without sharing restricted equipment credentials or confidential production records.</p><a className="bf-s-secondary" href="mailto:info@bitforge.com">info@bitforge.com <span aria-hidden="true">↗</span></a></div><Inquiry category="Manufacturing"/></section>
 <div className="bf-s-block factory-foot"><Link href="/industries/energy" className="bf-s-secondary">← Energy</Link><Link href="/industries" className="bf-s-secondary">Explore all industries →</Link></div>
 </div>}
