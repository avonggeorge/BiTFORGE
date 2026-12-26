"use client";
import {useState,type CSSProperties} from "react";
import {values} from "./values";
export default function ValuesExplorer(){
 const [active,setActive]=useState(0);
 const value=values[active];
 return <section id="principles" className="val-section val-principles" aria-labelledby="val-principles-title">
  <div className="val-heading"><div><p className="val-label">Our six core values</p><h2 id="val-principles-title">Principles in practice.</h2></div><p>Choose a principle to explore a practical engineering scenario and how it might guide our response.</p></div>
  <div className="val-explorer">
   <div className="val-options" role="group" aria-label="Choose an engineering value">
    {values.map((v,i)=><button type="button" key={v.id} onClick={()=>setActive(i)} aria-pressed={i===active} aria-controls="val-panel" style={{"--value-color":v.color} as CSSProperties}><span className="val-dot" aria-hidden="true"/><span><strong>{v.name}</strong><small>{v.statement}</small></span><span aria-hidden="true" className="val-arrow">↗</span></button>)}
   </div>
   <div className="val-panel" id="val-panel" aria-live="polite" style={{"--value-color":value.color} as CSSProperties}>
    <div className="val-panel-intro"><p className="val-label">{value.name}</p><h3>{value.statement}</h3><p>{value.description}</p></div>
    <div className="val-practice"><h4>In practice</h4><p>{value.practice}</p></div>
    <div className="val-scenario"><p className="val-label">Illustrative scenario</p><h4>{value.scenario}</h4><div><p className="val-label">Value-led response</p><p>{value.decision}</p></div><p className="val-why">{value.why}</p></div>
   </div>
  </div>
 </section>;
}
