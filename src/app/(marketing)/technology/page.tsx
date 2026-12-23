import "@/experiences/technology/horizon/horizon.css";
import Link from "next/link";
import Inquiry from "@/features/contact/Inquiry";
import { getPage } from "@/lib/pages";
import { topics } from "@/experiences/technology/overview";
import { TechnologyArt, CampusLab, Directory } from "@/experiences/technology/Technology";
import "@/experiences/services/services.css";
import "@/experiences/technology/technology.css";

export const metadata = {
  title: "Technology",
  description: "Explore eight distinct technology disciplines and their possible 2036 applications.",
};

export default function TechnologyPage() {
  const links = Object.fromEntries(topics.map(({slug})=>{
    const {title,path}=getPage("/technology/"+slug);
    return [slug,{title,path}];
  }));
  return <div className="bf-services bf-tech">
    <section className="bf-s-hero" aria-labelledby="tech-title">
      <div className="bf-s-hero-inner">
        <div className="bf-s-copy">
          <div role="navigation" className="bf-s-crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link><span aria-hidden="true">/</span>
            <span aria-current="page">Technology</span>
          </div>
          <h1 id="tech-title"><em>Technology</em></h1>
          <p className="tech-tagline">Imagine technology in 2036.</p>
          <p>Explore how eight distinct disciplines could reshape intelligence, infrastructure, resilience and scientific discovery over the next decade.</p>
          <div className="bf-s-actions">
            <a className="bf-s-primary" href="#topics">Explore technologies <span aria-hidden="true">↓</span></a>
            <a className="bf-s-secondary" href="#foundations">Technical foundations <span aria-hidden="true">↓</span></a>
          </div>
        </div>
        <TechnologyArt/>
      </div>
    </section>
    <Directory links={links}/>
    <details className="foundations" id="foundations"><summary>Explore a foundational network experiment</summary><a className="foundation-link" href="#lab">Interactive model</a><CampusLab links={links}/></details>
    <section id="project" className="bf-s-block bf-s-split bf-s-project" aria-labelledby="tech-contact">
      <div>
        <p className="bf-s-label">Talk to BiTFORGE</p>
        <h2 id="tech-contact">What needs to keep working?</h2>
        <p>Tell us who uses your system, what can interrupt their work and which constraints matter most. Please leave out credentials and private network details.</p>
        <a className="bf-s-secondary" href="mailto:info@bitforge.com">info@bitforge.com <span aria-hidden="true">↗</span></a>
      </div>
      <Inquiry category="Technology"/>
    </section>
    <div className="bf-s-block tech-row tech-foot">
      <Link href="/products" className="bf-s-secondary"><span aria-hidden="true">←</span> Products</Link>
      <Link href={links["artificial-intelligence"].path} className="bf-s-secondary">Next · Artificial Intelligence <span aria-hidden="true">→</span></Link>
    </div>
  </div>;
}
