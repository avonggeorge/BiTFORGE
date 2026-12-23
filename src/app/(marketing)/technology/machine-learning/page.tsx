import { Horizon } from "@/experiences/technology/horizon/Horizon";
import Link from "next/link";
import Inquiry from "@/features/contact/Inquiry";
import { ForecastLab, LearningArt } from "@/experiences/technology/ml/ForecastLab";
import "@/experiences/services/services.css";
import "@/experiences/technology/ml/ml.css";

export const metadata = {
  title: "Machine Learning",
  description: "Explore future adaptive learning, federated models and predictive maintenance."
};

export default function MachineLearning() {
  return <div className="bf-services bf-ml">
    <section className="bf-s-hero" aria-labelledby="ml-title">
      <div className="bf-s-hero-inner">
        <div className="bf-s-copy">
          <div className="bf-s-crumbs" role="navigation" aria-label="Breadcrumb">
            <Link href="/">Home</Link><span aria-hidden="true">/</span>
            <Link href="/technology">Technology</Link><span aria-hidden="true">/</span>
            <span aria-current="page">Machine Learning</span>
          </div>
          <h1 id="ml-title">Machine <em>Learning</em></h1>
          <p>A future of adaptive models that learn as conditions change, anticipate complex outcomes and expose uncertainty before decisions are made.</p>
          <div className="bf-s-actions">
            <a className="bf-s-primary" href="#horizon">Explore 2036 <span aria-hidden="true">↓</span></a>
            <a className="bf-s-secondary" href="#foundations">Technical foundations <span aria-hidden="true">↓</span></a>
          </div>
        </div>
        <LearningArt/>
      </div>
    </section>
    <Horizon topic="machine-learning"/>
    <details className="foundations" id="foundations"><summary>Explore the foundational experiment</summary>
    <div><a className="foundation-link" href="#forecast">Interactive experiment</a> · <a className="foundation-link" href="#method">How the model works</a></div>
    <ForecastLab/>
    <section id="method" className="bf-s-block" aria-labelledby="ml-method">
      <p className="bf-s-label">Inside the model</p>
      <h2 id="ml-method">What the forecast can miss</h2>
      <ol className="bf-s-process">
        <li><h3>Fit a straight line</h3><p>Each training day pairs the 08:00 session count with the highest number of simultaneous sessions between noon and 18:00. Linear regression finds the line that minimises the sum of squared errors.</p></li>
        <li><h3>Test on new days</h3><p>At 08:00 each day, the model predicts that afternoon’s peak. A simpler forecast repeats the previous week’s peak for the same weekday. Both use only information available that morning.</p></li>
        <li><h3>Look for a change</h3><p>A later timetable can leave the campus quiet in the morning and busy by lunchtime. Before relying on the forecast, check whether a timetable feature improves results on a fresh week.</p></li>
      </ol>
      <Link className="bf-s-secondary" href="/technology#lab">Test a campus outage <span aria-hidden="true">↗</span></Link>
    </section>
    </details>
    <section className="bf-s-block bf-s-split bf-s-project" aria-labelledby="ml-contact">
      <div>
        <p className="bf-s-label">Talk to BiTFORGE</p>
        <h2 id="ml-contact">What do you need to predict?</h2>
        <p>Tell us when you need the forecast, how you plan today and what happens if demand exceeds expectations. Please leave out private logs and customer records.</p>
        <a className="bf-s-secondary" href="mailto:info@bitforge.com">info@bitforge.com <span aria-hidden="true">↗</span></a>
      </div>
      <Inquiry category="Machine Learning"/>
    </section>
    <div className="bf-s-block ml-row ml-foot">
      <Link href="/technology/artificial-intelligence" className="bf-s-secondary"><span aria-hidden="true">←</span> Artificial Intelligence</Link>
      <Link href="/technology/generative-ai" className="bf-s-secondary">Next · Generative AI <span aria-hidden="true">→</span></Link>
    </div>
  </div>;
}
