"use client";
import {useState,type CSSProperties} from "react";
import Link from "next/link";
import {tracks,phases,contexts,buildExperimentBrief} from "./content";
import {FrontierSection} from "./FrontierShell";
export default function LabWorkbench(){
 const [track,setTrack]=useState(0);
 const [phase,setPhase]=useState(0);
 const [context,setContext]=useState(0);
 const [copied,setCopied]=useState("");
 const t=tracks[track],p=phases[phase],c=contexts[context];
 const outline=buildExperimentBrief(track,phase,context);
 async function copy(){
  try{await navigator.clipboard.writeText(outline);setCopied("Brief copied.");}catch{setCopied("Clipboard unavailable. Select and copy the outline below.");}
 }
 function reset(){setTrack(0);setPhase(0);setContext(0);setCopied("");}
 return <FrontierSection id="lab-workbench" label="Experiment workbench" title="Turn curiosity into a testable question." description="Select a research field, environment and phase to assemble a proposed experiment brief. This is a planning tool, not a live test or a claim of operational research facilities.">
  <div className="fr-lab-grid">
   <div><p className="fr-control-label">Research field</p><div className="fr-choices" role="group" aria-label="Research field">{tracks.map((item,i)=><button key={item.id} type="button" style={{"--domain":item.color} as CSSProperties} aria-pressed={track===i} aria-controls="lab-result" onClick={()=>{setTrack(i);setCopied("");}}><i aria-hidden="true"/>{item.label}<span aria-hidden="true">↗</span></button>)}</div><label className="fr-control-label" htmlFor="lab-context">Experimental environment</label><select id="lab-context" value={context} onChange={e=>{setContext(Number(e.target.value));setCopied("");}}>{contexts.map((item,i)=><option value={i} key={item.id}>{item.label}</option>)}</select></div>
   <div className="fr-lab-result" id="lab-result" style={{"--domain":t.color} as CSSProperties}>
    <p className="fr-eyebrow">{t.label} · Proposed research</p><h3>{t.question}</h3><p>{t.prototype}</p>
    <div className="fr-phases" role="group" aria-label="Experiment phase">{phases.map((item,i)=><button key={item.id} type="button" aria-pressed={phase===i} onClick={()=>{setPhase(i);setCopied("");}}><span>0{i+1}</span>{item.label}</button>)}</div>
    <div className="fr-phase-info" aria-live="polite"><strong>{p.label} · {c.label}</strong><p>{p.description} {c.scope}</p></div>
    <div className="fr-eval"><div><h4>Evaluation criteria</h4><ul>{t.metrics.map(m=><li key={m}>{m}</li>)}</ul></div><div><h4>Safety boundary</h4><p>{t.risks}</p></div></div><Link className="fr-link" href={t.href}>Explore related technology ↗</Link>
   </div>
  </div>
  <details className="fr-brief"><summary>View experiment brief</summary><pre>{outline}</pre></details>
  <div className="fr-actions"><button type="button" className="bf-s-primary" onClick={copy}>Copy experiment brief <span aria-hidden="true">↗</span></button><button type="button" className="fr-reset" onClick={reset}>Reset workbench</button><span role="status">{copied}</span></div>
 </FrontierSection>;
}
