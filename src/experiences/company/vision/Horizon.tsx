"use client";
import {useState,type CSSProperties} from "react";
import Link from "next/link";
import {horizons} from "./horizons";
export default function Horizon(){
 const [active,setActive]=useState(0);
 const h=horizons[active];
 return <section id="horizon" className="mv-section mv-horizon" aria-labelledby="mv-horizon-title">
  <div className="mv-heading"><div><p className="mv-label">A decade of direction</p><h2 id="mv-horizon-title">From today<br/>to tomorrow.</h2></div><p>Explore three planning horizons. These are aspirations for BiTFORGE’s development, not promised delivery dates or completed milestones.</p></div>
  <div className="mv-horizon-controls" role="group" aria-label="Vision planning horizon">{horizons.map((item,i)=><button type="button" key={item.id} aria-pressed={active===i} aria-controls="mv-horizon-panel" onClick={()=>setActive(i)} style={{"--horizon-color":item.color} as CSSProperties}><span className="mv-horizon-point" aria-hidden="true"/><span>{item.time}</span><span aria-hidden="true">↗</span></button>)}</div>
  <div className="mv-horizon-panel" id="mv-horizon-panel" style={{"--horizon-color":h.color} as CSSProperties} aria-live="polite">
   <div><p className="mv-label">{h.time}</p><h3>{h.title}</h3><p>{h.description}</p></div>
   <div className="mv-priorities"><h4>Priorities</h4><ul>{h.priorities.map(p=><li key={p}>{p}</li>)}</ul><Link href={h.href} className="mv-link">{h.link} <span aria-hidden="true">↗</span></Link></div>
  </div>
 </section>;
}
