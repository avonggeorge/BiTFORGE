"use client";
import {useState} from "react";
import Link from "next/link";
import {messages} from "./content";
import {FrontierSection} from "./FrontierShell";
export default function LeadershipEditorial(){
 const [active,setActive]=useState(0);
 const m=messages[active];
 return <FrontierSection id="leadership-messages" label="An editorial perspective" title="Three principles for the road ahead." description="Proposed BiTFORGE leadership statements for editorial review. These are not signed quotations or announcements by a named executive.">
  <div className="fr-editorial-grid"><aside className="fr-editorial-index"><p className="fr-control-label">Read a message</p><div role="group" aria-label="Leadership message topics">{messages.map((item,i)=><button key={item.id} type="button" aria-pressed={active===i} aria-controls="leadership-reading" onClick={()=>setActive(i)}><span>{item.label}<small>{item.subtitle}</small></span><span aria-hidden="true">↗</span></button>)}</div><Link className="fr-link" href="/company/leadership">Meet the perspective behind BiTFORGE ↗</Link></aside>
   <article id="leadership-reading" className="fr-reading" aria-live="polite" aria-labelledby="message-title">
    <p className="fr-eyebrow">{m.subtitle}</p><h3 id="message-title">{m.title}</h3><p className="fr-reading-intro">{m.intro}</p>
    {m.paragraphs.map(p=><p key={p}>{p}</p>)}
    <div className="fr-commitment"><span>Guiding commitment</span><strong>{m.commitment}</strong></div>
    <Link className="fr-link" href={m.href}>{m.link} ↗</Link>
   </article>
  </div>
 </FrontierSection>;
}
