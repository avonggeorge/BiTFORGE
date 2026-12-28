"use client";
import {useEffect,useRef,useState} from "react";
import Link from "next/link";
import {sections,guides,searchGuides,presets,exampleBody,simulateContact,responses,type GuideId,type Condition} from "./reference";
function Copy({value}:{value:string}){
 const [state,setState]=useState("Copy");
 async function copy(){try{await navigator.clipboard.writeText(value);setState("Copied");}catch{setState("Copy unavailable — select text");}}
 useEffect(()=>{setState("Copy");},[value]);
 return <button type="button" className="doc-copy" onClick={copy} aria-live="polite">{state}</button>;
}
function Code({value,language}:{value:string;language:string}){return <div className="doc-code"><div><span>{language}</span><Copy value={value}/></div><pre tabIndex={0}><code>{value}</code></pre></div>;}
function Playground(){
 const [endpoint,setEndpoint]=useState<"health"|"contact">("health");
 const [raw,setRaw]=useState(exampleBody);
 const [condition,setCondition]=useState<Condition>("normal");
 const [result,setResult]=useState<{status:number;body:string;source:string}|null>(null);
 const [error,setError]=useState("");
 const [pending,setPending]=useState(false);
 const running=useRef<AbortController|null>(null);
 useEffect(()=>()=>running.current?.abort(),[]);
 function reset(){running.current?.abort();running.current=null;setPending(false);setResult(null);setError("");}
 async function run(){
  reset();
  if(endpoint==="contact"){const r=simulateContact(raw,condition);setResult({status:r.status,body:JSON.stringify(r.body,null,2),source:"Local simulation · not submitted"});return;}
  const controller=new AbortController();running.current=controller;setPending(true);
  const timeout=window.setTimeout(()=>controller.abort(),8000);
  try{
   const r=await fetch("/api/health",{cache:"no-store",signal:controller.signal});
   const body=await r.text();let display=body;
   try{display=JSON.stringify(JSON.parse(body),null,2);}catch{}
   if(running.current===controller)setResult({status:r.status,body:display.slice(0,12000),source:"Live response · same-origin GET"});
  }catch{if(running.current===controller)setError("The health request failed or timed out. Try again after checking the server.");}
  finally{window.clearTimeout(timeout);if(running.current===controller){setPending(false);running.current=null;}}
 }
 return <section id="api-playground" className="doc-section doc-playground" aria-labelledby="playground-title">
 <div className="doc-section-head"><div><p className="doc-kicker">Interactive API reference</p><h2 id="playground-title">From request to response.</h2></div><p>Run the actual read-only health endpoint, or experiment with inquiry requests locally without writing to the database.</p></div>
 <div className="doc-console">
 <div className="doc-endpoints" role="group" aria-label="Select API endpoint">
 <button type="button" aria-pressed={endpoint==="health"} onClick={()=>{reset();setEndpoint("health");}}><span className="doc-method get">GET</span><code>/api/health</code><span>Live</span></button>
 <button type="button" aria-pressed={endpoint==="contact"} onClick={()=>{reset();setEndpoint("contact");}}><span className="doc-method post">POST</span><code>/api/v1/contact</code><span>Simulation</span></button>
 </div>
 <div className="doc-console-grid">
 <div className="doc-request"><h3>Request</h3><p className="doc-mode">{endpoint==="health"?"Live · GET only, no request body":"Local simulation · no network request or database write"}</p>
 {endpoint==="contact"?<>
 <div className="doc-presets" role="group" aria-label="Request presets">{presets.map(p=><button type="button" key={p.id} onClick={()=>{reset();setRaw(p.body);setCondition(p.condition);}}>{p.label}</button>)}</div>
 <label htmlFor="doc-condition">Simulated condition</label><select id="doc-condition" value={condition} onChange={e=>{reset();setCondition(e.target.value as Condition);}}><option value="normal">Normal processing</option><option value="limited">Rate limit denied</option><option value="unavailable">Persistence unavailable</option></select>
 <label htmlFor="doc-payload">JSON body (use fictional data only)</label><textarea id="doc-payload" value={raw} spellCheck={false} onChange={e=>{reset();setRaw(e.target.value);}} rows={8} maxLength={20000}/><p className="doc-count">{raw.length.toLocaleString("en-US")} / 12,000 raw string units allowed by handler</p></>:<Code value={"GET /api/health\nAccept: application/json"} language="http"/>}
 <button type="button" className="doc-run bf-s-primary" disabled={pending} onClick={run}>{pending?"Checking…":endpoint==="health"?"Run health check →":"Simulate request →"}</button>
 </div>
 <div className="doc-response"><h3>Response</h3><div className="doc-result" aria-live="polite" aria-busy={pending}>{result?<><div className="doc-result-top"><span className={result.status<300?"doc-good":"doc-warn"}>HTTP {result.status}</span><span>{result.source}</span></div><pre tabIndex={0}><code>{result.body}</code></pre><Copy value={result.body}/></>:error?<p role="alert">{error}</p>:<p>{pending?"Waiting for the server…":"Run a request to inspect its status and JSON response."}</p>}</div>
 <h4>{endpoint==="health"?"Expected handler response":"Documented response codes"}</h4>{endpoint==="health"?<p className="doc-response-note"><code>200</code> — basic route responsiveness. This does not establish dependency readiness.</p>:<dl className="doc-status-list">{responses.map(r=><div key={r.status}><dt>{r.status}</dt><dd>{r.meaning}</dd></div>)}</dl>}
 </div></div></div></section>;
}
export default function Documentation(){
 const [query,setQuery]=useState("");
 const [selected,setSelected]=useState<GuideId>("quickstart");
 const guide=guides.find(g=>g.id===selected)??guides[0];
 const matches=searchGuides(query);
 useEffect(()=>{function read(){const id=window.location.hash.slice(1);const found=guides.find(g=>g.id===id);if(found){setSelected(found.id);requestAnimationFrame(()=>document.getElementById("doc-reader")?.scrollIntoView({block:"start"}));}}read();window.addEventListener("hashchange",read);return()=>window.removeEventListener("hashchange",read);},[]);
 function choose(id:GuideId){setSelected(id);window.history.replaceState(null,"","#"+id);if(window.matchMedia("(max-width:680px)").matches)requestAnimationFrame(()=>document.getElementById("doc-reader")?.scrollIntoView({block:"start"}));}
 return <>
 <section id="guide-library" className="doc-section doc-library" aria-labelledby="library-title">
 <div className="doc-section-head"><div><p className="doc-kicker">Developer guides</p><h2 id="library-title">Build with clarity.</h2></div><p>Reference the current platform, learn its boundaries and prepare an integration deliberately.</p></div>
 <div className="doc-workspace"><aside className="doc-sidebar" aria-label="Documentation guide navigation"><label htmlFor="doc-search">Search documentation</label><div className="doc-search-wrap"><span aria-hidden="true">⌕</span><input id="doc-search" type="search" placeholder="Search guides, APIs…" value={query} onChange={e=>setQuery(e.target.value)}/></div><p className="doc-search-count" aria-live="polite">{matches.length} {matches.length===1?"guide":"guides"} found</p>
 {sections.map(s=>{const items=s.items.filter(g=>matches.some(m=>m.id===g.id));return items.length>0?<div key={s.label} className="doc-nav-group"><h3>{s.label}</h3>{items.map(g=><button key={g.id} type="button" aria-current={selected===g.id?"page":undefined} aria-controls="doc-reader" onClick={()=>choose(g.id)}>{g.title}<span aria-hidden="true">→</span></button>)}</div>:null;})}
 {matches.length===0&&<p>No guides match your search. Try a broader term.</p>}
 </aside><article id="doc-reader" className="doc-reader" aria-labelledby="doc-guide-title"><p className="doc-kicker">Platform reference</p><h3 id="doc-guide-title">{guide.title}</h3><p className="doc-guide-description">{guide.description}</p><ol className="doc-steps">{guide.steps.map(s=><li key={s.title}><h4>{s.title}</h4><p>{s.body}</p></li>)}</ol><Code value={guide.code} language={guide.language}/><div className="doc-reader-links"><Link href={guide.related}>{guide.relatedLabel} ↗</Link>{(guide.id==="health"||guide.id==="contact")&&<a href="#api-playground">Open API playground ↓</a>}</div></article></div></section>
 <Playground/>
 </>;
}
