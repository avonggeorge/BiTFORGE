import Link from "next/link";
import Inquiry from "@/features/contact/Inquiry";
import { AnalysisLab, Orb } from "@/experiences/products/bitai/AnalysisLab";
import "@/experiences/services/services.css";
import "@/experiences/products/bitai/bitai.css";

export const metadata = {
  title: "BitAI",
  description: "Explore the BitAI incident analysis concept. Compare branch reports, network checks and cloud usage, then prepare a handoff for an engineer.",
};

const review = [
  ["What would BitAI read?", "A pilot could start with approved ticket summaries, service checks and change records. The team would decide which fields to exclude and who can see each source."],
  ["How would we catch a bad suggestion?", "Replay incidents with known outcomes. Withhold the final resolution, add one observation at a time and check whether the suggested cause changes when the evidence contradicts it."],
  ["Who decides what happens next?", "An engineer checks the source records, chooses the receiving team and approves any operational change. The sample handoff stays in your browser until you choose to copy it."],
];

export default function BitAIPage() {
  return <div className="bf-services bf-bitai">
    <section className="bf-s-hero" aria-labelledby="bitai-title">
      <div className="bf-s-hero-inner">
        <div className="bf-s-copy">
          <div className="bf-s-crumbs" role="navigation" aria-label="Breadcrumb">
            <Link href="/">Home</Link><span aria-hidden="true">/</span>
            <Link href="/products">Products</Link><span aria-hidden="true">/</span>
            <span aria-current="page">BitAI</span>
          </div>
          <h1 id="bitai-title">Bit<em>AI</em></h1>
          <p className="bai-tagline">Put the first diagnosis to the test.</p>
          <p>BitAI is a product concept for IT teams. It would group related reports, suggest a cause and show engineers which checks could prove it wrong.</p>
          <div className="bf-s-actions">
            <a className="bf-s-primary" href="#analysis">Try the analysis <span aria-hidden="true">↓</span></a>
            <a className="bf-s-secondary" href="#project">Discuss a pilot <span aria-hidden="true">↗</span></a>
          </div>
        </div>
        <Orb/>
      </div>
    </section>
    <AnalysisLab/>
    <section className="bf-s-block bf-s-split" aria-labelledby="bai-review">
      <div>
        <p className="bf-s-label">Human review</p>
        <h2 id="bai-review">How would you test BitAI?</h2>
        <Link href="/services/artificial-intelligence" className="bf-s-secondary">Explore AI services <span aria-hidden="true">↗</span></Link>
      </div>
      <div className="bf-s-details">
        {review.map(([title,copy])=><details key={title}><summary>{title}</summary><p>{copy}</p></details>)}
      </div>
    </section>
    <section id="project" className="bf-s-block bf-s-split bf-s-project" aria-labelledby="bai-contact">
      <div>
        <p className="bf-s-label">Discuss BitAI</p>
        <h2 id="bai-contact">Which alerts take the most time to investigate?</h2>
        <p>Describe a recurring issue and how your team decides who should handle it. Leave out customer details, credentials and raw logs.</p>
        <a className="bf-s-secondary" href="mailto:info@bitforge.com">info@bitforge.com <span aria-hidden="true">↗</span></a>
      </div>
      <Inquiry category="BitAI"/>
    </section>
    <div className="bf-s-block bai-more">
      <Link href="/products#explorer" className="bf-s-secondary"><span aria-hidden="true">←</span> All products</Link>
      <Link href="/products/bitcloud" className="bf-s-secondary">Next product · BitCloud <span aria-hidden="true">→</span></Link>
    </div>
  </div>;
}
