"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type CSSProperties } from "react";
import Inquiry from "@/features/contact/Inquiry";
import type { Catalogue, ProductId } from "./catalog";

type Module = Catalogue["modules"][number];
type Icon = ProductId | Catalogue["connections"][number]["id"];
const paths: Record<Icon,string> = {
  bitcore:"M20 2 36 11V29L20 38 4 29V11Z M4 11 20 20 36 11 M20 20V38 M12 6.5 28 15.5V24",
  bitcloud:"M11 32a8.5 8.5 0 0 1-1-17A11.5 11.5 0 0 1 32 17a7.6 7.6 0 0 1-1 15Z M10 15q4 0 6 3 M14 26h12",
  bitai:"M18 4Q18 19 3 20Q18 21 18 36Q19 21 33 20Q19 19 18 4Z M31 3v10 M26 8h10 M31 29v7 M27.5 32.5h7",
  bitflow:"M8 11a4 4 0 1 1 .01 0M32 37a4 4 0 1 1 .01 0M12 7H26a6.5 6.5 0 0 1 0 13H14a6.5 6.5 0 0 0 0 13H28 M19 3l4 4-4 4",
  bitvault:"M20 3 35 9V18Q35 30 20 37Q5 30 5 18V9Z M20 22a4 4 0 1 1 .01 0 M20 22v5",
  "enterprise-dashboard":"M4 5H36V30H4Z M20 30V36 M12 36H28 M11 23V17 M17 23V11 M23 23V19 M29 23V14",
  integrations:"M12 4v7M22 4v7M7 11H27V14A10 10 0 0 1 7 14Z M17 24V28Q17 35 24 35H31V26 M27 26H35V19H27Z",
};
function Mark({id}:{id:Icon}) {
  return <svg width="40" height="40" viewBox="0 0 40 40" aria-hidden="true" fill="none"
    stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d={paths[id]}/></svg>;
}
const tone = (colour:string)=>({"--tone":colour} as CSSProperties);
const cases = ["Branch outage","Cloud cost spike"] as const;

function Stack({modules}:{modules:Module[]}) {
  const [run,replay] = useState(0);
  return <div className="bf-s-art suite-stack"
    onPointerEnter={event=>{if(event.pointerType==="mouse") replay(v=>v+1);}}
    onPointerDown={()=>replay(v=>v+1)}>
    <Image priority unoptimized src="/products/stack.webp" alt="" width={1536} height={1024}/>
    <svg key={run} className="suite-beams" viewBox="0 0 1536 1024" fill="none" aria-hidden="true">
      {[530,765,1004].map((x,i)=><path key={x} pathLength="100" d={"M"+x+" 825V274"} style={{animationDelay:i*.23+"s"}}/>)}
    </svg>
    {modules.map((item,i)=>
      <Link key={item.id} prefetch={false} href={item.path} className="suite-layer" data-side={i%2?"right":"left"}
        style={{...tone(item.colour),top:(21+15.5*i)+"%"}}>
        {item.title}<span aria-hidden="true">↗</span>
      </Link>)}
  </div>;
}

function Signals({product,scenario}:{product:Module;scenario:number}) {
  const labels = product.examples[scenario].labels;
  if(product.id==="bitcloud" && scenario===1) {
    return <div className="suite-bars">
      {labels.slice(0,2).map((label,i)=><div key={label}>
        <span>{label}</span><i aria-hidden="true" style={{width:i?"100%":"50%"}}/>
      </div>)}
      <strong>{labels[2]}</strong>
    </div>;
  }
  // Each set of nodes illustrates one of the example's handoffs or readings.
  const symbols = {
    bitcore:["integrations","bitcore",scenario?"enterprise-dashboard":"bitcloud"],
    bitcloud:["bitcloud","bitcloud","bitcloud"],
    bitai:["enterprise-dashboard","bitai","bitcore"],
    bitflow:["bitvault","bitflow","enterprise-dashboard"],
    bitvault:["bitvault","bitvault","bitvault"],
  } satisfies Record<ProductId,Icon[]>;
  return <div className="suite-signals" data-product={product.id}>
    {labels.map((label,i)=><div key={label}>
      <span><Mark id={symbols[product.id][i]}/></span>{label}
    </div>)}
  </div>;
}

export default function ProductExplorer({modules,connections}:Catalogue) {
  const [scenario,setScenario] = useState(0);
  const [index,setIndex] = useState(0);
  const [topic,setTopic] = useState("Products");
  const item = modules[index];
  const step = item.examples[scenario];
  const end = index===modules.length-1;
  return <div className="bf-services bf-suite">
    <section className="bf-s-hero" aria-labelledby="suite-title">
      <div className="bf-s-hero-inner">
        <div className="bf-s-copy">
          <div className="bf-s-crumbs" role="navigation" aria-label="Breadcrumb">
            <Link href="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">Products</span>
          </div>
          <h1 id="suite-title">Product <em>ecosystem.</em></h1>
          <p>Explore five product concepts designed to help IT teams trace faults, coordinate repairs and protect records.</p>
          <div className="bf-s-actions">
            <a className="bf-s-primary" href="#explorer">Explore products <span aria-hidden="true">↓</span></a>
            <a className="bf-s-secondary" href="#project">Talk to us <span aria-hidden="true">↗</span></a>
          </div>
        </div>
        <Stack modules={modules}/>
      </div>
    </section>
    <section className="bf-s-block" id="explorer" aria-labelledby="suite-explore">
      <p className="bf-s-label">Interactive preview</p>
      <div className="suite-heading">
        <h2 id="suite-explore">How the products work together</h2>
        <div className="suite-cases" role="group" aria-label="Example scenario">
          {cases.map((name,i)=><button key={name} type="button" aria-pressed={scenario===i} aria-controls="suite-view"
            onClick={()=>setScenario(i)}>{name}</button>)}
        </div>
      </div>
      <div className="suite-layout">
        <div className="suite-list" role="group" aria-label="Product concepts">
          {modules.map((m,i)=><button key={m.id} type="button" aria-pressed={index===i} aria-controls="suite-view"
            style={tone(m.colour)} onClick={()=>setIndex(i)}>
            <Mark id={m.id}/><span>{m.title}<small>{m.role}</small></span><span aria-hidden="true">→</span>
          </button>)}
        </div>
        <div id="suite-view" className="suite-view" style={tone(item.colour)}>
          <div aria-live="polite" aria-atomic="true">
            <div className="suite-meta"><strong>{item.title}</strong><span>{cases[scenario]} · {index+1} / {modules.length}</span></div>
            <div className="suite-graphic" key={item.id+scenario}><Signals product={item} scenario={scenario}/></div>
            <h3>{step.heading}</h3>
            <p>{step.explanation}</p>
          </div>
          <div className="suite-controls">
            <Link className="bf-s-secondary" href={item.path} prefetch={false}>Explore {item.title} <span aria-hidden="true">↗</span></Link>
            <div>
              <button type="button" aria-label="Previous step" disabled={!index} onClick={()=>setIndex(index-1)}>←</button>
              <button type="button" onClick={()=>setIndex(end?0:index+1)}>{end?"Replay ↻":"Next step →"}</button>
            </div>
          </div>
        </div>
      </div>
      <p className="suite-note">These examples use fictional data. Product features and release dates have yet to be confirmed.</p>
    </section>
    <section className="bf-s-block" aria-labelledby="suite-connections">
      <p className="bf-s-label">Dashboard &amp; integrations</p>
      <h2 id="suite-connections">Where your tools connect</h2>
      <div className="bf-s-cards">
        {connections.map(c=><Link key={c.id} href={c.path} prefetch={false} style={tone(c.colour)}>
          <div className="bf-s-symbols"><Mark id={c.id}/><span aria-hidden="true">↗</span></div>
          <h3>{c.title}</h3><p>{c.copy}</p>
        </Link>)}
      </div>
    </section>
    <section className="bf-s-block bf-s-split bf-s-project" id="project" aria-labelledby="suite-contact">
      <div>
        <p className="bf-s-label">Talk to the team</p>
        <h2 id="suite-contact">What would you like to connect?</h2>
        <p>Tell us about the tools you use and the task you want to simplify. Please leave out passwords, private records and access keys.</p>
        <a className="bf-s-secondary" href="mailto:info@bitforge.com">info@bitforge.com <span aria-hidden="true">↗</span></a>
      </div>
      <div>
        <label className="suite-topic">Product area
          <select value={topic} onChange={event=>setTopic(event.target.value)}>
            <option value="Products">Help me choose</option>
            {[...modules,...connections].map(m=><option key={m.id}>{m.title}</option>)}
          </select>
        </label>
        <Inquiry category={topic}/>
      </div>
    </section>
  </div>;
}
