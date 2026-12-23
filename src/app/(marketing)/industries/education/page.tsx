import Image from "next/image";
import Link from "next/link";
import Inquiry from "@/features/contact/Inquiry";
import LearningLab from "@/experiences/industries/education/LearningLab";
import "@/experiences/services/services.css";
import "@/experiences/industries/education/education.css";
export const metadata={title:"Education",description:"Explore a future of adaptive learning, virtual laboratories, immersive classrooms and portable learning evidence."};
const futures=[
 {title:"Personalized learning",description:"Adaptive tutors could offer explanations at a learner’s pace, suggest relevant practice and make their reasoning visible to educators."},
 {title:"Spatial learning studios",description:"Interactive models could transform abstract subjects into tangible experiences, with equivalent accessible alternatives for learners without immersive hardware."},
 {title:"Virtual laboratories",description:"Digital experiments could make scientific concepts easier to explore and repeat, complementing supervised physical laboratory practice."},
 {title:"Portable learning portfolios",description:"Learners could carry evidence of their work across institutions and careers, with their permission and independently verifiable credentials."},
];
export default function EducationPage(){return <div className="bf-services bf-edu">
  <section className="bf-s-hero edu-hero" aria-labelledby="edu-title"><div className="bf-s-hero-inner"><div className="bf-s-copy">
    <div className="bf-s-crumbs" role="navigation" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><Link href="/industries">Industries</Link><span aria-hidden="true">/</span><span aria-current="page">Education</span></div>
    <h1 id="edu-title">The future of <em>Education.</em></h1><p className="edu-tagline">Learning without boundaries.</p><p>Imagine classrooms where curiosity becomes exploration, complex ideas become tangible, and every learner has room to discover at their own pace.</p>
    <div className="bf-s-actions"><a className="bf-s-primary" href="#learning-lab">Enter virtual lab <span aria-hidden="true">↓</span></a><a className="bf-s-secondary" href="#edu-future">Explore 2036 <span aria-hidden="true">↓</span></a></div>
  </div><div className="bf-s-art edu-art" aria-hidden="true"><Image src="/industries/education.webp" width={1536} height={1024} alt="" priority unoptimized/></div></div></section>
  <section className="bf-s-block" id="edu-future" aria-labelledby="edu-future-title"><p className="bf-s-label">Learning technology · 2036</p><h2 id="edu-future-title">Beyond the classroom walls.</h2><p className="edu-intro">Four possibilities for the next decade of educational technology, envisioned as ways to support teachers and learners rather than replace them.</p><div className="edu-future-grid">{futures.map((f,i)=><article key={f.title}><i aria-hidden="true" data-tone={i}/><h3>{f.title}</h3><p>{f.description}</p></article>)}</div></section>
  <LearningLab/>
  <section className="bf-s-block" aria-labelledby="edu-foundations"><p className="bf-s-label">Engineering foundations</p><h2 id="edu-foundations">Technology in service of learning.</h2><ol className="bf-s-process"><li><h3>Design for everyone</h3><p>Provide accessible interaction, text alternatives, offline pathways and flexible pacing.</p></li><li><h3>Support the educator</h3><p>Make feedback transparent and keep educators in control of curriculum, assessment and progression.</p></li><li><h3>Respect the learner</h3><p>Minimize student data, preserve privacy and validate educational outcomes before deployment.</p></li></ol><div className="edu-related"><Link href="/technology/artificial-intelligence">Artificial Intelligence ↗</Link><Link href="/technology/digital-twins">Digital Twins ↗</Link><Link href="/technology/generative-ai">Generative AI ↗</Link></div></section>
  <section id="project" className="bf-s-block bf-s-split bf-s-project" aria-labelledby="edu-contact"><div><p className="bf-s-label">Work with BiTFORGE</p><h2 id="edu-contact">Build the next learning environment.</h2><p>Discuss an interactive learning platform, accessible digital classroom or educational simulation without sharing private student records.</p><a className="bf-s-secondary" href="mailto:info@bitforge.com">info@bitforge.com <span aria-hidden="true">↗</span></a></div><Inquiry category="Education"/></section>
  <div className="bf-s-block edu-foot"><Link href="/industries/government" className="bf-s-secondary">← Government</Link><Link href="/industries/telecommunications" className="bf-s-secondary">Next · Telecommunications →</Link></div>
</div>}
