import { Horizon } from "@/experiences/technology/horizon/Horizon";
import Link from "next/link";
import Inquiry from "@/features/contact/Inquiry";
import { DraftLab, Hummingbird } from "@/experiences/technology/generative/DraftLab";
import "@/experiences/services/services.css";
import "@/experiences/technology/generative/generative.css";

export const metadata = {
  title: "Generative AI",
  description: "Explore future multimodal generative systems, creative design and source-grounded knowledge."
};

export default function GenerativeAI() {
  return <div className="bf-services bf-generative">
    <section className="bf-s-hero" aria-labelledby="gen-title">
      <div className="bf-s-hero-inner">
        <div className="bf-s-copy">
          <div role="navigation" aria-label="Breadcrumb" className="bf-s-crumbs">
            <Link href="/">Home</Link><span aria-hidden="true">/</span>
            <Link href="/technology">Technology</Link><span aria-hidden="true">/</span>
            <span aria-current="page">Generative AI</span>
          </div>
          <h1 id="gen-title"><em>Generative AI</em></h1>
          <p>Creative intelligence for immersive worlds, generative engineering and multimodal knowledge. Imagine systems that translate intent into new digital realities.</p>
          <div className="bf-s-actions">
            <a className="bf-s-primary" href="#horizon">Explore 2036 <span aria-hidden="true">↓</span></a>
            <a className="bf-s-secondary" href="#foundations">Technical foundations <span aria-hidden="true">↓</span></a>
          </div>
        </div>
        <Hummingbird/>
      </div>
    </section>
    <Horizon topic="generative-ai"/>
    <details className="foundations" id="foundations"><summary>Explore the foundational experiment</summary>
    <div><a className="foundation-link" href="#draft">Interactive experiment</a> · <a className="foundation-link" href="#method">How the model works</a></div>
    <DraftLab/>
    <section className="bf-s-block" id="method" aria-labelledby="gen-method">
      <p className="bf-s-label">Inside the model</p>
      <h2 id="gen-method">Where do the words come from?</h2>
      <ol className="bf-s-process">
        <li><h3>Find the right guide</h3><p>Each sample question has tags that point to relevant passages. The billing guide explains how to report a duplicate payment. It says nothing about refund dates.</p></li>
        <li><h3>Choose a next word</h3><p>A small trigram model learns which words follow each pair of words in two example sentences per passage. It can combine the start of one example with the end of another.</p></li>
        <li><h3>Check every claim</h3><p>Read each sentence against its numbered source. A fluent reply can still miss part of the question. If the guide leaves a gap, the demo holds the reply for a person to investigate.</p></li>
      </ol>
      <p className="gen-limit">This exercise runs in your browser with a fixed vocabulary and fictional guides. It explores a few possible word sequences without calling a large language model.</p>
      <Link href="/products/bitai" className="bf-s-secondary">Explore BitAI <span aria-hidden="true">↗</span></Link>
    </section>
    </details>
    <section className="bf-s-block bf-s-split bf-s-project" aria-labelledby="gen-contact">
      <div>
        <p className="bf-s-label">Talk to BiTFORGE</p>
        <h2 id="gen-contact">What does your team answer every day?</h2>
        <p>Tell us which questions take up the most time, where the answers live and who checks them. Please leave out private messages and account details.</p>
        <a className="bf-s-secondary" href="mailto:info@bitforge.com">info@bitforge.com <span aria-hidden="true">↗</span></a>
      </div>
      <Inquiry category="Generative AI"/>
    </section>
    <div className="bf-s-block gen-row gen-foot">
      <Link href="/technology/machine-learning" className="bf-s-secondary"><span aria-hidden="true">←</span> Machine Learning</Link>
      <Link href="/technology/cloud-computing" className="bf-s-secondary">Next · Cloud Computing <span aria-hidden="true">→</span></Link>
    </div>
  </div>;
}
