"use client";
import {useState,type CSSProperties} from "react";
import Link from "next/link";
import {filterResources,intents,type Intent} from "./directory";
export default function ResourceDirectory(){
 const [query,setQuery]=useState("");
 const [intent,setIntent]=useState<Intent>("all");
 const results=filterResources(query,intent);
 const reset=()=>{setQuery("");setIntent("all");};
 return <section className="resource-section resource-directory" id="directory" aria-labelledby="directory-title">
 <div className="resource-section-head"><div><p className="resource-kicker">Resource directory</p><h2 id="directory-title">Find your next insight.</h2></div><p>Explore seven channels by topic, format or purpose. Individual publications and events appear when approved.</p></div>
 <div className="resource-toolbar">
  <div className="resource-intents" role="group" aria-label="Filter by purpose">{intents.map(i=><button key={i.id} type="button" aria-pressed={intent===i.id} onClick={()=>setIntent(i.id)}>{i.label}</button>)}</div>
  <div className="resource-search"><label htmlFor="resource-query">Search resource categories</label><div className="resource-search-inner"><span aria-hidden="true">⌕</span><input type="search" id="resource-query" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search topics, formats…" autoComplete="off"/>{query&&<button type="button" onClick={()=>setQuery("")} aria-label="Clear search">×</button>}</div></div>
 </div>
 <div className="resource-results"><p role="status">{results.length} {results.length===1?"category":"categories"}</p>{(query||intent!=="all")&&<button type="button" onClick={reset}>Reset filters</button>}</div>
 {results.length>0?<div className="resource-category-grid">{results.map(c=><Link key={c.id} href={"/resources/"+c.id} className="resource-category" style={{"--resource-color":c.color} as CSSProperties}><span className="resource-channel-mark" aria-hidden="true"><i/><i/><i/></span><div><h3>{c.title}</h3><p>{c.description}</p></div><span className="resource-category-arrow" aria-hidden="true">↗</span></Link>)}</div>:<div className="resource-empty"><h3>No matching categories.</h3><p>Try a broader term or reset your filters to see all resource channels.</p><button type="button" className="resource-link" onClick={reset}>Show all resources →</button></div>}
 </section>;
}
