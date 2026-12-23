import Link from "next/link";
import Inquiry from "@/features/contact/Inquiry";
import { CloudArt, ScheduleLab, ServiceChecks } from "@/experiences/products/bitcloud/CloudPreview";
import "@/experiences/services/services.css";
import "@/experiences/products/bitcloud/bitcloud.css";

export const metadata = {
  title: "BitCloud",
  description: "Explore the BitCloud monitoring concept. Inspect CPU and memory use, preview a shutdown schedule and compare application checks from three branches.",
};

export default function BitCloudPage() {
  return <div className="bf-services bf-bcloud">
    <section className="bf-s-hero" aria-labelledby="bcloud-title">
      <div className="bf-s-hero-inner">
        <div className="bf-s-copy">
          <div className="bf-s-crumbs" role="navigation" aria-label="Breadcrumb">
            <Link href="/">Home</Link><span aria-hidden="true">/</span>
            <Link href="/products">Products</Link><span aria-hidden="true">/</span>
            <span aria-current="page">BitCloud</span>
          </div>
          <h1 id="bcloud-title">Bit<em>Cloud</em></h1>
          <p className="bc-tagline">See where your cloud spend goes.</p>
          <p>BitCloud is a product concept for comparing server activity, running costs and the service your teams experience at each site.</p>
          <div className="bf-s-actions">
            <a className="bf-s-primary" href="#usage">Explore usage <span aria-hidden="true">↓</span></a>
            <a className="bf-s-secondary" href="#health">Check service health <span aria-hidden="true">↓</span></a>
          </div>
        </div>
        <CloudArt/>
      </div>
    </section>
    <ScheduleLab/>
    <ServiceChecks/>
    <section id="project" className="bf-s-block bf-s-split bf-s-project" aria-labelledby="bc-contact">
      <div>
        <p className="bf-s-label">Discuss BitCloud</p>
        <h2 id="bc-contact">What would you like to monitor?</h2>
        <p>Tell us which workloads you run, where staff connect from and which costs are hard to explain. Please leave out account IDs, bills and access keys.</p>
        <a className="bf-s-secondary" href="mailto:info@bitforge.com">info@bitforge.com <span aria-hidden="true">↗</span></a>
      </div>
      <Inquiry category="BitCloud"/>
    </section>
    <div className="bf-s-block bc-more">
      <Link href="/products#explorer" className="bf-s-secondary"><span aria-hidden="true">←</span> All products</Link>
      <Link href="/products/bitvault" className="bf-s-secondary">Next product · BitVault <span aria-hidden="true">→</span></Link>
    </div>
  </div>;
}
