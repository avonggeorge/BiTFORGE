import Link from "next/link";
import Inquiry from "@/features/contact/Inquiry";
import { DashboardArt, OperationsDesk } from "@/experiences/products/dashboard/OperationsDesk";
import "@/experiences/services/services.css";
import "@/experiences/products/dashboard/dashboard.css";

export const metadata = {
  title: "Enterprise Dashboard",
  description: "Replay a day in IT operations. Compare branch availability, cloud costs and outstanding work across five BiTFORGE product concepts.",
};

export default function DashboardPage() {
  return <div className="bf-services bf-desk">
    <section className="bf-s-hero" aria-labelledby="ed-title">
      <div className="bf-s-hero-inner">
        <div className="bf-s-copy">
          <div role="navigation" className="bf-s-crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link><span aria-hidden="true">/</span>
            <Link href="/products">Products</Link><span aria-hidden="true">/</span>
            <span aria-current="page">Enterprise Dashboard</span>
          </div>
          <h1 id="ed-title">Enterprise <em>Dashboard</em></h1>
          <p>See which branches can take orders, why cloud costs rose and who’s handling each issue. Replay a day in IT operations with five BiTFORGE product concepts.</p>
          <div className="bf-s-actions">
            <a className="bf-s-primary" href="#desk">Open dashboard <span aria-hidden="true">↓</span></a>
            <a className="bf-s-secondary" href="#cases">Review cases <span aria-hidden="true">↓</span></a>
          </div>
        </div>
        <DashboardArt/>
      </div>
    </section>
    <OperationsDesk/>
    <section id="project" className="bf-s-block bf-s-split bf-s-project" aria-labelledby="ed-contact">
      <div>
        <p className="bf-s-label">Discuss your dashboard</p>
        <h2 id="ed-contact">What does your team check first?</h2>
        <p>Tell us which sites and services you manage, which tools you use and who needs updates. Leave out credentials and private incident details.</p>
        <a className="bf-s-secondary" href="mailto:info@bitforge.com">info@bitforge.com <span aria-hidden="true">↗</span></a>
      </div>
      <Inquiry category="Enterprise Dashboard"/>
    </section>
    <div className="bf-s-block ed-more">
      <Link href="/products#explorer" className="bf-s-secondary"><span aria-hidden="true">←</span> All products</Link>
      <Link href="/products/integrations" className="bf-s-secondary">Next · Integrations <span aria-hidden="true">→</span></Link>
    </div>
  </div>;
}
