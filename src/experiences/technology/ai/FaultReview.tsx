"use client";

import Image from "next/image";
import { useState } from "react";
import { review, type Decisions, type Threshold } from "./model";

export function Brain() {
  const [run,replay] = useState(0);
  return <div className="bf-s-art" aria-hidden="true"
    onPointerEnter={event => { if(event.pointerType==="mouse") replay(n=>n+1); }}
    onPointerDown={()=>replay(n=>n+1)}>
    <Image priority unoptimized width={1254} height={1254} src="/technology/artificial-intelligence.webp" alt=""/>
    <svg key={run} viewBox="0 0 1254 1254" fill="none">
      <path pathLength={100} d="M103 625Q159 645 234 585T351 561Q452 380 536 333T642 126"/>
      <path pathLength={100} d="M335 276Q421 288 536 333L610 402Q636 425 712 486Q774 374 864 380T1043 354"/>
      <path pathLength={100} d="M255 735Q352 774 463 696Q523 645 591 633T708 675Q897 774 1067 538"/>
      {[[335,276],[536,333],[610,402],[712,486],[864,380],[1043,354]].map(([x,y],i)=>
        <circle key={i} cx={x} cy={y} r="10" style={{animationDelay:i*.22+"s"}}/>)}
    </svg>
  </div>;
}

export function FaultReview() {
  const [threshold, setThreshold] = useState<Threshold>(2);
  const [decisions, setDecisions] = useState<Decisions>({});
  const [selected, select] = useState(1);
  const [show, reveal] = useState(false);
  const cases = review(threshold, decisions);
  const current = cases[selected];
  const count = cases.filter(item=>item.grouped).length;
  const score = cases.filter(item=>item.correct).length;
  const initial = cases.filter(item=>item.suggested===item.linked).length;
  function reset() {
    setThreshold(2);
    setDecisions({});
    select(1);
    reveal(false);
  }

  return <section className="bf-s-block air-lab" id="review" aria-labelledby="review-title">
    <p className="bf-s-label">Interactive demo · Campus Wi-Fi</p>
    <div className="air-row">
      <h2 id="review-title">Which reports belong together?</h2>
      <button className="air-reset" onClick={reset}>↺ Reset review</button>
    </div>
    <p className="air-prompt">At 09:00, the library reported that access point B01 on switch B was offline. Review four more reports and decide which share that fault.</p>
    <div className="air-controls air-row">
      <div className="air-row">
        <span>Votes needed to group</span>
        <div className="bf-s-filters" role="group" aria-label="Votes needed to group">
          {([2,3] as const).map(n=><button key={n} aria-pressed={threshold===n} onClick={()=>setThreshold(n)}>{n} of 3</button>)}
        </div>
      </div>
      <span className="air-total" role="status">{count} grouped · {4-count} separate</span>
    </div>
    <div className="air-layout">
      <div role="group" aria-label="Select a report" className="air-list">
        {cases.map((item,index)=>
          <button key={item.id} aria-pressed={index===selected} aria-controls="report-detail" onClick={()=>select(index)}>
            <span className="air-id">{item.id}</span>
            <span><strong>{item.room}</strong><small>09:0{item.minute} · {item.symptom}</small></span>
            <span className="air-choice" data-group={item.grouped}>{item.grouped?"Grouped":"Separate"}{item.manual && <small>Manual</small>}</span>
          </button>
        )}
      </div>
      <div id="report-detail" aria-live="polite" className="air-report">
        <div className="air-row">
          <h3>{current.room} · {current.id}</h3>
          <span className="air-votes">
            <svg viewBox="0 0 60 16" width="60" height="16" aria-hidden="true">
              {current.matches.map(({linked},i)=><circle key={i} cx={8+i*21} cy="8" r="6" fill={linked?"#ac97ff":"none"} stroke={linked?"#ded4ff":"#8b9dbf"}/>)}
            </svg>
            {current.votes} of 3 votes to group
          </span>
        </div>
        <p className="air-evidence">Switch {current.branch} · {current.symptom} · {current.minute} min after B01</p>
        <p className="air-note">{current.note}</p>
        <details className="air-details">
          <summary>Why the model suggests {current.suggested?"grouping":"keeping this separate"}</summary>
          <p>These are the three closest historical pairs. Each shared fault adds one vote.</p>
          <ul>
            {current.matches.map(item=><li key={item.index}>
              <span>{item.gap} min apart · {item.sameSwitch?"Same":"Different"} switch · {item.sameSymptom?"Same":"Different"} symptom</span>
              <strong>{item.linked?"Shared fault":"Separate"}</strong>
            </li>)}
          </ul>
        </details>
        <div role="group" aria-label={"Decision for "+current.id} className="air-decide">
          {([true,false,undefined] as const).map((decision,i)=>
            <button key={i} aria-pressed={decisions[current.id]===decision}
              onClick={()=>setDecisions(old=>({...old,[current.id]:decision}))}>
              {["Group with B01","Keep separate","Use model"][i]}
            </button>)}
        </div>
        <p className="air-outcome">{current.grouped?"Grouped with B01":"Kept separate"} · {current.manual?"Your decision stays in place when the vote threshold changes.":"Following the model’s suggestion."}</p>
      </div>
    </div>
    <div className="air-row air-check">
      <button className="bf-s-primary" aria-expanded={show} aria-controls="answer-key" onClick={()=>reveal(!show)}>
        {show?"Hide findings":"Check against repairs"} <span aria-hidden="true">{show?"↑":"↓"}</span>
      </button>
      <p>Fictional cases. Your choices stay in this browser and clear on reload.</p>
    </div>
    <div hidden={!show} id="answer-key">
      <h3 role="status">Correct decisions · Model {initial}/4 · Your review {score}/4</h3>
      {cases.map(item=><div key={item.id} className="air-result">
        <strong data-correct={item.correct}>{item.id} · {item.correct?"Correct":item.grouped?"False match":"Missed match"}</strong>
        <p>{item.finding}</p>
      </div>)}
    </div>
  </section>;
}
