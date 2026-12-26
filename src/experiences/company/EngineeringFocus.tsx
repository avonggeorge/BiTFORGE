"use client";
import {useState,type CSSProperties} from "react";
import Link from "next/link";
import {disciplines} from "./company";
export default function EngineeringFocus(){
 const [active,setActive]=useState(0);
 const d=disciplines[active];
 return <section className="company-block company-focus" id="engineering" aria-labelledby="company-focus-title">
  <div className="company-section-head"><div><p className="company-kicker">Engineering philosophy</p><h2 id="company-focus-title">One vision.<br/>Three disciplines.</h2></div><p>Connectivity, software and operations are inseparable parts of a durable technology ecosystem. Explore how each contributes.</p></div>
  <div className="company-focus-grid">
   <div className="company-focus-options" role="group" aria-label="Engineering discipline">{disciplines.map((v,i)=><button type="button" key={v.id} aria-pressed={active===i} onClick={()=>setActive(i)} style={{"--focus-color":v.color} as CSSProperties}><span className="company-focus-mark" aria-hidden="true"/><span><strong>{v.title}</strong><small>{v.subtitle}</small></span><span aria-hidden="true" className="company-focus-arrow">→</span></button>)}</div>
   <div className="company-focus-detail" style={{"--focus-color":d.color} as CSSProperties}>
    <div className="company-focus-copy" aria-live="polite"><p className="company-kicker">{d.subtitle}</p><h3>{d.outcome}</h3><p>{d.intro}</p><ul>{d.activities.map(a=><li key={a}>{a}</li>)}</ul></div>
    <Link href={d.href} className="company-text-link">{d.link}<span aria-hidden="true">↗</span></Link>
   </div>
  </div>
 </section>;
}
