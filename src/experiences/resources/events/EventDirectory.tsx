"use client";
import {useState,type CSSProperties} from "react";
import Image from "next/image";
import Link from "next/link";
import {calendarDays,dateLabel,eventPath,formats,monthLabel,planningMonths,searchEvents,type FormatFilter} from "./events";

export default function EventDirectory(){
 const [query,setQuery]=useState(""),[format,setFormat]=useState<FormatFilter>("All formats"),[month,setMonth]=useState(0),[date,setDate]=useState<string|null>(null);
 const filtered=searchEvents(query,format);
 const result=searchEvents(query,format,date);
 const days=calendarDays(planningMonths[month]);
 function reset(){setQuery("");setFormat("All formats");setDate(null);setMonth(0);}
 function move(delta:number){setMonth(m=>Math.max(0,Math.min(planningMonths.length-1,m+delta)));setDate(null);}
 return <section className="ev-wrap ev-programme" id="programme" aria-labelledby="ev-programme-title">
   <div className="ev-section-head"><div><p className="ev-kicker">Proposed programme</p><h2 id="ev-programme-title">Choose your next<br/>conversation.</h2></div><p>Explore example sessions and their draft agendas. The calendar is a planning preview, not a confirmed event schedule.</p></div>
   <div className="ev-filters"><div role="group" aria-label="Filter by event format">{formats.map(f=><button type="button" key={f} aria-pressed={format===f} onClick={()=>{setFormat(f);setDate(null);}}>{f}</button>)}</div><label htmlFor="ev-search">Search programme<input id="ev-search" type="search" value={query} placeholder="Search topics, skills…" onChange={e=>{setQuery(e.target.value);setDate(null);}}/></label></div>
   <div className="ev-workspace">
    <aside className="ev-calendar" aria-label="Illustrative event calendar">
     <div className="ev-cal-header"><div><p className="ev-kicker">Planning calendar</p><h3 aria-live="polite">{monthLabel(planningMonths[month])}</h3></div><div><button type="button" aria-label="Previous planning month" disabled={month===0} onClick={()=>move(-1)}>‹</button><button type="button" aria-label="Next planning month" disabled={month===planningMonths.length-1} onClick={()=>move(1)}>›</button></div></div>
     <div className="ev-cal-week" aria-hidden="true">{["Mon","Tue","Wed","Thu","Fri","Sat","Sun"].map(d=><span key={d}>{d}</span>)}</div>
     <div className="ev-cal-grid">{days.map((d,i)=>{if(!d)return <span key={"empty"+i} aria-hidden="true"/>;const found=filtered.filter(e=>e.date===d);return found.length?<button type="button" key={d} aria-label={dateLabel(d)+": "+found.map(e=>e.title).join(", ")+" — proposed"} aria-pressed={date===d} onClick={()=>setDate(date===d?null:d)}><span>{Number(d.slice(-2))}</span><i aria-hidden="true"/></button>:<span key={d}>{Number(d.slice(-2))}</span>;})}</div>
     <p className="ev-cal-note"><i aria-hidden="true"/> Proposed session · illustrative date</p>
     <p className="ev-cal-note">{filtered.filter(e=>e.date.startsWith(planningMonths[month])).length} matching proposals this month</p>
     <button className="ev-all-dates" type="button" onClick={()=>setDate(null)} disabled={!date}>Show all dates</button>
     <p className="ev-cal-disclaimer">Dates, venues and speakers are not confirmed. No ticketing or booking is open.</p>
    </aside>
    <div className="ev-list"><div className="ev-result-line"><span role="status">{result.length} {result.length===1?"proposal":"proposals"}{date?" · "+dateLabel(date):""}</span>{(date||query||format!=="All formats")&&<button type="button" onClick={reset}>Reset filters</button>}</div>
    {result.length?<div className="ev-event-list">{result.map(e=><article className="ev-event" key={e.slug} style={{"--ev-topic":e.color} as CSSProperties}><Link className="ev-event-image" href={eventPath(e.slug)} aria-label={"Explore "+e.title}><Image src={e.image} alt="" width={560} height={375} unoptimized/></Link><div className="ev-event-content"><p className="ev-event-meta"><span>{e.format}</span><span>{e.topic}</span><span>Proposed</span></p><h3><Link href={eventPath(e.slug)}>{e.title}</Link></h3><p>{e.description}</p><div className="ev-event-footer"><p><time dateTime={e.date}>{dateLabel(e.date)}</time> · {e.minutes} min indicative</p><Link className="ev-link" href={eventPath(e.slug)}>View agenda ↗</Link></div></div></article>)}</div>:<div className="ev-empty"><h3>No matching proposals.</h3><p>Try another format, search term or date.</p><button type="button" className="ev-link" onClick={reset}>Reset programme →</button></div>}
    </div>
   </div>
 </section>;
}
