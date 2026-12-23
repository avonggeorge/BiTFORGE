import { Horizon } from "@/experiences/technology/horizon/Horizon";
import Link from "next/link";
import Inquiry from "@/features/contact/Inquiry";
import { EdgeArt, EdgeLab } from "@/experiences/technology/edge/EdgeLab";
import "@/experiences/services/services.css";
import "@/experiences/technology/edge/edge.css";

export const metadata={
  title:"Edge Computing",
  description: "Explore future distributed edge intelligence, industrial sensing and local inference."
};

export default function EdgeComputing(){
  return <div className="bf-services bf-edge-tech">
    <section className="bf-s-hero" aria-labelledby="edge-title">
      <div className="bf-s-hero-inner">
        <div className="bf-s-copy">
          <div className="bf-s-crumbs" role="navigation" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><Link href="/technology">Technology</Link><span aria-hidden="true">/</span><span aria-current="page">Edge Computing</span></div>
          <h1 id="edge-title">Edge <em>Computing</em></h1>
          <p>Intelligence embedded in the physical world. Imagine local AI accelerators in machines, vehicles and remote environments collaborating with distributed cloud systems.</p>
          <div className="bf-s-actions"><a className="bf-s-primary" href="#horizon">Explore 2036 <span aria-hidden="true">↓</span></a><a className="bf-s-secondary" href="#foundations">Technical foundations <span aria-hidden="true">↓</span></a></div>
        </div>
        <EdgeArt/>
      </div>
    </section>
    <Horizon topic="edge-computing"/>
    <details className="foundations" id="foundations"><summary>Explore the foundational experiment</summary>
    <div><a className="foundation-link" href="#latency">Interactive experiment</a> · <a className="foundation-link" href="#method">How the model works</a></div>
    <EdgeLab/>
    <section className="bf-s-block" id="method" aria-labelledby="edge-method">
      <p className="bf-s-label">Distributed architecture</p><h2 id="edge-method">Keep the right work close.</h2>
      <ol className="bf-s-process">
        <li><h3>Process locally</h3><p>Determine which responses must be fast or available without internet access. Give those workloads the local resources they require.</p></li>
        <li><h3>Connect selectively</h3><p>Use central services when appropriate for additional capacity, shared data and long-running analysis. Consider WAN availability before depending on them.</p></li>
        <li><h3>Test the boundaries</h3><p>Measure processing capacity, latency and recovery under load. Plan how state and updates will synchronize when connectivity returns.</p></li>
      </ol>
      <div className="edge-links"><Link className="bf-s-secondary" href="/services/cloud-infrastructure">Explore Cloud Infrastructure <span aria-hidden="true">↗</span></Link><Link className="bf-s-secondary" href="/solutions/industry-4-0">Explore Industry 4.0 <span aria-hidden="true">↗</span></Link></div>
    </section>
    </details>
    <section className="bf-s-block bf-s-split bf-s-project" aria-labelledby="edge-contact">
      <div><p className="bf-s-label">Talk to BiTFORGE</p><h2 id="edge-contact">Build for the places you operate.</h2><p>Tell us about your devices, connectivity, response requirements and local processing needs.</p><a className="bf-s-secondary" href="mailto:info@bitforge.com">info@bitforge.com <span aria-hidden="true">↗</span></a></div>
      <Inquiry category="Edge Computing"/>
    </section>
    <div className="bf-s-block edge-row edge-foot"><Link className="bf-s-secondary" href="/technology/cybersecurity"><span aria-hidden="true">←</span> Cybersecurity</Link><Link className="bf-s-secondary" href="/technology/digital-twins">Next · Digital Twins <span aria-hidden="true">→</span></Link></div>
  </div>;
}
