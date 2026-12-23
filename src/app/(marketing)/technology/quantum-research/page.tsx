import Link from "next/link";
import Inquiry from "@/features/contact/Inquiry";
import { QuantumArt, QuantumLab } from "@/experiences/technology/quantum/QuantumLab";
import { Horizon } from "@/experiences/technology/horizon/Horizon";
import "@/experiences/services/services.css";
import "@/experiences/technology/quantum/quantum.css";
export const metadata={title:"Quantum Research",description:"Explore a 2036 quantum research vision, hybrid quantum-classical experiments, logical qubits and a single-qubit interference simulator."};
export default function QuantumResearch(){
 return <div className="bf-services bf-quantum">
   <section className="bf-s-hero" aria-labelledby="quantum-title"><div className="bf-s-hero-inner"><div className="bf-s-copy">
     <div className="bf-s-crumbs" role="navigation" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><Link href="/technology">Technology</Link><span aria-hidden="true">/</span><span aria-current="page">Quantum Research</span></div>
     <h1 id="quantum-title">Quantum <em>Research</em></h1>
     <p>Imagine a new frontier of computation: matter simulated at quantum scales, hybrid algorithms and tomorrow’s fault-tolerant architectures. Explore what makes quantum information different.</p>
     <div className="bf-s-actions"><a className="bf-s-primary" href="#horizon">Explore 2036 <span aria-hidden="true">↓</span></a><a className="bf-s-secondary" href="#quantum-lab">Enter quantum lab <span aria-hidden="true">↓</span></a></div>
   </div><QuantumArt/></div></section>
   <Horizon topic="quantum-research"/>
   <QuantumLab/>
   <section className="bf-s-block" id="method" aria-labelledby="quantum-method"><p className="bf-s-label">Quantum foundations</p><h2 id="quantum-method">Information behaves differently.</h2><ol className="bf-s-process">
     <li><h3>Prepare a state</h3><p>A qubit is represented by amplitudes. A measurement in the computational basis gives zero or one with probabilities determined by those amplitudes.</p></li>
     <li><h3>Interfere</h3><p>Quantum gates transform the state. Applying a phase flip between two Hadamard gates changes the final measurement outcome relative to two Hadamard gates alone.</p></li>
     <li><h3>Verify the result</h3><p>Repeated preparations and measurements estimate an outcome distribution. Physical hardware requires independent characterization, noise analysis and validation.</p></li>
   </ol><Link href="/technology" className="bf-s-secondary">Explore all technologies <span aria-hidden="true">↗</span></Link></section>
   <section className="bf-s-block bf-s-split bf-s-project" aria-labelledby="quantum-contact"><div><p className="bf-s-label">Talk to BiTFORGE</p><h2 id="quantum-contact">Explore emerging computation.</h2><p>Discuss an educational exploration or a research-inspired software concept. This page does not claim an operational quantum laboratory.</p><a className="bf-s-secondary" href="mailto:info@bitforge.com">info@bitforge.com <span aria-hidden="true">↗</span></a></div><Inquiry category="Quantum Research"/></section>
   <div className="bf-s-block quantum-row quantum-foot"><Link href="/technology/digital-twins" className="bf-s-secondary"><span aria-hidden="true">←</span> Digital Twins</Link><Link href="/technology" className="bf-s-secondary">All technologies <span aria-hidden="true">→</span></Link></div>
 </div>;
}
