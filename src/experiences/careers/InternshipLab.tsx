"use client";
import {useState,type CSSProperties} from "react";
import Image from "next/image";
import Link from "next/link";
import {labTracks,getTrack,milestones,completedSteps,labPlanText} from "./internships";
export default function InternshipLab(){
 const [active,setActive]=useState(labTracks[0].id),[selected,setSelected]=useState(0),[checked,setChecked]=useState<Record<string,number[]>>({});
 const track=getTrack(active)??labTracks[0],done=completedSteps(track,checked[track.id]??[]),step=track.steps[selected];
 function select(id:string){setActive(id);setSelected(0);}
 function toggle(i:number){setChecked(old=>{const values=old[track.id]??[];return {...old,[track.id]:values.includes(i)?values.filter(n=>n!==i):[...values,i]};});}
 function download(){const url=URL.createObjectURL(new Blob([labPlanText(track,done)],{type:"text/plain;charset=utf-8"}));const a=document.createElement("a");a.href=url;a.download="bitforge-"+track.id+"-self-study-lab.txt";document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);}
 return <section className="fi-wrap fi-lab" id="lab" aria-labelledby="fi-lab-title" style={{"--fi-track":track.color} as CSSProperties}>
  <div className="fi-head"><div><p className="fi-kicker">Self-guided engineering lab</p><h2 id="fi-lab-title">Choose what you<br/>want to build.</h2></div><p>Try a four-milestone learning path for a discipline that interests you. Your progress is self-assessed, stays in this page session and is not submitted to BiTFORGE.</p></div>
  <div className="fi-tracks" role="group" aria-label="Engineering learning disciplines">{labTracks.map(t=><button style={{"--fi-button":t.color} as CSSProperties} key={t.id} type="button" onClick={()=>select(t.id)} aria-pressed={t.id===track.id}><i aria-hidden="true"/>{t.title}<span aria-hidden="true">↗</span></button>)}</div>
  <div className="fi-workspace">
   <div className="fi-workspace-art"><Image src={track.image} alt="" fill unoptimized sizes="(max-width: 760px) 90vw, 40vw"/><div className="fi-workspace-shade"/><div className="fi-workspace-label"><h3>{track.title}</h3><p>{track.description}</p><Link className="fi-link" href={track.related}>Explore the role ↗</Link></div></div>
   <div className="fi-workspace-content"><div className="fi-progress-head"><p>Self-assessed progress</p><span role="status">{done.length} of 4 complete</span></div><div className="fi-progress" role="progressbar" aria-label="Self-assessed milestone completion" aria-valuemin={0} aria-valuemax={4} aria-valuenow={done.length}><span style={{width:done.length*25+"%"}}/></div>
   <div className="fi-milestones" role="group" aria-label="Select a milestone">{milestones.map((label,i)=><button key={label} type="button" aria-pressed={i===selected} onClick={()=>setSelected(i)}><span aria-hidden="true">{done.includes(i)?"✓":i+1}</span>{label}</button>)}</div>
   <div className="fi-step" aria-live="polite"><h3>{step.title}</h3><p>{step.task}</p><div className="fi-evidence"><strong>Evidence to prepare</strong><p>{step.artifact}</p></div></div>
   <label className="fi-check"><input type="checkbox" checked={done.includes(selected)} onChange={()=>toggle(selected)}/> I have completed this milestone in my own lab.</label>
   <div className="fi-step-actions"><button className="fi-secondary" type="button" disabled={selected===0} onClick={()=>setSelected(s=>s-1)}>← Previous</button><button className="fi-secondary" type="button" disabled={selected===3} onClick={()=>setSelected(s=>s+1)}>Next milestone →</button></div>
   </div>
  </div>
  <div className="fi-lab-foot"><p>Use authorized environments and synthetic or non-sensitive data. Completion is not an assessment or qualification.</p><div className="fi-actions"><button className="fi-primary" type="button" onClick={download}>Download self-study plan ↓</button><button type="button" className="fi-link" disabled={done.length===0} onClick={()=>setChecked(old=>({...old,[track.id]:[]}))}>Reset this track</button></div></div>
 </section>;
}
