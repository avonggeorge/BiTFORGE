import Image from "next/image";
import Link from "next/link";
import Inquiry from "@/features/contact/Inquiry";
import RetailLab from "@/experiences/industries/retail/RetailLab";
import "@/experiences/services/services.css";
import "@/experiences/industries/retail/retail.css";
export const metadata={title:"Retail",description:"Explore a possible 2036 vision for spatial commerce, transparent product provenance and intelligent fulfilment."};
const futures=[
 {title:"Spatial product discovery",description:"Immersive catalogues could let shoppers visualize products in context, with accessible conventional browsing and transparent product information."},
 {title:"Personal shopping intelligence",description:"Customer-directed assistants could compare options, explain recommendations and respect preferences without hidden profiling or manipulative targeting."},
 {title:"Verified product journeys",description:"Portable product records could help trace origin, repairability and authenticity, with independently verified evidence rather than unsupported claims."},
 {title:"Adaptive fulfilment",description:"Inventory twins and automated dispatch could coordinate availability across stores and distribution hubs, with explicit customer preferences and reliable stock reconciliation."},
];
export default function RetailPage(){return <div className="bf-services bf-retail">
 <section className="bf-s-hero retail-hero" aria-labelledby="retail-title"><div className="bf-s-hero-inner"><div className="bf-s-copy">
 <div className="bf-s-crumbs" role="navigation" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><Link href="/industries">Industries</Link><span aria-hidden="true">/</span><span aria-current="page">Retail</span></div>
 <h1 id="retail-title">Commerce <em>reimagined.</em></h1><p className="retail-tagline">Beyond the storefront.</p><p>Imagine a retail world where discovery is immersive, product journeys are transparent, and fulfilment adapts to what people actually need.</p>
 <div className="bf-s-actions"><a className="bf-s-primary" href="#retail-lab">Enter commerce lab <span aria-hidden="true">↓</span></a><a className="bf-s-secondary" href="#retail-future">Explore 2036 <span aria-hidden="true">↓</span></a></div>
 </div><div className="bf-s-art retail-art" aria-hidden="true"><Image src="/industries/retail.webp" width={1536} height={1024} alt="" priority unoptimized/></div></div></section>
 <section className="bf-s-block" id="retail-future" aria-labelledby="retail-future-title"><p className="bf-s-label">Retail technology · 2036</p><h2 id="retail-future-title">Every product has a journey.</h2><p className="retail-intro">Four possible directions for future retail experiences designed around informed choice and resilient commerce.</p><div className="retail-future-grid">{futures.map((f,i)=><article key={f.title}><i aria-hidden="true" data-tone={i}/><h3>{f.title}</h3><p>{f.description}</p></article>)}</div></section>
 <RetailLab/>
 <section className="bf-s-block" aria-labelledby="retail-foundations"><p className="bf-s-label">Engineering foundations</p><h2 id="retail-foundations">Make trust part of the transaction.</h2><ol className="bf-s-process"><li><h3>Make inventory observable</h3><p>Coordinate product identifiers, stock changes and dispatch availability across sales channels.</p></li><li><h3>Respect customer intent</h3><p>Explain recommendations and delivery options while avoiding unnecessary data collection.</p></li><li><h3>Reconcile every movement</h3><p>Validate reservations, prevent overselling and maintain an auditable path from order to delivery.</p></li></ol><div className="retail-related"><Link href="/technology/generative-ai">Generative AI ↗</Link><Link href="/technology/digital-twins">Digital Twins ↗</Link><Link href="/services/automation">Automation ↗</Link></div></section>
 <section id="project" className="bf-s-block bf-s-split bf-s-project" aria-labelledby="retail-contact"><div><p className="bf-s-label">Work with BiTFORGE</p><h2 id="retail-contact">Engineer the next retail experience.</h2><p>Discuss a commerce platform, inventory integration or fulfilment workflow without sharing private customer or payment data.</p><a className="bf-s-secondary" href="mailto:info@bitforge.com">info@bitforge.com <span aria-hidden="true">↗</span></a></div><Inquiry category="Retail"/></section>
 <div className="bf-s-block retail-foot"><Link href="/industries/telecommunications" className="bf-s-secondary">← Telecommunications</Link><Link href="/industries/energy" className="bf-s-secondary">Next · Energy →</Link></div>
 </div>}
