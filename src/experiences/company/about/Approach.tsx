"use client";
import {useState,type CSSProperties} from "react";
import {stages} from "./stages";
export default function Approach(){
 const [index,setIndex]=useState(0);
 const stage=stages[index];
 return <section className="about-section about-approach" id="approach" aria-labelledby="about-approach-heading">
  <div className="about-heading"><div><p className="about-label">How we approach engineering</p><h2 id="about-approach-heading">From idea to<br/>lasting impact.</h2></div><p>A proposed delivery approach that treats discovery, design, implementation and operation as one continuous responsibility.</p></div>
  <div className="about-stage-buttons" role="group" aria-label="Delivery stage">{stages.map((s,i)=><button type="button" key={s.name} onClick={()=>setIndex(i)} aria-pressed={index===i} aria-controls="about-stage-panel" style={{"--stage-accent":s.accent} as CSSProperties}><span className="about-stage-dot" aria-hidden="true"/>{s.name}<span aria-hidden="true">↗</span></button>)}</div>
  <div className="about-stage-panel" id="about-stage-panel" aria-live="polite" style={{"--stage-accent":stage.accent} as CSSProperties}>
   <div><p className="about-label">{stage.name}</p><h3>{stage.title}</h3><p>{stage.description}</p></div>
   <div className="about-stage-outputs"><h4>Expected deliverables</h4><ul>{stage.outputs.map(output=><li key={output}>{output}</li>)}</ul></div>
  </div>
 </section>;
}
