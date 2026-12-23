import Link from "next/link";
import Inquiry from "@/features/contact/Inquiry";
import { VaultArt, VaultPreview } from "@/experiences/products/bitvault/VaultPreview";
import "@/experiences/services/services.css";
import "@/experiences/products/bitvault/bitvault.css";

export const metadata = {
  title: "BitVault",
  description: "Follow the approvals, changes and test results behind two incidents. Preview which records Operations, Finance and Audit could see in BitVault.",
};

export default function BitVaultPage() {
  return <div className="bf-services bf-vault">
    <section className="bf-s-hero" aria-labelledby="bv-title">
      <div className="bf-s-hero-inner">
        <div className="bf-s-copy">
          <div role="navigation" className="bf-s-crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link><span aria-hidden="true">/</span>
            <Link href="/products">Products</Link><span aria-hidden="true">/</span>
            <span aria-current="page">BitVault</span>
          </div>
          <h1 id="bv-title">Bit<em>Vault</em></h1>
          <p className="bv-tagline">Keep the evidence behind every change.</p>
          <p>BitVault is a product concept for keeping approvals, technical changes and test results together. See how each team could review just the records it needs.</p>
          <div className="bf-s-actions">
            <a className="bf-s-primary" href="#records">Explore records <span aria-hidden="true">↓</span></a>
            <a className="bf-s-secondary" href="#access">Compare access <span aria-hidden="true">↓</span></a>
          </div>
        </div>
        <VaultArt/>
      </div>
    </section>
    <VaultPreview/>
    <section id="project" className="bf-s-block bf-s-split bf-s-project" aria-labelledby="bv-contact">
      <div>
        <p className="bf-s-label">Discuss BitVault</p>
        <h2 id="bv-contact">Who needs to review your changes?</h2>
        <p>Tell us which records you keep, who reviews them and how long you need them. Please leave out credentials, personal data and incident logs.</p>
        <a className="bf-s-secondary" href="mailto:info@bitforge.com">info@bitforge.com <span aria-hidden="true">↗</span></a>
      </div>
      <Inquiry category="BitVault"/>
    </section>
    <div className="bf-s-block bv-more">
      <Link href="/products#explorer" className="bf-s-secondary"><span aria-hidden="true">←</span> All products</Link>
      <Link href="/products/bitflow" className="bf-s-secondary">Next product · BitFlow <span aria-hidden="true">→</span></Link>
    </div>
  </div>;
}
