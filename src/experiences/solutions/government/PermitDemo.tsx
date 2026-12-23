"use client";

import Image from "next/image";
import { useReducer, useState } from "react";
import { events, history, initialPermit, labels, permissions, roles, transition, type Permit, type Action } from "./permit";

export function CivicHall() {
  const [run, replay] = useState(0);
  return <div className="bf-s-art" aria-hidden="true"
    onPointerEnter={e => { if (e.pointerType === "mouse") replay(n => n + 1); }}
    onPointerDown={() => replay(n => n + 1)}>
    <Image priority unoptimized src="/solutions/government.webp" alt="" width={1536} height={1024}/>
    <svg key={run} viewBox="0 0 1536 1024" fill="none">
      <path pathLength="100" d="M621 225Q349 265 213 344"/>
      <path pathLength="100" d="M943 202C1207 185 1462 232 1423 364"/>
      <path pathLength="100" d="M1180 694Q741 779 490 787"/>
      <circle cx="431" cy="756" r="58"/>
    </svg>
  </div>;
}

function Plan({marked}:{marked:boolean}) {
  return <svg width="46" height="38" viewBox="0 0 46 38" fill="none" stroke="currentColor"
    strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
    <path d="M6 13V4h34v21m0 6v3H6V19m10-15v10H6m34 10H29v10"/>
    <path opacity=".55" d="M21 10h12v5H21zM13 23h10v5H13z"/>
    {marked && <path stroke="#85ffda" strokeWidth="2.3" d="M12 16H2m3-3-3 3 3 3m29 9h10m-3-3 3 3-3 3"/>}
  </svg>;
}

type Step = {note:string; button:string; action:Action; disabled?:boolean};
function currentStep(p:Permit): Step {
  const can = permissions(p);
  const applicant = p.role === "Applicant";
  if (p.stage === "approved") return applicant
    ? {note:"Your sample request for the " + p.event.toLowerCase() + " is approved. This demo has no official effect.",button:"Try another event",action:{type:"reset"}}
    : {note:"The decision is on the case record. Check what the applicant sees.",button:"View decision as applicant",action:{type:"view",role:"Applicant"}};
  if (p.offline) return {
    note:"Simulated outage. Your progress stays in this tab. Reconnect to continue without reloading.",
    button:"Reconnect",action:{type:"connection"},
  };
  if (can.edit) {
    const revise = p.stage === "returned";
    return {note: revise
      ? (p.marked ? "The exits are marked. Send the revised plan under the same reference." : "The reviewer needs a plan showing both exits. Choose “Exits marked” to continue.")
      : "Try the unmarked plan to see a correction request, or mark the exits for a direct review.",
      button:revise ? "Resubmit plan" : "Submit application",action:{type:"submit"},disabled:!can.submit};
  }
  if (can.review) return p.marked
    ? {note:"Both exits appear on the sample plan. You can approve this request.",button:"Approve request",action:{type:"approve"}}
    : {note:"The plan is missing exit markers. Ask the applicant to mark both exits.",button:"Request correction",action:{type:"return"}};
  return applicant
    ? {note:"Your application is in the review queue. Switch roles to check the plan.",button:"Review as staff",action:{type:"view",role:"Reviewer"}}
    : {note:p.stage==="draft" ? "No application has been submitted yet." : "The applicant has been asked to mark both exits. The case is waiting for a revised plan.",
       button:"View as applicant",action:{type:"view",role:"Applicant"}};
}

export function PermitDemo() {
  const [permit, send] = useReducer(transition, undefined, initialPermit);
  const {stage, role, offline, marked} = permit;
  const {edit} = permissions(permit);
  const step = currentStep(permit);
  const waiting = role==="Reviewer" && (stage==="draft" || stage==="returned");

  return <section className="bf-s-block" id="permit" aria-labelledby="cv-demo">
    <p className="bf-s-label">Interactive demo</p>
    <h2 id="cv-demo">Follow a permit application</h2>
    <p className="sol-intro">Try both sides of a fictional community hall request. Use the sample plans here. Nothing goes to a public agency.</p>
    <div className="cv-layout">
      <div className="cv-desk">
        <div className="cv-roles" role="group" aria-label="View application as">
          {roles.map(person => <button type="button" key={person} aria-pressed={role===person}
            onClick={()=>send({type:"view",role:person})}>{person}</button>)}
        </div>
        <div className="cv-line">
          <h3>Community hall permit</h3>
          <span className="cv-status" data-stage={stage}>{labels[stage]}</span>
        </div>
        {!waiting && <>
          {edit && stage==="draft" ? <label className="cv-event">Event
            <select value={permit.event} onChange={e=>send({type:"event",event:events[e.currentTarget.selectedIndex]})}>
              {events.map(event=><option key={event}>{event}</option>)}
            </select>
          </label> : <p className="cv-event">{permit.event}</p>}
          {edit ? <div className="cv-plans" role="group" aria-label="Choose a sample floor plan">
            {[false,true].map(flag => <button type="button" key={String(flag)} aria-pressed={marked===flag}
              onClick={()=>send({type:"plan",marked:flag})}>
              <Plan marked={flag}/>{flag ? "Exits marked" : "Exits unmarked"}
            </button>)}
          </div> : <div className="cv-file"><Plan marked={marked}/>Floor plan · {marked ? "Exits marked" : "Exits unmarked"}</div>}
        </>}
        <p role="status" aria-atomic="true" className="cv-note">
          <span className="sr-only">{role}. {labels[stage]}. </span>{step.note}
        </p>
        <button type="button" disabled={step.disabled} className="cv-next" onClick={()=>send(step.action)}>
          {step.button} <span aria-hidden="true">→</span>
        </button>
      </div>
      <div className="cv-track">
        <div className="cv-line">
          <h3>Case history</h3>
          <button type="button" className="cv-reset" onClick={()=>send({type:"reset"})}><span aria-hidden="true">↺</span> Reset</button>
        </div>
        <p className="cv-ref">{stage==="draft" ? "Reference assigned on submission" : "Reference · DEMO-053"}</p>
        <ol>{history(permit).map(label=><li key={label}>{label}</li>)}</ol>
        {stage!=="approved" && <button type="button" className="cv-network" aria-pressed={offline}
          onClick={()=>send({type:"connection"})}>
          <span aria-hidden="true"/>Simulate connection loss
        </button>}
      </div>
    </div>
  </section>;
}
