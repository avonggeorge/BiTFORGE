"use client";
import {useRef,useState,type CSSProperties} from "react";
import Link from "next/link";
import {partnerships,makeBrief} from "./partners";
export default function PartnershipExplorer(){
 const [active,setActive]=useState(0);
 const [status,setStatus]=useState("");
 const briefRef=useRef<HTMLTextAreaElement>(null);
 const partner=partnerships[active];
 const brief=makeBrief(partner);
 const copy=async()=>{
  try{await navigator.clipboard.writeText(brief);setStatus("Inquiry outline copied. Complete it in the partnership inquiry form.");}
  catch{briefRef.current?.focus();briefRef.current?.select();setStatus("Select and copy the outline manually.");}
 };
 return <section className="partner-section partner-explorer" id="opportunities" aria-labelledby="partner-explorer-title">
  <div className="partner-heading"><div><p className="partner-label">Collaboration opportunities</p><h2 id="partner-explorer-title">Find a shared direction.</h2></div><p>Choose a partnership category to explore potential opportunities, discussion priorities and an inquiry outline.</p></div>
  <div role="group" aria-label="Partnership category" className="partner-options">
   {partnerships.map((p,i)=><button key={p.id} type="button" aria-pressed={active===i} aria-controls="partner-panel" onClick={()=>{setActive(i);setStatus("");}} style={{"--partner-color":p.color} as CSSProperties}><span className="partner-dot" aria-hidden="true"/><strong>{p.name}</strong><span aria-hidden="true">↗</span></button>)}
  </div>
  <div className="partner-panel" id="partner-panel" style={{"--partner-color":partner.color} as CSSProperties}>
   <div className="partner-detail" aria-live="polite"><p className="partner-label">{partner.name}</p><h3>{partner.title}</h3><p>{partner.summary}</p><h4>Potential opportunities</h4><ul>{partner.opportunities.map(v=><li key={v}>{v}</li>)}</ul><h4>What to discuss</h4><p>{partner.focus}</p><Link className="partner-link" href={partner.href}>{partner.link} ↗</Link></div>
   <div className="partner-brief"><h4>Prepare a partnership inquiry</h4><p>Copy this outline, then fill in your details in the existing inquiry form.</p><label htmlFor="partner-outline">Inquiry outline</label><textarea id="partner-outline" ref={briefRef} value={brief} rows={8} readOnly/><div className="partner-brief-actions"><button type="button" onClick={copy}>Copy outline</button><Link className="partner-link" href="/contact/partnership-inquiry">Open inquiry form ↗</Link></div><p className="partner-status" role="status">{status}</p></div>
  </div>
 </section>;
}
