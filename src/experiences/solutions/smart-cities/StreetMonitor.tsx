"use client";

import Image from "next/image";
import { useReducer, useState } from "react";
import { poles, update, initialRoad, isOpen, reading } from "./lights";

export function Skyline() {
  const [run, replay] = useState(0);
  return <div className="bf-s-art" aria-hidden="true"
    onPointerEnter={e => { if (e.pointerType === "mouse") replay(n => n + 1); }}
    onPointerDown={() => replay(n => n + 1)}>
    <Image priority unoptimized src="/solutions/smart-cities.webp" alt="" width={1536} height={1024}/>
    <svg key={run} viewBox="0 0 1536 1024" fill="none">
      <path pathLength="100" d="M450 251Q636 35 814 70"/>
      <path pathLength="100" d="M984 160Q1100 162 1170 263"/>
      <path pathLength="100" d="M1118 394Q912 299 690 415"/>
      <path pathLength="100" d="M205 782C427 698 1088 666 1210 607Q1303 572 1133 533"/>
      <circle cx="814" cy="70" r="22"/><circle cx="1170" cy="263" r="20"/><circle cx="690" cy="415" r="20"/>
    </svg>
  </div>;
}

// A fixed skyline keeps the server and client drawings identical.
const heights = [48,78,54,95,32,61,73,45,30,67,99,72,116,79,36,45,56,89,65,76,33,60,80,48];
function Waterfront() {
  return <svg className="city-back" viewBox="0 0 720 300" preserveAspectRatio="none" aria-hidden="true">
    <defs>
      <pattern id="city-windows" width="18" height="27" patternUnits="userSpaceOnUse">
        <path d="M1 4h4m8 1h3M7 13h4M1 21h3m8 0h4" stroke="#72cbff" strokeWidth="2"/>
        <path d="M6 5h3m3 8h3M6 22h3" stroke="#ffd197" strokeWidth="2"/>
      </pattern>
    </defs>
    <circle cx="576" cy="47" r="17" fill="#b1e7ff" opacity=".82"/>
    {heights.map((h,i)=><g key={i}>
      <rect x={30*i} y={192-h} width="32" height={h} fill={i%3 ? "#0b1730" : "#142949"}/>
      <rect x={30*i+3} y={195-h} width="23" height={h-8} fill="url(#city-windows)" opacity={.19+i%4*.085}/>
      {i%4===0 && <path d={"M"+(i*30+19)+" "+(192-h)+"v-13"} stroke="#587896" strokeWidth="2"/>}
    </g>)}
    <path d="M0 189H720V300H0Z" fill="#101d34"/>
    <path d="M0 192H720M0 277H720" stroke="#425774" strokeWidth="4"/>
    <path d="M0 235H720" stroke="#7189aa" strokeWidth="3" strokeDasharray="30 22"/>
  </svg>;
}

function Van() {
  return <svg className="city-van" viewBox="0 0 100 50" aria-hidden="true">
    <path fill="#84dffe" d="M3 40V10H63L82 13 90 26 98 29V40Z"/>
    <path fill="#1d4c70" d="M68 15H80L86 25H68Z"/>
    <path d="M3 31H89" stroke="#0e6ba2" strokeWidth="5"/>
    <path d="M48 7H64M93 32H99" stroke="#ffd36d" strokeWidth="5"/>
    {[21,78].map(x=><circle key={x} cx={x} cy="40" r="7" stroke="#071021" strokeWidth="5" fill="#a9d1ed"/>)}
  </svg>;
}

export function StreetMonitor() {
  const [{selected,lights},send] = useReducer(update, undefined, initialRoad);
  const current = lights[selected];
  const {stage} = current;
  const info = reading(current);
  const total = poles.filter(id=>isOpen(lights[id])).length;
  const notes = {
    normal:"Choose a fault to see which team should respond.",
    alert:info.missing ? "The controller stopped reporting. The street view shows a lit lamp, but the operator needs a fresh reading."
      : "The controller is online and reports zero power after dark. Send a lighting crew to inspect the lamp.",
    assigned:info.missing ? "The network crew is checking the controller link. Record the repair when the connection is back."
      : "The lighting crew is on site. Record the repair once the lamp is back on.",
    testing:"The crew reports a repair. Check for an online controller and a fresh 60 W reading before closing the case.",
    retry:info.missing ? "The controller still has no signal. The network crew stays assigned." : "The lamp still draws zero power. The lighting crew stays assigned.",
    restored:"The controller is online and reports 60 W. The repair is verified and the case is closed.",
  };

  return <section className="bf-s-block" id="streetlights" aria-labelledby="city-demo">
    <p className="bf-s-label">Interactive demo</p>
    <h2 id="city-demo">From outage to repair</h2>
    <p className="sol-intro">Select a streetlight on Marina Road. The readings and crew assignments in this simulation are fictional.</p>
    <div className="city-layout">
      <div className="city-map">
        <div className="city-line">
          <h3>Marina Road</h3>
          <span className="city-count" role="status">{total} open {total===1 ? "case" : "cases"}</span>
        </div>
        <div className="city-scene" role="group" aria-label="Select a streetlight">
          <Waterfront/>
          {poles.map(id=>{
            const lamp = lights[id];
            const r = reading(lamp);
            const dispatched = lamp.stage==="assigned" || lamp.stage==="retry" || lamp.stage==="testing";
            return <button key={id} type="button" aria-pressed={id===selected} aria-label={"Light "+id+", "+r.label}
              data-dark={r.dark} data-open={r.open} onClick={()=>send({type:"select",pole:id})}>
              <span className="city-pole" aria-hidden="true"><i/><b/></span>
              {dispatched && <Van/>}
              <span className="city-id">{id}{r.open && <span aria-hidden="true">{lamp.stage==="testing" ? "…" : r.missing ? "?" : "!"}</span>}</span>
            </button>;
          })}
        </div>
        <div className="city-line city-caption">
          <span>! Lamp out</span><span>? Signal lost</span><span>… Checking</span>
          <button type="button" className="city-reset" onClick={()=>send({type:"reset"})}>↺ Reset all</button>
        </div>
      </div>
      <div className="city-console">
        <div aria-live="polite" aria-atomic="true">
          <div className="city-line">
            <h3>Light {selected}</h3><span className="city-status" data-open={info.open}>{info.label}</span>
          </div>
          <dl>
            <div><dt>Power</dt><dd>{info.power}</dd></div>
            <div><dt>Controller</dt><dd>{info.link}</dd></div>
            <div><dt>{stage==="alert" ? "Route to" : "Crew"}</dt><dd>{info.crew}</dd></div>
          </dl>
          <p>{notes[stage]}</p>
        </div>
        <div className="city-actions">
          {!info.open && <>
            <button type="button" onClick={()=>send({type:"lamp"})}>Simulate outage</button>
            <button type="button" onClick={()=>send({type:"signal"})}>Lose signal</button>
          </>}
          {stage==="alert" && <button type="button" onClick={()=>send({type:"dispatch"})}>Dispatch {info.crew.toLowerCase()} crew →</button>}
          {(stage==="assigned" || stage==="retry") && <button type="button" onClick={()=>send({type:"repair"})}>Record repair →</button>}
          {stage==="testing" && <>
            <button type="button" onClick={()=>send({type:"verify"})}>Verify recovery</button>
            <button type="button" onClick={()=>send({type:"fail"})}>Fail check</button>
          </>}
        </div>
      </div>
    </div>
  </section>;
}
