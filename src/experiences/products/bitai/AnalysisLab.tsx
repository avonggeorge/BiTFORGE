"use client";

import Image from "next/image";
import {useRef,useState} from "react";
import {assess, brief, samples, teams} from "./analysis";

export function Orb() {
  const [run,replay]=useState(0);
  return <div className="bf-s-art" aria-hidden="true"
    onPointerEnter={e=>{if(e.pointerType==="mouse") replay(n=>n+1);}}
    onPointerDown={()=>replay(n=>n+1)}>
    <Image priority unoptimized src="/products/bitai.webp" width={1536} height={1024} alt=""/>
    <svg key={run} viewBox="0 0 1536 1024" fill="none">
      {[[540,305],[861,73],[1044,318],[570,646],[1055,702],[689,865]].map(([x,y],i)=>
        <circle key={x} cx={x} cy={y} r="14" style={{animationDelay:i*.18+"s"}}/>)}
      <path pathLength="100" d="M330 801C560 818 1100 603 1370 357"/>
    </svg>
  </div>;
}

function Draft({index,selected}:{index:number;selected:number[]}) {
  const [owner,setOwner]=useState(samples[index].team);
  const [status,setStatus]=useState("");
  const field=useRef<HTMLTextAreaElement>(null);
  const text=brief(index,selected,owner);
  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      if(field.current?.value===text) setStatus("Copied to clipboard.");
    } catch {
      if(field.current?.value!==text) return;
      field.current.focus();
      field.current.select();
      setStatus("Copy the selected text using your device’s copy command.");
    }
  }
  return <div className="bai-draft">
    <label>Receiving team
      <select value={owner} onChange={e=>{
        const choice=teams.find(t=>t===e.target.value);
        if(choice) setOwner(choice);
        setStatus("");
      }}>{teams.map(team=><option key={team}>{team}</option>)}</select>
    </label>
    <label>Sample handoff
      <textarea ref={field} readOnly value={text} rows={9}/>
    </label>
    <button type="button" className="bai-copy" onClick={copy}>Copy handoff</button>
    <span role="status">{status}</span>
  </div>;
}

function Review({index}:{index:number}) {
  const [selected,setSelected]=useState<number[]>([]);
  const [open,setOpen]=useState(false);
  const sample=samples[index];
  const {ready,heading,explanation,missing,evidence}=assess(index,selected);
  function update(next:number[]) {
    setSelected(next);
    setOpen(false);
  }
  return <div className="bai-grid">
    <div className="bai-input">
      <div className="bai-row">
        <h3>Initial report</h3>
        <button type="button" className="bai-reset" onClick={()=>update([])}>↻ Reset</button>
      </div>
      <p>{sample.report}</p>
      <div className="bai-sources" role="group" aria-label="Evidence to include">
        {sample.sources.map(([name,text],i)=>
          <button key={name} type="button" aria-pressed={selected.includes(i)} aria-controls="bai-result"
            onClick={()=>update(selected.includes(i)?selected.filter(j=>j!==i):[...selected,i])}>
            <span aria-hidden="true">{selected.includes(i)?"✓":"+"}</span>
            <span>{name}<small>{text}</small></span>
          </button>)}
      </div>
    </div>
    <div className="bai-output" id="bai-result">
      <div role="status" aria-atomic="true">
        <div className="bai-row">
          <strong><svg aria-hidden="true" viewBox="0 0 32 32" width="25" height="25" fill="currentColor">
            <path d="M14 1Q14 16 0 17Q14 17 14 32Q15 17 29 17Q15 16 14 1M26 0Q26 6 20 6Q26 6 26 12Q26 6 32 6Q26 6 26 0"/>
          </svg>BitAI suggestion</strong>
          <span>{evidence.length} of 3 sources</span>
        </div>
        <div className="bai-meter" aria-hidden="true">
          {sample.sources.map(([name],i)=><i key={name} data-active={selected.includes(i)}/>)}
        </div>
        <h3>{heading}</h3>
        <p>{explanation}</p>
        <div className="bai-follow">
          <strong>{ready?"Next check":"Evidence needed"}</strong>
          <p>{ready?sample.followUp:missing.join(" + ")}</p>
        </div>
      </div>
      <button type="button" className="bai-primary" aria-expanded={open} disabled={!ready}
        onClick={()=>setOpen(!open)}>{open?"Close handoff":"Review handoff"} <span aria-hidden="true">{open?"−":"→"}</span></button>
      {open && <Draft index={index} selected={selected}/>}
    </div>
  </div>;
}

export function AnalysisLab() {
  const [index,setIndex]=useState(0);
  return <section id="analysis" className="bf-s-block" aria-labelledby="bai-lab">
    <p className="bf-s-label">Interactive preview</p>
    <div className="bai-row">
      <h2 id="bai-lab">What does the evidence say?</h2>
      <div className="bai-tabs" role="group" aria-label="Choose a sample">
        {samples.map(({name},i)=><button key={name} type="button" aria-pressed={index===i} onClick={()=>setIndex(i)}>{name}</button>)}
      </div>
    </div>
    <p className="bai-intro">Select evidence to test the suggestion. This browser demo uses fictional records and fixed rules. No live AI model is connected.</p>
    <Review key={index} index={index}/>
  </section>;
}
