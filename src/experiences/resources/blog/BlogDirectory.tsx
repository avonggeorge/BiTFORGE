"use client";
import {useState,type CSSProperties} from "react";
import Image from "next/image";
import Link from "next/link";
import {articlePath,filterArticles,getTopic,readingMinutes,topics,type Topic} from "./articles";
export default function BlogDirectory(){
 const [topic,setTopic]=useState<Topic>("all");
 const [query,setQuery]=useState("");
 const results=filterArticles(query,topic);
 const reset=()=>{setTopic("all");setQuery("");};
 return <section className="journal-section journal-directory" id="articles" aria-labelledby="journal-directory-title">
 <div className="journal-directory-head"><div><p className="journal-kicker">The journal</p><h2 id="journal-directory-title">Explore perspectives.</h2></div><p>Original engineering articles, practical questions and ideas for the next decade.</p></div>
 <div className="journal-toolbar">
  <div className="journal-topics" role="group" aria-label="Filter articles by topic">{topics.map(t=><button key={t.id} type="button" aria-pressed={topic===t.id} style={{"--topic-color":t.color} as CSSProperties} onClick={()=>setTopic(t.id)}>{t.label}</button>)}</div>
  <div className="journal-search"><label htmlFor="journal-query">Search articles</label><div className="journal-search-inner"><span aria-hidden="true">⌕</span><input id="journal-query" type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search perspectives…" autoComplete="off"/>{query&&<button type="button" onClick={()=>setQuery("")} aria-label="Clear article search">×</button>}</div></div>
 </div>
 <div className="journal-results"><p role="status">{results.length} {results.length===1?"article":"articles"}</p>{(query||topic!=="all")&&<button type="button" onClick={reset}>Reset filters</button>}</div>
 {results.length?<div className="journal-card-grid">{results.map(a=><article key={a.slug} className="journal-card" style={{"--topic-color":getTopic(a.topic).color} as CSSProperties}>
  <Link href={articlePath(a.slug)} className="journal-card-link"><div className="journal-card-image"><Image src={a.image} alt={a.alt} width={a.width} height={a.height} unoptimized/></div><div className="journal-card-content"><p className="journal-card-meta"><span>{getTopic(a.topic).label}</span><span>{readingMinutes(a)} min read</span></p><h3>{a.title}</h3><p>{a.excerpt}</p><span className="journal-card-read">Read article <span aria-hidden="true">↗</span></span></div></Link>
 </article>)}</div>:<div className="journal-empty"><h3>No matching articles.</h3><p>Try a different search term or topic.</p><button className="journal-link" type="button" onClick={reset}>Show all articles →</button></div>}
 </section>;
}
