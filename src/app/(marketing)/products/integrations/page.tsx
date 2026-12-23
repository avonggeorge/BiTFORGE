import Link from "next/link";
import Inquiry from "@/features/contact/Inquiry";
import { IntegrationArt, IntegrationLab } from "@/experiences/products/integrations/IntegrationLab";
import "@/experiences/services/services.css";
import "@/experiences/products/integrations/integrations.css";

export const metadata = {
  title: "Integrations",
  description: "Trace a network alert or cloud usage report into a service desk. Inspect the API fields, simulate expired access and retry a delivery without duplicating a ticket.",
};

export default function IntegrationsPage() {
  return <div className="bf-services bf-connect">
    <section className="bf-s-hero" aria-labelledby="ix-title">
      <div className="bf-s-hero-inner">
        <div className="bf-s-copy">
          <div role="navigation" className="bf-s-crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link><span aria-hidden="true">/</span>
            <Link href="/products">Products</Link><span aria-hidden="true">/</span>
            <span aria-current="page">Integrations</span>
          </div>
          <h1 id="ix-title"><em>Integrations</em></h1>
          <p className="ix-tagline">From alert to assigned ticket.</p>
          <p>See how your monitoring tools and cloud accounts could send updates to the right team, even when a connection drops.</p>
          <div className="bf-s-actions">
            <a className="bf-s-primary" href="#delivery">Try a delivery <span aria-hidden="true">↓</span></a>
            <a className="bf-s-secondary" href="#fields">Inspect API fields <span aria-hidden="true">↓</span></a>
          </div>
        </div>
        <IntegrationArt/>
      </div>
    </section>
    <IntegrationLab/>
    <section id="project" className="bf-s-block bf-s-split bf-s-project" aria-labelledby="ix-contact">
      <div>
        <p className="bf-s-label">Plan an integration</p>
        <h2 id="ix-contact">Which tools need to talk?</h2>
        <p>Tell us what starts the process, which system should receive the update and who should act on it. Leave out credentials, private URLs and customer data.</p>
        <a className="bf-s-secondary" href="mailto:info@bitforge.com">info@bitforge.com <span aria-hidden="true">↗</span></a>
      </div>
      <Inquiry category="Integrations"/>
    </section>
    <div className="bf-s-block ix-more">
      <Link href="/products#explorer" className="bf-s-secondary"><span aria-hidden="true">←</span> All products</Link>
      <Link href="/products/enterprise-dashboard#desk" className="bf-s-secondary">Enterprise Dashboard <span aria-hidden="true">↗</span></Link>
      <Link href="/technology" className="bf-s-secondary">Next · Technology <span aria-hidden="true">→</span></Link>
    </div>
  </div>;
}
