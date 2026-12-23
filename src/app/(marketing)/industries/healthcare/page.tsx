import Image from "next/image";
import Link from "next/link";
import Inquiry from "@/features/contact/Inquiry";
import TwinLab from "@/experiences/industries/healthcare/TwinLab";
import "@/experiences/services/services.css";
import "@/experiences/industries/healthcare/healthcare.css";
export const metadata={title:"Healthcare",description:"Imagine healthcare in 2036 through precision medicine, clinical digital twins, collaborative robotics and a synthetic patient twin laboratory."};
const futures=[
  {title:"Patient digital twins",description:"Consent-based longitudinal models could bring together records and observations, letting clinical researchers compare virtual scenarios before validating any real-world use."},
  {title:"Precision medicine",description:"Computational research could connect molecular and clinical evidence to support individualized care planning, with validated methods and specialist oversight."},
  {title:"Collaborative robotics",description:"Robotic platforms could support imaging, logistics and carefully controlled clinical procedures. The clinician remains responsible for decisions and for stopping unsafe actions."},
  {title:"Connected care pathways",description:"Interoperable records and supervised assistants could coordinate referrals, follow-up and resource planning without indiscriminate sharing of patient information."},
];
export default function HealthcarePage(){
  return <div className="bf-services bf-health">
    <section className="bf-s-hero health-hero" aria-labelledby="health-title"><div className="bf-s-hero-inner"><div className="bf-s-copy">
      <div className="bf-s-crumbs" role="navigation" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><Link href="/industries">Industries</Link><span aria-hidden="true">/</span><span aria-current="page">Healthcare</span></div>
      <h1 id="health-title">The future of <em>Healthcare.</em></h1><p className="health-tagline">Care that anticipates needs.</p><p>Imagine intelligent clinical environments where patient-centred technology, virtual models and collaborative robotics help professionals make better-informed decisions.</p>
      <div className="bf-s-actions"><a className="bf-s-primary" href="#twin-lab">Enter digital twin lab <span aria-hidden="true">↓</span></a><a className="bf-s-secondary" href="#health-future">Explore 2036 <span aria-hidden="true">↓</span></a></div>
    </div><div className="bf-s-art health-art" aria-hidden="true"><Image src="/industries/healthcare.webp" width={1536} height={1024} alt="" priority unoptimized/></div></div></section>
    <section className="bf-s-block" id="health-future" aria-labelledby="health-future-title"><p className="bf-s-label">Clinical technology · 2036</p><h2 id="health-future-title">A more intelligent care ecosystem.</h2><p className="health-intro">Four possible future applications of technology, framed as research directions rather than proven clinical capabilities or deployed BiTFORGE services.</p>
      <div className="health-future-grid">{futures.map((f,i)=><article key={f.title}><i aria-hidden="true" data-tone={i}/><h3>{f.title}</h3><p>{f.description}</p></article>)}</div>
    </section>
    <TwinLab/>
    <section className="bf-s-block" aria-labelledby="health-foundations"><p className="bf-s-label">Engineering foundations</p><h2 id="health-foundations">Technology must earn clinical trust.</h2><ol className="bf-s-process"><li><h3>Protect the person</h3><p>Minimize sensitive information, apply consent and authorization controls, and design accessible workflows.</p></li><li><h3>Validate the model</h3><p>Check source provenance, data quality, model limitations and independent validation before considering clinical use.</p></li><li><h3>Keep professionals in control</h3><p>Separate technical output from clinical judgment, preserve audit trails and provide safe recovery paths.</p></li></ol><div className="health-related"><Link href="/technology/digital-twins">Digital Twins ↗</Link><Link href="/technology/artificial-intelligence">Artificial Intelligence ↗</Link><Link href="/technology/cybersecurity">Cybersecurity ↗</Link></div></section>
    <section className="bf-s-block bf-s-split bf-s-project" id="project" aria-labelledby="health-contact"><div><p className="bf-s-label">Work with BiTFORGE</p><h2 id="health-contact">Build healthcare technology responsibly.</h2><p>Discuss clinical workflow software, data interoperability or infrastructure requirements. Please do not share patient records, medical details or credentials.</p><a className="bf-s-secondary" href="mailto:info@bitforge.com">info@bitforge.com <span aria-hidden="true">↗</span></a></div><Inquiry category="Healthcare"/></section>
    <div className="bf-s-block health-foot"><Link href="/industries/finance" className="bf-s-secondary">← Finance</Link><Link href="/industries/government" className="bf-s-secondary">Next · Government →</Link></div>
  </div>;
}
