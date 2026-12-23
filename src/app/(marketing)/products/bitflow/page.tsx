import Link from "next/link";
import Inquiry from "@/features/contact/Inquiry";
import { FlowArt, FlowPreview } from "@/experiences/products/bitflow/FlowPreview";
import "@/experiences/services/services.css";
import "@/experiences/products/bitflow/bitflow.css";

export const metadata = {
  title: "BitFlow",
  description: "Try two BitFlow workflows. Request approval, switch an Abuja branch to backup LTE or restore a QA shutdown schedule, then check the result.",
};

export default function BitFlowPage() {
  return <div className="bf-services bf-flow">
    <section className="bf-s-hero" aria-labelledby="bfl-title">
      <div className="bf-s-hero-inner">
        <div className="bf-s-copy">
          <div role="navigation" className="bf-s-crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link><span aria-hidden="true">/</span>
            <Link href="/products">Products</Link><span aria-hidden="true">/</span>
            <span aria-current="page">BitFlow</span>
          </div>
          <h1 id="bfl-title">Bit<em>Flow</em></h1>
          <p className="bfl-tagline">From request to verified change.</p>
          <p>BitFlow is a workflow automation concept. Route a request to the right person, see who acts next and follow the change through its final check.</p>
          <div className="bf-s-actions">
            <a className="bf-s-primary" href="#workflow">Try a workflow <span aria-hidden="true">↓</span></a>
            <a className="bf-s-secondary" href="#history">View activity <span aria-hidden="true">↓</span></a>
          </div>
        </div>
        <FlowArt/>
      </div>
    </section>
    <FlowPreview/>
    <section id="project" className="bf-s-block bf-s-split bf-s-project" aria-labelledby="bfl-contact">
      <div>
        <p className="bf-s-label">Discuss BitFlow</p>
        <h2 id="bfl-contact">Where do approvals slow you down?</h2>
        <p>Describe a task your team repeats, who signs off and how you check the result. Please leave out passwords, customer data and internal logs.</p>
        <a className="bf-s-secondary" href="mailto:info@bitforge.com">info@bitforge.com <span aria-hidden="true">↗</span></a>
      </div>
      <Inquiry category="BitFlow"/>
    </section>
    <div className="bf-s-block bfl-more">
      <Link href="/products#explorer" className="bf-s-secondary"><span aria-hidden="true">←</span> All products</Link>
      <Link href="/products/enterprise-dashboard" className="bf-s-secondary">Next · Enterprise Dashboard <span aria-hidden="true">→</span></Link>
    </div>
  </div>;
}
