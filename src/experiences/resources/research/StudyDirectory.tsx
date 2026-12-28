"use client";
import {useState,type CSSProperties} from "react";
import Image from "next/image";
import Link from "next/link";
import {researchPath,searchStudies,studies} from "./studies";
export default function StudyDirectory(){
 const [query,setQuery]=useState(""),[topic,setTopic]=useState("All studies");
 const result=searchStudies(query).filter(s=>topic==="All studies"||s.topic===topic);
 const clear=()=>{setQuery("");setTopic("All studies");};
 return <section id="studies" className="rs-section" aria-labelledby="rs-studies-title"><div className="rs-section-head"><div><p className="rs-kicker">Experimental studies</p><h2 id="rs-studies-title">Questions worth testing.</h2></div><p>Three self-contained technical investigations with executable models, documented assumptions and exportable synthetic results.</p></div><div className="rs-toolbar"><div className="rs-filters" role="group" aria-label="Filter studies by discipline">{["All studies",...studies.map(s=>s.topic)].map(t=><button type="button" key={t} aria-pressed={topic===t} onClick={()=>setTopic(t)}>{t}</button>)}</div><div className="rs-search"><label htmlFor="rs-query">Search studies</label><div><span aria-hidden="true">⌕</span><input id="rs-query" type="search" value={query} placeholder="Search hypotheses, methods…" onChange={e=>setQuery(e.target.value)}/>{query&&<button type="button" aria-label="Clear study search" onClick={()=>setQuery("")}>×</button>}</div></div></div><div className="rs-count"><p role="status">{result.length} {result.length===1?"study":"studies"}</p>{(query||topic!=="All studies")&&<button type="button" onClick={clear}>Reset filters</button>}</div>
 {result.length?<div className="rs-study-grid">{result.map(s=><article className="rs-study-card" key={s.slug} style={{"--rs-topic":s.color} as CSSProperties}><Link href={researchPath(s.slug)} className="rs-study-art"><Image src={s.image} alt="" width={1536} height={1024} unoptimized/></Link><div><p className="rs-study-topic">{s.topic}</p><h3><Link href={researchPath(s.slug)}>{s.title}</Link></h3><p>{s.question}</p><Link className="rs-link" href={researchPath(s.slug)}>Open study & experiment ↗</Link></div></article>)}</div>:<div className="rs-empty"><h3>No matching studies.</h3><p>Try a different term or discipline.</p><button type="button" className="rs-link" onClick={clear}>Show all studies →</button></div>}</section>;
}
