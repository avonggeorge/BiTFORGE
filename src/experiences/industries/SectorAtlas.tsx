"use client";

import Link from "next/link";
import { useState, type CSSProperties } from "react";
import { sectors } from "./sectors";

export default function SectorAtlas() {
  const [selected, setSelected] = useState(0);
  const sector = sectors[selected];
  return <section id="sectors" className="bf-s-block industry-atlas" aria-labelledby="industry-atlas-title">
    <div className="industry-atlas-head">
      <div>
        <p className="bf-s-label">Industry outlook · 2036</p>
        <h2 id="industry-atlas-title">Eight sectors. New possibilities.</h2>
      </div>
      <p>Select a sector to explore a possible future workflow, its enabling technologies and the safeguards needed to make it work.</p>
    </div>
    <div className="industry-explorer">
      <div id="industry-choices" className="industry-sector-list" role="group" aria-label="Choose an industry">
        {sectors.map((item,index)=><div className="industry-sector" key={item.slug} style={{"--sector-tone":item.tone} as CSSProperties} data-active={selected===index}>
          <button type="button" aria-pressed={selected===index} aria-controls="industry-detail" onClick={event=>{setSelected(index); if(event.detail>0 && window.matchMedia("(max-width: 820px)").matches) document.getElementById("industry-detail")?.scrollIntoView({block:"start"});}}>
            <span className="industry-dot" aria-hidden="true"/>
            <strong>{item.title}</strong>
            <span className="industry-select-arrow" aria-hidden="true">→</span>
            <small>{item.headline}</small>
          </button>
          <Link className="industry-sector-link" href={"/industries/"+item.slug} aria-label={"Explore "+item.title}>Explore <span aria-hidden="true">↗</span></Link>
        </div>)}
      </div>
      <div className="industry-detail" id="industry-detail" aria-live="polite" aria-atomic="true" style={{"--sector-tone":sector.tone} as CSSProperties}>
        <div className="industry-detail-content" key={sector.slug}>
          <a href="#industry-choices" className="industry-back">↑ Choose another industry</a>
          <p className="bf-s-label">{sector.title} · future concept</p>
          <h3>{sector.headline}</h3>
          <p>{sector.description}</p>
          <h4>How it could work</h4>
          <ol className="industry-steps">
            {sector.steps.map((step,i)=><li key={step}><span aria-hidden="true">{String(i+1).padStart(2,"0")}</span>{step}</li>)}
          </ol>
          <div className="industry-safeguard"><h4>Essential safeguards</h4><p>{sector.safeguard}</p></div>
          <h4>Enabling technologies</h4>
          <div className="industry-tech-links">{sector.technologies.map(tech=><Link key={tech.slug} href={"/technology/"+tech.slug}>{tech.title} <span aria-hidden="true">↗</span></Link>)}</div>
          <Link className="industry-detail-cta" href={"/industries/"+sector.slug}>Explore {sector.title} <span aria-hidden="true">→</span></Link>
        </div>
      </div>
    </div>
    <p className="industry-note">Illustrative 2036 scenarios, not forecasts or claims of deployed BiTFORGE systems.</p>
  </section>;
}
