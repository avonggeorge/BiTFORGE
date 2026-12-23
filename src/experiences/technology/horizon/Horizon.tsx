"use client";
import {useState} from "react";
import {visions,type Topic} from "./visions";
import "./horizon.css";

export function Horizon({topic}:{topic:Topic}){
 const [selected,setSelected]=useState(0);
 const vision=visions[topic];
 const scenario=vision.scenarios[selected];
 return <section id="horizon" className="bf-s-block horizon" aria-labelledby="horizon-title">
   <div className="horizon-head"><p className="bf-s-label">Technology horizon · 2036</p><span>Exploratory concept</span></div>
   <h2 id="horizon-title">{vision.headline}</h2><p className="horizon-intro">{vision.intro}</p>
   <div className="horizon-scenarios" role="group" aria-label="Future application">
     {vision.scenarios.map((s,i)=><button key={s.title} aria-pressed={selected===i} onClick={()=>setSelected(i)}><small>{s.domain}</small><strong>{s.title}</strong><span aria-hidden="true">↗</span></button>)}
   </div>
   <div className="horizon-detail" aria-live="polite" aria-atomic="true">
     <div className="horizon-story"><p className="bf-s-label">{scenario.domain}</p><h3>{scenario.title}</h3><p>{scenario.story}</p></div>
     <div className="horizon-system"><h3>Conceptual workflow</h3><ol>{scenario.stages.map(stage=><li key={stage}><span aria-hidden="true"/>{stage}</li>)}</ol><p><strong>Engineering consideration</strong>{scenario.constraint}</p></div>
   </div>
   <p className="horizon-disclaimer">A possible direction for 2036. These scenarios are illustrative, not forecasts, existing BiTFORGE products or claims of deployed capabilities.</p>
 </section>;
}
