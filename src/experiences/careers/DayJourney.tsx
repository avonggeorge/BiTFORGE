"use client";
import {useState,type CSSProperties} from "react";
import Image from "next/image";
import Link from "next/link";
import {dayStops,visitStop,journeyText} from "./life";
export default function DayJourney(){
 const [active,setActive]=useState(0),[visited,setVisited]=useState<string[]>([dayStops[0].id]);
 const stop=dayStops[active];
 function select(index:number){if(index<0||index>=dayStops.length)return;setActive(index);setVisited(old=>visitStop(old,index));}
 function restart(){setActive(0);setVisited([dayStops[0].id]);}
 function download(){const url=URL.createObjectURL(new Blob([journeyText(visited)],{type:"text/plain;charset=utf-8"}));const a=document.createElement("a");a.href=url;a.download="bitforge-a-day-in-tomorrow.txt";document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);}
 return <section className="lf-wrap lf-journey" id="day-journey" aria-labelledby="lf-journey-title" style={{"--lf-scene":stop.accent} as CSSProperties}>
 <div className="lf-head"><div><p className="lf-kicker">An imagined day in 2036</p><h2 id="lf-journey-title">Step inside tomorrow.</h2></div><p>Explore five moments across an illustrative engineering day. Select a time or use the previous and next controls. These times are storytelling, not an employee schedule.</p></div>
 <div className="lf-timeline" role="group" aria-label="Choose a moment in the imagined day">{dayStops.map((s,i)=><button type="button" key={s.id} onClick={()=>select(i)} aria-pressed={active===i} style={{"--lf-button":s.accent} as CSSProperties}><span className="lf-time">{s.time}</span><span className="lf-timeline-marker" aria-hidden="true">{visited.includes(s.id)?"✓":""}</span><span className="lf-timeline-title">{s.title}</span></button>)}</div>
 <div className="lf-stage" key={stop.id}><figure className="lf-stage-art"><Image src={stop.image} alt={stop.alt} fill unoptimized sizes="(max-width: 960px) 91vw, 48vw"/><div className="lf-stage-shade"/><figcaption><span>{stop.time}</span><strong>{stop.space}</strong><small>Concept illustration</small></figcaption></figure><div className="lf-stage-copy"><p className="lf-kicker">Life at BiTFORGE · {stop.space}</p><h3>{stop.title}</h3><p>{stop.story}</p><h4>What this moment could involve</h4><ul>{stop.moments.map(m=><li key={m}>{m}</li>)}</ul><div className="lf-practice"><strong>Engineering principle</strong><p>{stop.practice}</p></div><Link href={stop.related.href} className="lf-link">{stop.related.label} ↗</Link></div></div>
 <div className="lf-control-row"><div className="lf-controls"><button className="lf-secondary" type="button" disabled={active===0} onClick={()=>select(active-1)}>← Previous moment</button>{active===dayStops.length-1?<button className="lf-secondary lf-restart" type="button" onClick={restart}>Replay the day ↻</button>:<button className="lf-secondary lf-next" type="button" onClick={()=>select(active+1)}>Next moment →</button>}</div><div className="lf-journey-progress"><span role="status">{visited.length} of {dayStops.length} moments explored</span><div role="progressbar" aria-label="Moments explored" aria-valuemin={0} aria-valuemax={dayStops.length} aria-valuenow={visited.length} className="lf-progress"><span style={{width:100*visited.length/dayStops.length+"%"}}/></div></div></div>
 <div className="lf-journey-foot"><p>Your exploration stays within the current page session. Download the narrative to revisit it later; no personal information is collected.</p><button className="lf-primary" type="button" onClick={download}>Download the day ↓</button></div>
 </section>;
}
