import Link from "next/link";
import LeadershipEditorial from "@/experiences/frontiers/LeadershipEditorial";
import {FrontierHero,FrontierSection,FrontierFooter} from "@/experiences/frontiers/FrontierShell";
import "@/experiences/services/services.css";
import "@/experiences/frontiers/frontiers.css";
export const metadata={title:"Leadership Message",description:"Read proposed BiTFORGE leadership perspectives on strategic direction, responsible innovation, people and collaboration."};
export default function LeadershipMessage(){return <div className="bf-services bf-frontiers fr-leadership">
 <FrontierHero theme="leadership" label="Leadership Message" title="Build with intent." accent="Lead with responsibility." description="A reflection on the purpose behind BiTFORGE: bring engineering disciplines together, make progress thoughtfully and create technology that serves people over the long term." image="/frontiers/leadership-message.webp" alt="Conceptual meeting space with a diverse group of professionals discussing ideas overlooking a city." caption="Leadership perspective · Concept illustration, not named BiTFORGE executives" action={{label:"Read the messages",href:"#leadership-messages"}} secondary={{label:"Our leadership",href:"/company/leadership"}}/>
 <LeadershipEditorial/>
 <FrontierSection id="leadership-commitments" label="From principles to action" title="A direction worth working toward."><div className="fr-pillar-grid"><article><h3>Purpose</h3><p>Begin with a challenge that matters. Engineering is a means to a meaningful outcome.</p><Link href="/company/mission-vision" className="fr-link">Mission &amp; vision ↗</Link></article><article><h3>Accountability</h3><p>Be clear about trade-offs, limitations and the responsibility that comes with building technology.</p><Link href="/company/values" className="fr-link">Our values ↗</Link></article><article><h3>Partnership</h3><p>Recognize the value of different viewpoints and create space for collaboration and shared learning.</p><Link href="/company/partnerships" className="fr-link">Partnerships ↗</Link></article></div></FrontierSection>
 <FrontierFooter current="leadership"/>
 </div>;}
