"use client";
import {useState,type CSSProperties} from "react";
import {responsibilities} from "./model";
export default function LeadershipModel(){
 const [active,setActive]=useState(0);
 const item=responsibilities[active];
 return <section id="leadership-model" className="lead-section lead-model" aria-labelledby="lead-model-title">
  <div className="lead-heading"><div><p className="lead-label">Proposed leadership model</p><h2 id="lead-model-title">One direction.<br/>Shared responsibility.</h2></div><p>Explore the functions that could guide BiTFORGE as it grows. These are proposed areas of responsibility, not appointed executive positions or current departments.</p></div>
  <div className="lead-model-grid">
   <div className="lead-map">
    <div className="lead-map-root"><strong>BiTFORGE</strong><span>Company direction</span></div>
    <div className="lead-map-branches" role="group" aria-label="Leadership responsibility area">
     {responsibilities.map((r,i)=><button key={r.id} type="button" aria-pressed={i===active} aria-controls="lead-detail" onClick={()=>setActive(i)} style={{"--role-color":r.color} as CSSProperties}><span className="lead-map-dot" aria-hidden="true"/><span><strong>{r.name}</strong><small>{r.short}</small></span><span className="lead-map-arrow" aria-hidden="true">↗</span></button>)}
    </div>
   </div>
   <div className="lead-detail" id="lead-detail" aria-live="polite" style={{"--role-color":item.color} as CSSProperties}><p className="lead-label">{item.name}</p><h3>{item.heading}</h3><p>{item.description}</p><div className="lead-accountabilities"><h4>Proposed accountabilities</h4><ul>{item.accountabilities.map(a=><li key={a}>{a}</li>)}</ul></div></div>
  </div>
 </section>;
}
