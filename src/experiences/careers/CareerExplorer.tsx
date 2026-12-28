"use client";
import {useState,type CSSProperties} from "react";
import Image from "next/image";
import Link from "next/link";
import {disciplines,stages,preparationPlan,planText,type CareerStage} from "./paths";
export default function CareerExplorer(){
 const [active,setActive]=useState(disciplines[0].id),[stage,setStage]=useState<CareerStage>(stages[0]);
 const plan=preparationPlan(active,stage)!;
 const {discipline:d,step}=plan;
 function download(){const content=planText(active,stage);if(!content)return;const url=URL.createObjectURL(new Blob([content],{type:"text/plain;charset=utf-8"}));const anchor=document.createElement("a");anchor.href=url;anchor.download="bitforge-"+active+"-"+stage.toLowerCase().replace(/ /g,"-")+"-preparation.txt";document.body.appendChild(anchor);anchor.click();anchor.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);}
 return <section className="cr-wrap cr-explorer" id="pathways" aria-labelledby="cr-explorer-title">
 <div className="cr-section-head"><div><p className="cr-kicker">Career pathway explorer</p><h2 id="cr-explorer-title">Find your direction.</h2></div><p>Choose an engineering discipline and where you are in your career. Explore a self-guided project and the skills you could develop next.</p></div>
 <div className="cr-explorer-grid">
  <div className="cr-disciplines" role="group" aria-label="Choose a discipline">{disciplines.map(x=><button type="button" key={x.id} aria-pressed={active===x.id} onClick={()=>setActive(x.id)} style={{"--cr-track":x.color} as CSSProperties}><span className="cr-track-dot" aria-hidden="true"/><strong>{x.title}</strong><span aria-hidden="true">↗</span></button>)}</div>
  <div className="cr-plan" style={{"--cr-track":d.color} as CSSProperties}>
   <div className="cr-plan-head"><div><p className="cr-kicker">Explore {d.title.toLowerCase()}</p><h3>{d.tagline}</h3></div><Image src={d.image} alt="" width={420} height={240} unoptimized/></div>
   <div className="cr-plan-body"><p className="cr-field-label">Your career stage</p><div className="cr-stages" role="group" aria-label="Choose your career stage">{stages.map(s=><button type="button" key={s} aria-pressed={stage===s} onClick={()=>setStage(s)}>{s}</button>)}</div>
   <div className="cr-plan-results" aria-live="polite"><div className="cr-skills">{d.skills.map(s=><span key={s}>{s}</span>)}</div><p className="cr-kicker">Suggested portfolio project</p><h3 className="cr-project-title">{step.project}</h3><p>{step.focus}</p><div className="cr-evidence"><h4>Evidence to prepare</h4><p>{step.deliverable}</p></div></div>
   <div className="cr-plan-actions"><button type="button" className="cr-primary" onClick={download}>Download preparation plan ↓</button><Link className="cr-link" href={d.related}>Explore the discipline ↗</Link><Link className="cr-link" href={plan.learning}>{stage==="Starting out"?"Explore internship":"Explore learning programs"} ↗</Link></div>
   <p className="cr-note">Independent preparation guidance, not an approved training programme, application or job offer. Selections stay in this browser.</p></div>
  </div>
 </div>
 </section>;
}
