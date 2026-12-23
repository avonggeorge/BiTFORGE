"use client";

import Image from "next/image";
import { useState } from "react";
import { compose, exportReview, tickets } from "./draft";

export function Hummingbird() {
  const [run,replay]=useState(0);
  return <div className="bf-s-art" aria-hidden="true"
    onPointerEnter={event=>{if(event.pointerType==="mouse") replay(n=>n+1);}}
    onPointerDown={()=>replay(n=>n+1)}>
    <Image priority unoptimized width={1254} height={1254} src="/technology/generative-ai.webp" alt=""/>
    <svg key={run} viewBox="0 0 1254 1254" fill="none">
      <path pathLength={100} d="M54 1168C216 968 247 1273 495 807L706 650L780 526L542 389L210 50"/>
      <path pathLength={100} d="M164 883C297 776 446 923 699 619L782 525L750 390L722 38"/>
      <path pathLength={100} d="M373 1028L561 841L704 657L781 526L836 433L975 360L1196 279"/>
      {[[91,983],[154,1100],[218,916],[269,948],[332,987],[406,837],[485,733],[604,691]].map(([x,y],i)=>
        <rect key={i} x={x-7} y={y-7} width="14" height="14" style={{animationDelay:i*.13+"s"}}/>)}
    </svg>
  </div>;
}

export function DraftLab() {
  const [index,select]=useState(0);
  const [active,focusLine]=useState(0);
  const [versions,setVersions]=useState<number[]>([]);
  const [checked,setChecked]=useState<number[]>([]);
  const ticket=tickets[index];
  const lines=compose(ticket,versions);
  const line=lines[active];
  const file=exportReview(ticket,versions,checked);

  function openTicket(next:number) {
    select(next);
    focusLine(0);
    setVersions([]);
    setChecked([]);
  }
  function change(version:number) {
    if(version===(versions[active]??0)) return;
    setVersions(lines.map((_,i)=>i===active ? version : versions[i]??0));
    setChecked(current=>current.filter(n=>n!==active+1));
  }

  return <section className="bf-s-block gen-lab" id="draft" aria-labelledby="gen-lab-title">
    <p className="bf-s-label">Interactive demo · Campus Wi-Fi</p>
    <div className="gen-row">
      <h2 id="gen-lab-title">From question to reply</h2>
      <button className="gen-reset" onClick={()=>openTicket(0)}>↺ Reset</button>
    </div>
    <div className="bf-s-filters" role="group" aria-label="Student questions">
      {tickets.map((item,i)=><button key={item.label} aria-pressed={i===index}
        onClick={()=>{if(i!==index) openTicket(i);}}>{item.label}</button>)}
    </div>
    <div className="gen-layout">
      <div className="gen-desk">
        <div className="gen-question">
          <span>Student</span>
          <p>{ticket.question}</p>
        </div>
        <div className="gen-answer">
          <h3><svg viewBox="0 0 32 32" width="22" height="22" aria-hidden="true">
            <path fill="currentColor" d="M13 3Q14 15 26 17Q14 19 13 31Q11 19 0 17Q11 15 13 3M26 0Q27 5 32 6Q27 7 26 12Q25 7 20 6Q25 5 26 0"/>
          </svg>{!line?"Draft on hold":ticket.missing?"Partial draft":"Draft reply"}</h3>
          {line ? <div className="gen-lines" role="group" aria-label="Select a sentence">
            {lines.map(({number,text},i)=><button key={number} aria-pressed={i===active} onClick={()=>focusLine(i)}>
              <span>[{number}]</span> {text}
            </button>)}
          </div> : <p>The available guides don’t say when service will return. No reply was generated.</p>}
          {line && <div className="gen-word">
            <div className="gen-row">
              <strong>Choose the next word · Sentence {line.number}</strong>
              <button className="gen-rephrase" onClick={()=>change(((versions[active]??0)+1)%line.variants)}>↻ Rephrase</button>
            </div>
            <div className="gen-options" role="group" aria-label="Possible next words">
              <span>{line.prefix}</span>
              {line.options.map((word,i)=><button key={word} aria-pressed={word===line.selected}
                onClick={()=>change(line.versions[i])}>{word}</button>)}
            </div>
            <span className="sr-only" role="status">{line.text}</span>
          </div>}
        </div>
      </div>
      <div className="gen-sources">
        <h3>Check the sources</h3>
        {line && <p>Compare each numbered sentence with its guide. Tick the box if the meaning matches.</p>}
        {lines.map(({guide,number,text},i)=><div key={guide.code} className="gen-guide" data-active={i===active}>
          <button aria-pressed={i===active} onClick={()=>focusLine(i)}><span>[{number}]</span> {guide.label} <small>{guide.code}</small></button>
          <p className="gen-excerpt"><b>Guide</b> {guide.text}</p>
          <p className="gen-compare"><b>Draft</b> {text}</p>
          <label><input type="checkbox" checked={checked.includes(number)}
            onChange={event=>setChecked(event.target.checked?[...checked,number]:checked.filter(n=>n!==number))}/>
            Sentence {number} matches</label>
        </div>)}
        {ticket.missing && <div className="gen-gap">
          <strong>Needs a human answer</strong>
          <p>{ticket.missing}</p>
        </div>}
        <div className="gen-progress" role="status">
          {ticket.missing?"Incomplete reply · Export unavailable":file?"All sources checked":checked.length+" of "+lines.length+" sources checked"}
        </div>
        {!ticket.missing && (file?
          <a className="bf-s-primary" href={"data:text/plain;charset=utf-8,"+encodeURIComponent(file)}
            download={"campus-reply-"+(index+1)+".txt"}>Download reply <span aria-hidden="true">↓</span></a>:
          <button className="bf-s-primary" disabled>Download reply <span aria-hidden="true">↓</span></button>)}
      </div>
    </div>
    <p className="gen-caption">These are fictional requests. Changing a sentence clears its check. Switching questions starts a new review. Nothing is sent.</p>
  </section>;
}
