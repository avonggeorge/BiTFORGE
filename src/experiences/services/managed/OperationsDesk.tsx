"use client";

import Image from "next/image";
import { useReducer, useState } from "react";
import { initial, snapshot, transition } from "./incident";

export function MonitorArt() {
  const [sequence, replay] = useState(0);
  return <div className="bf-s-art" aria-hidden="true"
    onPointerEnter={e => { if (e.pointerType === "mouse") replay(n => n + 1); }}
    onPointerDown={() => replay(n => n + 1)}>
    <Image priority unoptimized src="/services/managed.webp" alt="" width={1536} height={1024}/>
    <svg key={sequence} viewBox="0 0 1536 1024" fill="none">
      <path pathLength="100" className="ms-trace"
        d="M441 411C466 422 485 348 518 358 S552 455 605 351 Q625 326 641 356 T678 392 C709 396 733 275 775 346 C798 393 832 397 843 328 S865 161 876 244 L904 470 Q908 489 917 445 T949 390 Q964 406 979 372 T1011 376 Q1024 402 1038 377 T1065 390 Q1076 401 1096 387 L1128 365"/>
      <path pathLength="100" className="ms-trace ms-orbit" d="M359 387 C232 439 163 494 163 559 C163 623 224 679 313 729 M357 862 Q642 980 996 890"/>
      <path pathLength="100" className="ms-trace ms-check" d="M1085 757L1120 796 1200 703"/>
    </svg>
  </div>;
}

const symbols = {
  office: <path d="M2 21h20M4 21V4l10-2v19M14 9h6v12M8 7h2m-2 4h2m-2 4h2m7-2h.5m-.5 4h.5"/>,
  fibre: <><rect x="2" y="4" width="20" height="7" rx="2"/><rect x="2" y="13" width="20" height="7" rx="2"/><path d="M6 7.5h.1M6 16.5h.1M13 7.5h5M13 16.5h5"/></>,
  radio: <><circle cx="12" cy="9" r="1.6"/><path d="M8 5a6 6 0 0 0 0 8M16 5a6 6 0 0 1 0 8M5 2a10 10 0 0 0 0 14M19 2a10 10 0 0 1 0 14M12 11l-4 11m4-11 4 11m-7-3h6"/></>,
  cloud: <path d="M7 19a5 5 0 0 1-1-10 7 7 0 0 1 13.5 1.4A4.4 4.4 0 0 1 18 19Z"/>,
};

function Node({ icon, label, status, tone }: {
  icon: keyof typeof symbols; label:string; status:string; tone:string;
}) {
  return <div className={"ms-node ms-" + icon} data-tone={tone}>
    <span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{symbols[icon]}</svg></span>
    <strong>{label}</strong><small>{status}</small>
  </div>;
}

export function OperationsDesk() {
  const [state, dispatch] = useReducer(transition, initial);
  const view = snapshot(state);
  const { scenario, stage } = state;
  return <section className="bf-s-block" id="desk" aria-labelledby="ms-heading">
    <div className="ms-title">
      <h2 id="ms-heading">Operations desk</h2>
      <button type="button" className="ms-reset" onClick={() => dispatch("reset")}><span aria-hidden="true">↺</span> Reset demo</button>
    </div>
    <p className="ms-lead">Restore access to cloud apps during a simulated outage. No real systems are connected.</p>
    <div className="ms-board" data-stage={stage} data-active={view.active} data-backup={view.backup}>
      <div className="ms-toolbar">
        <span>Backup link</span>
        <div role="group" aria-label="Choose a backup link scenario">
          <button type="button" aria-pressed={scenario === "available"} onClick={() => dispatch("available")}>Available</button>
          <button type="button" aria-pressed={scenario === "congested"} onClick={() => dispatch("congested")}>Congested</button>
        </div>
      </div>
      <div className="ms-main">
        <div className="ms-map" role="group" aria-label="Network connections">
          <svg viewBox="0 0 1000 400" preserveAspectRatio="none" aria-hidden="true">
            <path className="ms-fibre-line" pathLength="100" d="M150 175 C310 175 250 70 390 70 H610 C750 70 690 175 850 175"/>
            <path className="ms-radio-line" pathLength="100" d="M150 175 C370 175 315 280 425 280 H575 C685 280 630 175 850 175"/>
          </svg>
          <Node icon="office" label="Abuja office" status="Router online" tone="mint"/>
          <Node icon="fibre" label="Primary fibre" status={view.fibre} tone={view.active === "fibre" ? "mint" : "red"}/>
          <Node icon="radio" label="Backup radio" status={view.backup} tone={stage === 0 ? "blue" : scenario === "available" ? "mint" : "amber"}/>
          <Node icon="cloud" label="Cloud apps" status={view.apps} tone={stage === 3 ? "mint" : stage === 2 ? "amber" : "red"}/>
        </div>
        <div className="ms-response">
          <div role="status" aria-atomic="true">
            <p className="bf-s-label">Incident 014 &nbsp; / &nbsp; {stage === 3 ? "Verified" : "Step " + (stage + 1) + " of 3"}</p>
            <h3>{view.title}</h3>
            <p>{view.detail}</p>
          </div>
          <button className="ms-advance" type="button" onClick={() => dispatch("advance")}>
            {view.action}<span aria-hidden="true">{stage === 3 ? "↺" : "→"}</span>
          </button>
        </div>
      </div>
      <div className="ms-log">
        <strong>Incident log</strong>
        <ol>{view.history.map(event => <li key={event}>{event}</li>)}</ol>
      </div>
    </div>
  </section>;
}
