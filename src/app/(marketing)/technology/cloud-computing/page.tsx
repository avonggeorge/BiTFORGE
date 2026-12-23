import { Horizon } from "@/experiences/technology/horizon/Horizon";
import Link from "next/link";
import Inquiry from "@/features/contact/Inquiry";
import { CloudArt, RecoveryLab } from "@/experiences/technology/cloud/RecoveryLab";
import "@/experiences/services/services.css";
import "@/experiences/technology/cloud/cloud.css";

export const metadata = {
  title:"Cloud Computing",
  description: "Explore future programmable cloud infrastructure, sovereign execution and energy-aware computing."
};

export default function CloudComputing() {
  return <div className="bf-services bf-cloud-tech">
    <section className="bf-s-hero" aria-labelledby="cloud-title">
      <div className="bf-s-hero-inner">
        <div className="bf-s-copy">
          <div className="bf-s-crumbs" role="navigation" aria-label="Breadcrumb">
            <Link href="/">Home</Link><span aria-hidden="true">/</span>
            <Link href="/technology">Technology</Link><span aria-hidden="true">/</span>
            <span aria-current="page">Cloud Computing</span>
          </div>
          <h1 id="cloud-title">Cloud <em>Computing</em></h1>
          <p>Imagine a distributed fabric of compute spanning regions, specialized accelerators and energy-aware infrastructure, with resilience and governance built into its design.</p>
          <div className="bf-s-actions">
            <a className="bf-s-primary" href="#horizon">Explore 2036 <span aria-hidden="true">↓</span></a>
            <a className="bf-s-secondary" href="#foundations">Technical foundations <span aria-hidden="true">↓</span></a>
          </div>
        </div>
        <CloudArt/>
      </div>
    </section>
    <Horizon topic="cloud-computing"/>
    <details className="foundations" id="foundations"><summary>Explore the foundational experiment</summary>
    <div><a className="foundation-link" href="#recovery">Interactive experiment</a> · <a className="foundation-link" href="#method">How the model works</a></div>
    <RecoveryLab/>
    <section className="bf-s-block" id="method" aria-labelledby="cloud-method">
      <p className="bf-s-label">Cloud architecture</p>
      <h2 id="cloud-method">Design for the interruption</h2>
      <ol className="bf-s-process">
        <li><h3>Protect the state</h3><p>Backups and replication preserve different amounts of recent data. The recovery point objective (RPO) expresses acceptable data loss in time.</p></li>
        <li><h3>Restore the service</h3><p>The recovery time objective (RTO) describes the target time to restore service. Test the actual recovery process to see if it meets that target.</p></li>
        <li><h3>Check the capacity</h3><p>A recovery site may be online with fewer servers. Compare the restored capacity with peak demand and test the database as well as the application.</p></li>
      </ol>
      <Link href="/services/cloud-infrastructure" className="bf-s-secondary">Explore Cloud Infrastructure <span aria-hidden="true">↗</span></Link>
      <Link href="/products/bitcloud" className="bf-s-secondary cloud-product">Explore BitCloud <span aria-hidden="true">↗</span></Link>
    </section>
    </details>
    <section className="bf-s-block bf-s-split bf-s-project" aria-labelledby="cloud-contact">
      <div>
        <p className="bf-s-label">Talk to BiTFORGE</p>
        <h2 id="cloud-contact">How long can your service be down?</h2>
        <p>Describe the workload, acceptable interruption and data recovery needs. Leave out credentials and private records.</p>
        <a className="bf-s-secondary" href="mailto:info@bitforge.com">info@bitforge.com <span aria-hidden="true">↗</span></a>
      </div>
      <Inquiry category="Cloud Computing"/>
    </section>
    <div className="bf-s-block cloud-row cloud-foot">
      <Link href="/technology/generative-ai" className="bf-s-secondary"><span aria-hidden="true">←</span> Generative AI</Link>
      <Link href="/technology/cybersecurity" className="bf-s-secondary">Next · Cybersecurity <span aria-hidden="true">→</span></Link>
    </div>
  </div>;
}
