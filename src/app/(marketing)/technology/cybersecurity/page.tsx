import { Horizon } from "@/experiences/technology/horizon/Horizon";
import Link from "next/link";
import Inquiry from "@/features/contact/Inquiry";
import { CyberArt, PolicyLab } from "@/experiences/technology/cyber/PolicyLab";
import "@/experiences/services/services.css";
import "@/experiences/technology/cyber/cyber.css";

export const metadata = {
  title:"Cybersecurity",
  description: "Explore future autonomous cyber defense, post-quantum readiness and machine identity."
};

export default function CybersecurityTechnology() {
  return <div className="bf-services bf-cyber-tech">
    <section className="bf-s-hero" aria-labelledby="cyber-title">
      <div className="bf-s-hero-inner">
        <div className="bf-s-copy">
          <div className="bf-s-crumbs" role="navigation" aria-label="Breadcrumb">
            <Link href="/">Home</Link><span aria-hidden="true">/</span>
            <Link href="/technology">Technology</Link><span aria-hidden="true">/</span>
            <span aria-current="page">Cybersecurity</span>
          </div>
          <h1 id="cyber-title">Cyber<em>security.</em></h1>
          <p>Imagine proactive defense across autonomous systems, cryptographic agility for a post-quantum world and continuously verified machine identities.</p>
          <div className="bf-s-actions">
            <a className="bf-s-primary" href="#horizon">Explore 2036 <span aria-hidden="true">↓</span></a>
            <a className="bf-s-secondary" href="#foundations">Technical foundations <span aria-hidden="true">↓</span></a>
          </div>
        </div>
        <CyberArt/>
      </div>
    </section>
    <Horizon topic="cybersecurity"/>
    <details className="foundations" id="foundations"><summary>Explore the foundational experiment</summary>
    <div><a className="foundation-link" href="#policy">Interactive experiment</a> · <a className="foundation-link" href="#method">How the model works</a></div>
    <PolicyLab/>
    <section className="bf-s-block" id="method" aria-labelledby="cyber-method">
      <p className="bf-s-label">Defense in depth</p>
      <h2 id="cyber-method">Trust is earned at every boundary.</h2>
      <ol className="bf-s-process">
        <li><h3>Separate traffic</h3><p>Keep guest connectivity distinct from staff and management networks. Validate that segmentation preserves required services.</p></li>
        <li><h3>Limit permissions</h3><p>Grant access to resources according to job responsibilities. Keep administration separate from unrelated sensitive data.</p></li>
        <li><h3>Verify and review</h3><p>Check session identity and review access decisions. Retest approved and denied paths after each policy change.</p></li>
      </ol>
      <div className="cyber-links"><Link href="/services/cybersecurity" className="bf-s-secondary">Explore Cybersecurity Services <span aria-hidden="true">↗</span></Link>
      <Link href="/products/bitvault" className="bf-s-secondary">Explore BitVault <span aria-hidden="true">↗</span></Link></div>
    </section>
    </details>
    <section className="bf-s-block bf-s-split bf-s-project" aria-labelledby="cyber-contact">
      <div><p className="bf-s-label">Talk to BiTFORGE</p><h2 id="cyber-contact">Secure your next connection.</h2>
      <p>Tell us about your access requirements and infrastructure goals. Leave out credentials, real addresses and confidential data.</p>
      <a className="bf-s-secondary" href="mailto:info@bitforge.com">info@bitforge.com <span aria-hidden="true">↗</span></a></div>
      <Inquiry category="Cybersecurity technology"/>
    </section>
    <div className="bf-s-block cyber-row cyber-foot">
      <Link href="/technology/cloud-computing" className="bf-s-secondary"><span aria-hidden="true">←</span> Cloud Computing</Link>
      <Link href="/technology/edge-computing" className="bf-s-secondary">Next · Edge Computing <span aria-hidden="true">→</span></Link>
    </div>
  </div>;
}
