"use client";
import {useState,type CSSProperties} from "react";
import Link from "next/link";
import PresenceGlobe from "./PresenceGlobe";
import {regions} from "./presence";
export default function PresenceExplorer(){
 const [active,setActive]=useState(0);
 const [paused,setPaused]=useState(false);
 const selected=regions[active];
 return <section className="presence-hero" aria-labelledby="presence-title">
 <div className="presence-hero-inner">
  <div className="presence-copy">
   <nav className="bf-s-crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><Link href="/company">Company</Link><span aria-hidden="true">/</span><span aria-current="page">Global presence</span></nav>
   <p className="presence-label">Global presence</p><h1 id="presence-title">Building locally.<em>Thinking globally.</em></h1>
   <p className="presence-lead">From Nigeria to a world of possibilities. We envision technology and engineering collaboration that transcend borders while respecting local needs.</p>
   <div className="presence-actions"><a className="bf-s-primary" href="#regions">Explore the global vision <span aria-hidden="true">↓</span></a><Link className="presence-link" href="/contact/contact-us">Discuss your project ↗</Link></div>
  </div>
  <div className="presence-visual-column"><figure className="presence-figure" style={{"--region-color":selected.color} as CSSProperties}>
   <div className="presence-view-head"><span><i aria-hidden="true"/> {selected.name} perspective</span><button type="button" aria-pressed={paused} onClick={()=>setPaused(v=>!v)}>{paused?"Resume motion":"Pause motion"}</button></div>
   <PresenceGlobe region={selected} paused={paused}/>
   <figcaption><span><i className="presence-origin-dot"/> Nigeria · starting point</span><span><i className="presence-future-dot"/> Illustrative future connections, not live coverage</span></figcaption>
  </figure>
  <div className="presence-options" role="group" aria-label="Regional perspectives">{regions.map((region,i)=><button type="button" key={region.id} aria-pressed={active===i} aria-controls="presence-detail" onClick={()=>setActive(i)} style={{"--region-color":region.color} as CSSProperties}><i aria-hidden="true"/><span>{region.name}</span><span aria-hidden="true">↗</span></button>)}</div>
 </div>
 </div>
 <div id="regions" className="presence-regions">
  <div className="presence-region-head"><div><p className="presence-label">2036 vision</p><h2>Explore potential collaboration.</h2></div><p>Choose a region beside the globe to explore possible engineering opportunities. Reference cities are illustrative, not office addresses.</p></div>

  <div id="presence-detail" className="presence-detail" style={{"--region-color":selected.color} as CSSProperties} aria-live="polite">
   <div><p className="presence-label">{selected.status} · {selected.city}</p><h3>{selected.title}</h3><p>{selected.description}</p><Link className="presence-link" href={selected.href}>{selected.link} ↗</Link></div>
   <div><h4>Potential priorities</h4><ul>{selected.priorities.map(p=><li key={p}>{p}</li>)}</ul><button className="presence-locate" type="button" onClick={()=>document.querySelector(".presence-figure")?.scrollIntoView({block:"center",behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"})}>View selected region on globe ↑</button></div>
  </div>
 </div>
 </section>;
}
