"use client";

import Image from "next/image";
import { useReducer, useState } from "react";
import { cases, labels, nodeNames, snapshot, stages, start, transition, type NodeId } from "./incident";

export function CoreArt() {
  const [run,replay] = useState(0);
  return <div className="bf-s-art" aria-hidden="true"
    onPointerEnter={e=>{if(e.pointerType==="mouse") replay(n=>n+1);}}
    onPointerDown={()=>replay(n=>n+1)}>
    <Image priority unoptimized src="/products/bitcore.webp" width={1536} height={1024} alt=""/>
    <svg key={run} viewBox="0 0 1536 1024" fill="none">
      {[false,true].map((flip,i)=>
        <g key={i} transform={flip?"translate(1536 0) scale(-1 1)":undefined}>
          <path pathLength="100" d="M225 473L302 517Q316 525 316 543V575Q316 587 329 595L358 613"/>
          <path pathLength="100" d="M488 706L410 750Q392 758 392 775V786Q392 799 375 806L312 843Q291 857 269 845L248 834"/>
        </g>)}
    </svg>
  </div>;
}

const glyphs = {
  gateway:"M3 14H29V25H3ZM8 19H10M14 19H16M23 19H24M6 14V6M26 14V6",
  primary:"M3 16H29M8 11L3 16L8 21M24 11L29 16L24 21M13 24L19 8",
  backup:"M4 26V22H7V26ZM11 26V17H14V26ZM18 26V11H21V26ZM25 26V5H28V26Z",
  app:"M4 5H28V27H4ZM4 11H28M10 17H21M10 22H17",
};

function Lines({primary,backup,returning=false}:Pick<ReturnType<typeof snapshot>,"primary"|"backup"> & {returning?:boolean}) {
  return <svg className="core-lines" viewBox="0 0 400 48" preserveAspectRatio="none" aria-hidden="true" fill="none">
    {[primary,backup].map((status,i)=>{
      const d = returning ? "M100 0V9Q100 23 116 23H184Q200 23 200 39V48"
        : "M200 0V9Q200 23 184 23H116Q100 23 100 39V48";
      return <g key={i} data-state={status} transform={i?"translate(400 0) scale(-1 1)":undefined}>
        <path d={d} pathLength="100"/>
        {status==="active" && <path d={d} pathLength="100" className="core-packet"/>}
      </g>;
    })}
  </svg>;
}

const sites = ["Abuja","Kano","Lagos"];
export function IncidentLab() {
  const [incident,dispatch]=useReducer(transition,cases[0],start);
  const [selection,select]=useState<NodeId|null>(null);
  const {scenario,phase,hint}=incident;
  const stage=stages[phase];
  const map=snapshot(phase);
  const reset=(action:"reset"|typeof cases[number])=>{
    dispatch(action);
    select(null);
  };
  function node(id:NodeId) {
    const status=map.states[id];
    return <button type="button" key={id} className="core-node" data-node={id}
      aria-pressed={selection===id} aria-controls="core-reading" onClick={()=>select(selection===id?null:id)}>
      <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"
        strokeLinejoin="round" aria-hidden="true"><path d={glyphs[id]}/></svg>
      <span>{nodeNames[id]}<small data-reading={status}>{status}</small></span>
    </button>;
  }
  return <section id="map" className="bf-s-block" aria-labelledby="core-lab">
    <p className="bf-s-label">Interactive network map</p>
    <div className="core-row">
      <h2 id="core-lab">Where did the connection fail?</h2>
      <div role="group" aria-label="Choose an incident" className="core-cases">
        {cases.map(name=><button type="button" key={name} aria-pressed={scenario===name}
          onClick={()=>{if(scenario!==name) reset(name);}}>{name}</button>)}
      </div>
    </div>
    <p className="core-intro">Two fictional incidents start with the same report. Select a node to inspect it, then follow the checks to restore orders.</p>
    <div className="core-grid">
      <div className="core-board">
        <div className="core-diagram" role="group" aria-label="Network paths from Abuja to the order system">
          {node("gateway")}
          <Lines primary={map.primary} backup={map.backup}/>
          <div className="core-paths">{node("primary")}{node("backup")}</div>
          <Lines primary={map.primary} backup={map.backup} returning/>
          {node("app")}
        </div>
        <p id="core-reading" role="status">{selection?
          <><strong>{nodeNames[selection]}</strong> · {map.details[selection]}</>:
          "Select the gateway, a link or the order system to see its latest reading."}</p>
      </div>
      <div className="core-checks">
        <div className="core-row">
          <strong>Branch access</strong>
          <button type="button" className="core-reset" onClick={()=>reset("reset")}>↻ Reset</button>
        </div>
        <div className="core-sites">
          {sites.map((site,i)=><div key={site}>{site}<span data-reading={map.sites[i]}>{map.sites[i]}</span></div>)}
        </div>
        <div role="status" aria-atomic="true" className="core-instructions">
          <h3>{stage.title}</h3>
          <p>{stage.copy}</p>
          {hint && <p className="core-hint">{hint}</p>}
        </div>
        <div className="core-actions">
          {stage.actions.map((action,i)=><button key={i} type="button" data-action={action} onClick={event=>{
            if (action==="compare") select(null);
            if (i>0) event.currentTarget.parentElement?.querySelector("button")?.focus({preventScroll:true});
            dispatch(action);
          }}>{labels[action]}</button>)}
        </div>
      </div>
    </div>
  </section>;
}
