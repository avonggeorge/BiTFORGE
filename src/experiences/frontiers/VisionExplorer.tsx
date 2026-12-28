"use client";
import {useState,type CSSProperties} from "react";
import Link from "next/link";
import {horizons,domains} from "./content";
import {FrontierSection} from "./FrontierShell";
export default function VisionExplorer(){
 const [horizon,setHorizon]=useState(2);
 const [domain,setDomain]=useState(0);
 const d=domains[domain],h=horizons[horizon], stage=d.stages[horizon];
 return <FrontierSection id="vision-explorer" label="Vision explorer" title="A decade. Four possible frontiers." description="Explore possible directions for 2026–2036. These are design scenarios, not forecasts, delivery commitments or claims of existing capabilities.">
  <div className="fr-horizon" role="group" aria-label="Choose a planning horizon">{horizons.map((item,i)=><button type="button" aria-pressed={horizon===i} aria-controls="vision-result" key={item.id} onClick={()=>setHorizon(i)}><span>{item.year}</span><strong>{item.name}</strong></button>)}</div>
  <div className="fr-vision-grid">
   <div className="fr-choices" role="group" aria-label="Choose a future domain">{domains.map((item,i)=><button key={item.id} type="button" style={{"--domain":item.color} as CSSProperties} aria-pressed={domain===i} aria-controls="vision-result" onClick={()=>setDomain(i)}><i aria-hidden="true"/>{item.label}<span aria-hidden="true">↗</span></button>)}</div>
   <div className="fr-vision-result" id="vision-result" style={{"--domain":d.color} as CSSProperties} aria-live="polite">
    <div className="fr-orbit-art" aria-hidden="true"><span/><span/><span/><b>{horizon===0?"26":horizon===1?"33":"36"}</b></div>
    <div className="fr-result-copy"><p className="fr-eyebrow">{h.year} / {d.label}</p><h3>{stage.title}</h3><p>{stage.detail}</p><ul>{stage.outcomes.map(o=><li key={o}>{o}</li>)}</ul><Link className="fr-link" href={d.href}>Explore related technology ↗</Link></div>
   </div>
  </div>
  <p className="fr-note">{h.description}</p>
 </FrontierSection>;
}
