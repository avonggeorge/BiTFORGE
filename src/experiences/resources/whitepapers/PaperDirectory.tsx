"use client";
import {useState,type CSSProperties} from "react";
import Image from "next/image";
import Link from "next/link";
import {coverPath,paperPath,pdfPath,filterPapers,paperPages,readMinutes,topics,type Paper} from "./papers";
export function PaperCard({paper}:{paper:Paper}){
 return <article className="wp-card" style={{"--wp-topic":paper.color} as CSSProperties}>
 <Link className="wp-cover-link" href={paperPath(paper.slug)} aria-label={"Read "+paper.title}><Image src={coverPath(paper.slug)} width={804} height={1137} alt={"Cover: "+paper.title} unoptimized/></Link>
 <div className="wp-card-copy"><p className="wp-card-meta"><span>{paper.topic}</span><span>{paperPages} pages · {readMinutes(paper)} min read</span></p><h3><Link href={paperPath(paper.slug)}>{paper.title}</Link></h3><p>{paper.abstract}</p><div className="wp-card-actions"><Link className="wp-link" href={paperPath(paper.slug)}>Read paper ↗</Link><a className="wp-download" href={pdfPath(paper.slug)} download aria-label={"Download PDF: "+paper.title}>PDF ↓</a></div></div>
 </article>;
}
export default function PaperDirectory(){
 const [query,setQuery]=useState(""),[topic,setTopic]=useState("All topics");
 const results=filterPapers(query,topic);
 const reset=()=>{setQuery("");setTopic("All topics");};
 return <section className="wp-section" id="publications" aria-labelledby="wp-library-title"><div className="wp-section-head"><div><p className="wp-kicker">Publication library</p><h2 id="wp-library-title">Explore the next decade.</h2></div><p>Original, concise design frameworks for engineering leaders and technology practitioners. Read online or download a complete publication.</p></div>
 <div className="wp-toolbar"><div className="wp-topics" role="group" aria-label="Filter white papers by topic">{topics.map(t=><button key={t} type="button" aria-pressed={topic===t} onClick={()=>setTopic(t)}>{t}</button>)}</div><div className="wp-search"><label htmlFor="wp-query">Search white papers</label><div><span aria-hidden="true">⌕</span><input id="wp-query" type="search" placeholder="Search topics, concepts…" value={query} onChange={e=>setQuery(e.target.value)}/>{query&&<button type="button" aria-label="Clear white paper search" onClick={()=>setQuery("")}>×</button>}</div></div></div>
 <div className="wp-results"><p role="status">{results.length} {results.length===1?"publication":"publications"}</p>{(query||topic!=="All topics")&&<button type="button" onClick={reset}>Reset filters</button>}</div>
 {results.length>0?<div className="wp-grid">{results.map(p=><PaperCard key={p.slug} paper={p}/>)}</div>:<div className="wp-empty"><h3>No matching publications.</h3><p>Try a broader term or choose another topic.</p><button className="wp-link" type="button" onClick={reset}>Show all publications →</button></div>}
 </section>;
}
