import Link from "next/link";
import LabWorkbench from "@/experiences/frontiers/LabWorkbench";
import {FrontierHero,FrontierSection,FrontierFooter} from "@/experiences/frontiers/FrontierShell";
import "@/experiences/services/services.css";
import "@/experiences/frontiers/frontiers.css";
export const metadata={title:"Innovation Lab",description:"Explore BiTFORGE’s proposed research and experimentation agenda, from applied AI and robotics to digital twins, cyber resilience and next-generation computing."};
export default function InnovationLab(){return <div className="bf-services bf-frontiers fr-lab">
 <FrontierHero theme="lab" label="Innovation Lab" title="Where questions become" accent="working ideas." description="A proposed research environment for exploring emerging technologies, prototyping responsibly and measuring what works before bringing ideas into the real world." image="/frontiers/innovation-lab.webp" alt="Conceptual advanced engineering lab with a multidisciplinary team and a robotics prototype." caption="Research environment · Concept illustration" action={{label:"Enter the workbench",href:"#lab-workbench"}} secondary={{label:"Research papers",href:"/resources/research-papers"}}/>
 <LabWorkbench/>
 <FrontierSection id="lab-principles" label="Research philosophy" title="The discipline behind discovery."><div className="fr-pillar-grid"><article><h3>Start with a hypothesis.</h3><p>Identify the user need, baseline and evaluation criteria. A prototype should answer a specific question.</p><Link href="/resources/documentation" className="fr-link">Engineering documentation ↗</Link></article><article><h3>Design for safe failure.</h3><p>Isolate early experiments. Record constraints, test recovery and protect people and sensitive information.</p><Link href="/technology/cybersecurity" className="fr-link">Digital resilience ↗</Link></article><article><h3>Share what is learned.</h3><p>Document methods, limitations and results. Advance an idea only when the evidence supports the next step.</p><Link href="/resources/research-papers" className="fr-link">Research direction ↗</Link></article></div></FrontierSection>
 <FrontierFooter current="lab"/>
 </div>;}
