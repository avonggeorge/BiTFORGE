import Image from "next/image";
import Link from "next/link";
import Inquiry from "@/features/contact/Inquiry";
import SectorAtlas from "@/experiences/industries/SectorAtlas";
import "@/experiences/services/services.css";
import "@/experiences/industries/industries.css";

export const metadata = {
  title: "Industries",
  description: "Explore how technology could transform eight industries by 2036, from programmable finance to intelligent manufacturing.",
};

export default function IndustriesPage() {
  return <div className="bf-services bf-industries">
    <section className="bf-s-hero industry-hero" aria-labelledby="industry-title">
      <div className="bf-s-hero-inner">
        <div className="bf-s-copy">
          <div role="navigation" className="bf-s-crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">Industries</span></div>
          <h1 id="industry-title">Industries<em>reimagined.</em></h1>
          <p className="industry-tagline">The world in 2036.</p>
          <p>From the way we learn and heal to how we produce, power and govern our world. Explore the next decade of industry through the lens of engineering.</p>
          <div className="bf-s-actions">
            <a className="bf-s-primary" href="#sectors">Explore industries <span aria-hidden="true">↓</span></a>
            <a className="bf-s-secondary" href="#project">Discuss a project <span aria-hidden="true">↗</span></a>
          </div>
        </div>
        <div className="bf-s-art industry-art" aria-hidden="true">
          <Image src="/industries/overview.webp" width={1536} height={1024} alt="" priority unoptimized/>
        </div>
      </div>
    </section>
    <SectorAtlas/>
    <section className="bf-s-block industry-principles" aria-labelledby="industry-principles-title">
      <div><p className="bf-s-label">Our engineering approach</p><h2 id="industry-principles-title">Ambition meets accountability.</h2></div>
      <div className="industry-principle-grid">
        <article><h3>Human needs first.</h3><p>Start with the people, industry constraints and outcomes that matter, rather than selecting technology for its own sake.</p></article>
        <article><h3>Validate before deployment.</h3><p>Use controlled prototypes, simulations and measurable acceptance criteria before changing critical systems.</p></article>
        <article><h3>Build for the long term.</h3><p>Design for secure operation, interoperable components, recoverability and responsible evolution.</p></article>
      </div>
    </section>
    <section id="project" className="bf-s-block bf-s-split bf-s-project" aria-labelledby="industry-contact">
      <div><p className="bf-s-label">Work with BiTFORGE</p><h2 id="industry-contact">What could your industry become?</h2><p>Tell us about the challenge you want to solve, the people it affects and the constraints we should consider. Please leave out sensitive records and credentials.</p><a className="bf-s-secondary" href="mailto:info@bitforge.com">info@bitforge.com <span aria-hidden="true">↗</span></a></div>
      <Inquiry category="Industries"/>
    </section>
    <div className="bf-s-block industry-foot"><Link href="/technology" className="bf-s-secondary"><span aria-hidden="true">←</span> Technology</Link><Link href="/industries/finance" className="bf-s-secondary">Next · Finance <span aria-hidden="true">→</span></Link></div>
  </div>;
}
