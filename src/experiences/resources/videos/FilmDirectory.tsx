"use client";
import {useState,type CSSProperties} from "react";
import Image from "next/image";
import Link from "next/link";
import {filmAsset,films,filmPath,searchFilms,timecode} from "./films";
export default function FilmDirectory(){
 const [topic,setTopic]=useState("All films"),[query,setQuery]=useState("");
 const matches=searchFilms(query,topic);
 const reset=()=>{setTopic("All films");setQuery("");};
 return <section id="films" className="dt-wrap dt-library" aria-labelledby="dt-library-title">
  <div className="dt-section-head"><div><p className="dt-kicker">Film library</p><h2 id="dt-library-title">See the systems<br/>behind tomorrow.</h2></div><p>Short, original visual explainers. Each film breaks down an engineering concept into four chapters with a full text transcript.</p></div>
  <div className="dt-toolbar"><div className="dt-filters" role="group" aria-label="Filter films by topic">{["All films",...films.map(f=>f.topic)].map(t=><button key={t} type="button" aria-pressed={topic===t} onClick={()=>setTopic(t)}>{t}</button>)}</div><label htmlFor="dt-search">Search films<input id="dt-search" type="search" placeholder="Search concepts…" value={query} onChange={e=>setQuery(e.target.value)}/></label></div>
  <div className="dt-result-line"><span role="status">{matches.length} {matches.length===1?"film":"films"}</span>{(topic!=="All films"||query)&&<button type="button" onClick={reset}>Reset filters</button>}</div>
  {matches.length?<div className="dt-film-grid">{matches.map(f=><article className="dt-film" key={f.slug} style={{"--dt-accent":f.color} as CSSProperties}><Link className="dt-film-image" href={filmPath(f.slug)} aria-label={"Watch "+f.title}><Image src={filmAsset(f.slug,"webp")} width={960} height={540} alt="" unoptimized/><span className="dt-play-icon" aria-hidden="true"></span><span className="dt-duration">{timecode(f.duration)}</span></Link><div className="dt-film-body"><p className="dt-kicker">{f.topic}</p><h3><Link href={filmPath(f.slug)}>{f.title}</Link></h3><p>{f.description}</p><Link className="dt-link" href={filmPath(f.slug)}>Watch film ↗</Link></div></article>)}</div>:<div className="dt-empty"><h3>No films match your search.</h3><p>Try another engineering topic or reset the filters.</p><button type="button" onClick={reset} className="dt-link">Show all films →</button></div>}
 </section>;
}
