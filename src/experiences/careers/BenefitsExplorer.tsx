"use client";
import {useState,type CSSProperties} from "react";
import {benefitAreas,MAX_PRIORITIES,selectedAreas,togglePriority,discussionText} from "./benefits";
export default function BenefitsExplorer(){
 const [ids,setIds]=useState<string[]>([]);
 const chosen=selectedAreas(ids);
 function download(){const url=URL.createObjectURL(new Blob([discussionText(ids)],{type:"text/plain;charset=utf-8"}));const a=document.createElement("a");a.href=url;a.download="bitforge-benefits-discussion-guide.txt";document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);}
 return <section id="priorities" className="be-wrap be-explorer" aria-labelledby="be-explorer-title">
 <div className="be-head"><div><p className="be-kicker">Prepare for a conversation</p><h2 id="be-explorer-title">What matters to you?</h2></div><p>Choose up to three areas you would like to discuss during a future employment conversation. Build a personal list of questions, not a benefits package or an application.</p></div>
 <div className="be-planner"><div className="be-planner-left"><div className="be-selection-head"><h3>Choose your priorities</h3><span role="status">{chosen.length} / {MAX_PRIORITIES} selected</span></div><div className="be-choice-grid" role="group" aria-label="Select up to three discussion topics">{benefitAreas.map(a=><button key={a.id} type="button" style={{"--be-choice":a.color} as CSSProperties} aria-pressed={ids.includes(a.id)} disabled={ids.length>=MAX_PRIORITIES&&!ids.includes(a.id)} onClick={()=>setIds(old=>togglePriority(old,a.id))}><span className="be-choice-check" aria-hidden="true">{ids.includes(a.id)?"✓":"+"}</span><span>{a.title}</span></button>)}</div><p className="be-note">{chosen.length===MAX_PRIORITIES?"Three topics selected. Deselect one to choose another.":"Select any topic to see relevant questions. Your choices stay in this page session."}</p><button className="be-link" disabled={!chosen.length} type="button" onClick={()=>setIds([])}>Clear priorities</button></div>
 <div className="be-guide"><div className="be-guide-head"><p className="be-kicker">Your discussion guide</p><h3>{chosen.length?"Questions to bring with you.":"Start with your priorities."}</h3><p>{chosen.length?"Clarify the current, role-specific arrangements with an authorized representative.":"Select a topic to create a personalized list of questions."}</p></div>
 {chosen.length?<ol className="be-question-list">{chosen.map(a=><li key={a.id} style={{"--be-choice":a.color} as CSSProperties}><h4>{a.title}</h4><ul>{a.questions.map(q=><li key={q}>{q}</li>)}</ul></li>)}</ol>:<div className="be-empty"><p>Example question</p><p>What learning support or development time is included in this role?</p></div>}
 <button type="button" className="be-primary" disabled={!chosen.length} onClick={download}>Download discussion guide ↓</button>
 </div></div>
 <p className="be-note be-privacy">No personal information is collected. Choices are not retained after leaving or refreshing the page. The guide is a local text download.</p>
 </section>;
}
