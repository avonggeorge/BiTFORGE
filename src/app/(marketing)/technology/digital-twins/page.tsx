import { Horizon } from "@/experiences/technology/horizon/Horizon";
import Link from "next/link";
import Inquiry from "@/features/contact/Inquiry";
import { TwinArt, TwinLab } from "@/experiences/technology/twins/TwinLab";
import "@/experiences/services/services.css";
import "@/experiences/technology/twins/twins.css";

export const metadata={
 title:"Digital Twins",
 description: "Explore future digital twins for cities, factories and resilient infrastructure."
};

export default function DigitalTwins(){
 return <div className="bf-services bf-twin-tech">
   <section className="bf-s-hero" aria-labelledby="twin-title">
     <div className="bf-s-hero-inner">
       <div className="bf-s-copy">
         <div className="bf-s-crumbs" role="navigation" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><Link href="/technology">Technology</Link><span aria-hidden="true">/</span><span aria-current="page">Digital Twins</span></div>
         <h1 id="twin-title">Digital <em>Twins</em></h1>
         <p>Imagine living virtual replicas of cities, factories and climate-sensitive assets, constantly refined by observations to explore what could happen next.</p>
         <div className="bf-s-actions"><a className="bf-s-primary" href="#horizon">Explore 2036 <span aria-hidden="true">↓</span></a><a className="bf-s-secondary" href="#foundations">Technical foundations <span aria-hidden="true">↓</span></a></div>
       </div>
       <TwinArt/>
     </div>
   </section>
   <Horizon topic="digital-twins"/>
    <details className="foundations" id="foundations"><summary>Explore the foundational experiment</summary>
    <div><a className="foundation-link" href="#twin">Interactive experiment</a> · <a className="foundation-link" href="#method">How the model works</a></div>
    <TwinLab/>
   <section className="bf-s-block" id="method" aria-labelledby="twin-method">
     <p className="bf-s-label">Infrastructure modeling</p><h2 id="twin-method">Connect the model to the evidence.</h2>
     <ol className="bf-s-process">
       <li><h3>Represent the system</h3><p>Record equipment, network relationships and the assumptions that determine how the virtual system behaves.</p></li>
       <li><h3>Compare observations</h3><p>Use time-aligned telemetry to compare predicted state with observed reachability. A matching result can support several possible explanations.</p></li>
       <li><h3>Refine the investigation</h3><p>Collect appropriate power, link and device telemetry to distinguish competing hypotheses. Update the model when the evidence reveals missing relationships.</p></li>
     </ol>
     <div className="twin-links"><Link className="bf-s-secondary" href="/solutions/smart-cities">Explore Smart Cities <span aria-hidden="true">↗</span></Link><Link className="bf-s-secondary" href="/services/managed-services">Explore Managed Services <span aria-hidden="true">↗</span></Link></div>
   </section>
   </details>
    <section className="bf-s-block bf-s-split bf-s-project" aria-labelledby="twin-contact">
     <div><p className="bf-s-label">Talk to BiTFORGE</p><h2 id="twin-contact">Understand the systems you depend on.</h2><p>Tell us about your infrastructure, monitoring needs and operational goals. Avoid sharing credentials or confidential network details.</p><a className="bf-s-secondary" href="mailto:info@bitforge.com">info@bitforge.com <span aria-hidden="true">↗</span></a></div>
     <Inquiry category="Digital Twins"/>
   </section>
   <div className="bf-s-block twin-row twin-foot"><Link className="bf-s-secondary" href="/technology/edge-computing"><span aria-hidden="true">←</span> Edge Computing</Link><Link className="bf-s-secondary" href="/technology/quantum-research">Next · Quantum Research <span aria-hidden="true">→</span></Link></div>
 </div>;
}
