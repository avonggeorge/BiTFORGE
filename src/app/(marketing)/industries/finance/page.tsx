import Image from "next/image";
import Link from "next/link";
import Inquiry from "@/features/contact/Inquiry";
import FinanceEngine from "@/experiences/industries/finance/FinanceEngine";
import "@/experiences/services/services.css";
import "@/experiences/industries/finance/finance.css";
export const metadata={title:"Finance",description:"Explore a possible 2036 financial ecosystem with programmable trust, intelligent risk controls and a simulated transaction engine."};
const futures=[
  {title:"Programmable value",text:"Payment instructions could encode agreed conditions, automate reconciliation and coordinate interoperable settlement. Tokenized claims would still need a reliable link to the underlying asset and clear governance."},
  {title:"Intelligence with accountability",text:"Financial agents could compare records, identify unusual activity and propose actions for authorized reviewers. Explainability, quality checks and independent oversight would remain essential."},
  {title:"Identity without excess disclosure",text:"Privacy-preserving credentials could verify relevant claims without exposing entire identity records. Recovery, consent, credential revocation and accessibility would shape adoption."},
  {title:"Resilient financial rails",text:"Future systems could use cryptographic agility, interoperable networks and independent reconciliation to withstand disruptions. Cross-border settlement would depend on compatible institutions and rules."},
];
export default function FinancePage(){
 return <div className="bf-services bf-finance">
  <section className="bf-s-hero finance-hero" aria-labelledby="finance-title"><div className="bf-s-hero-inner"><div className="bf-s-copy">
    <div role="navigation" className="bf-s-crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><Link href="/industries">Industries</Link><span aria-hidden="true">/</span><span aria-current="page">Finance</span></div>
    <h1 id="finance-title">The future of <em>Finance.</em></h1>
    <p className="finance-tagline">Programmable trust.</p><p>Imagine value moving across an intelligent, interoperable financial ecosystem — where every transaction can be authorized, explained, verified and reconciled.</p>
    <div className="bf-s-actions"><a className="bf-s-primary" href="#transaction-engine">Enter transaction lab <span aria-hidden="true">↓</span></a><a className="bf-s-secondary" href="#finance-future">Explore 2036 <span aria-hidden="true">↓</span></a></div>
  </div><div className="bf-s-art finance-art" aria-hidden="true"><Image src="/industries/finance.webp" width={1536} height={1024} alt="" priority unoptimized/></div></div></section>
  <section id="finance-future" className="bf-s-block finance-future" aria-labelledby="finance-future-title">
    <p className="bf-s-label">Financial systems · 2036</p><h2 id="finance-future-title">Beyond digital banking.</h2><p className="finance-intro">Four possible shifts in how institutions and people exchange value. These concepts are illustrative, not predictions or current BiTFORGE deployments.</p>
    <div className="finance-future-grid">{futures.map((f,i)=><article key={f.title}><span className="finance-future-line" aria-hidden="true" data-tone={i}/><h3>{f.title}</h3><p>{f.text}</p></article>)}</div>
  </section>
  <FinanceEngine/>
  <section className="bf-s-block" aria-labelledby="finance-foundations"><p className="bf-s-label">Engineering foundations</p><h2 id="finance-foundations">Trust must be designed in.</h2><ol className="bf-s-process"><li><h3>Verify authority</h3><p>Bind payment intent to verified permissions and enforce least privilege. Separate human approval from automated execution.</p></li><li><h3>Validate and reconcile</h3><p>Test transaction invariants, idempotency, atomic posting, reconciliation and recovery under controlled failures.</p></li><li><h3>Protect and evolve</h3><p>Minimize sensitive data, preserve audit evidence and design cryptographic migration and rollback plans.</p></li></ol>
   <div className="finance-related"><Link href="/technology/cybersecurity">Cybersecurity ↗</Link><Link href="/technology/machine-learning">Machine Learning ↗</Link><Link href="/technology/quantum-research">Quantum Research ↗</Link></div>
  </section>
  <section id="project" className="bf-s-block bf-s-split bf-s-project" aria-labelledby="finance-contact"><div><p className="bf-s-label">Work with BiTFORGE</p><h2 id="finance-contact">Engineer financial systems for tomorrow.</h2><p>Tell us about a payment, reconciliation or financial software challenge. Leave out account numbers, credentials and confidential customer information.</p><a className="bf-s-secondary" href="mailto:info@bitforge.com">info@bitforge.com <span aria-hidden="true">↗</span></a></div><Inquiry category="Finance"/></section>
  <div className="bf-s-block finance-foot"><Link href="/industries" className="bf-s-secondary">← Industries</Link><Link href="/industries/healthcare" className="bf-s-secondary">Next · Healthcare →</Link></div>
 </div>;
}
