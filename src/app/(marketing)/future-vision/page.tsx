import Link from "next/link";
import VisionExplorer from "@/experiences/frontiers/VisionExplorer";
import {FrontierHero,FrontierSection,FrontierFooter} from "@/experiences/frontiers/FrontierShell";
import "@/experiences/services/services.css";
import "@/experiences/frontiers/frontiers.css";
export const metadata={title:"Future Vision",description:"Explore BiTFORGE’s 2036 outlook across human-centered intelligence, adaptive infrastructure, digital trust and inclusive opportunity."};
export default function FutureVision(){return <div className="bf-services bf-frontiers fr-future">
 <FrontierHero theme="future" label="Future Vision" title="The future is not waiting." accent="It is being built." description="Imagine 2036: intelligence that expands human capability, infrastructure that adapts, and digital experiences that make opportunity more accessible." image="/frontiers/future-vision.webp" alt="Conceptual sustainable city in 2036 with modern buildings, greenery and connected transport." caption="2036 · Conceptual future city, not an existing project" action={{label:"Explore the 2036 horizon",href:"#vision-explorer"}} secondary={{label:"Innovation Lab",href:"/innovation-lab"}}/>
 <VisionExplorer/>
 <FrontierSection id="future-principles" label="What makes the vision meaningful" title="Progress measured in human outcomes."><div className="fr-pillar-grid"><article><h3>More capable people.</h3><p>Technology should improve what people can learn, create and accomplish, rather than simply replacing human judgment.</p><Link href="/industries/education" className="fr-link">Education ↗</Link></article><article><h3>Systems that endure.</h3><p>From physical assets to software, future systems should be efficient, adaptable and designed to recover from disruption.</p><Link href="/solutions/infrastructure-modernization" className="fr-link">Infrastructure modernization ↗</Link></article><article><h3>Trust as infrastructure.</h3><p>Privacy, safety, transparency and accountability belong in every layer of the digital future.</p><Link href="/technology/cybersecurity" className="fr-link">Cybersecurity technology ↗</Link></article></div></FrontierSection>
 <FrontierFooter current="future"/>
 </div>;}
