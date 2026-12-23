"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { branches, checks, clock, earliest, hourlyRate, midnight, money, probe, readings,
  schedule, servers, start, weekdays, type Metric } from "./usage";

export function CloudArt() {
  const [run,replay]=useState(0);
  return <div className="bf-s-art" aria-hidden="true"
    onPointerEnter={e=>{if(e.pointerType==="mouse") replay(n=>n+1);}}
    onPointerDown={()=>replay(n=>n+1)}>
    <Image priority unoptimized src="/products/bitcloud.webp" width={1536} height={1024} alt=""/>
    <svg key={run} viewBox="0 0 1536 1024" fill="none">
      {[550,627,721,773,814,884,934].map((x,i)=><path key={x} pathLength="100"
        d={"M"+x+" 753V595"} style={{animationDelay:i*.13+"s",animationDirection:i%2?"reverse":"normal"}}/>)}
    </svg>
  </div>;
}

const current=schedule(midnight);
const previous=schedule(earliest);
const metrics:Metric[]=["CPU","Memory"];

function UsageChart({stop}:{stop:number}) {
  const [metric,setMetric]=useState<Metric>("CPU");
  const [hour,setHour]=useState(earliest);
  const series=readings[metric];
  return <div className="bc-board">
    <div className="bc-row">
      <h3>QA servers</h3>
      <div className="bc-metrics" role="group" aria-label="Resource">
        {metrics.map(name=><button key={name} type="button" aria-pressed={metric===name} onClick={()=>setMetric(name)}>{name}</button>)}
      </div>
    </div>
    <p className="bc-caption">Average {metric==="CPU"?"CPU":"memory"} use by hour · WAT</p>
    <div className="bc-plot" role="group" aria-label="Inspect an hour">
      {[100,75,50,25,0].map(tick=><div className="bc-gridline" key={tick} style={{bottom:tick+"%"}} aria-hidden="true">
        <span>{tick}%</span></div>)}
      {series.map((value,i)=>{
        const time=start+i;
        return <button key={time} type="button" aria-pressed={hour===time}
          aria-label={clock(time)+", "+value+"% "+metric+(time>=stop?", outside proposed schedule":"")}
          data-off={time>=stop} onClick={()=>setHour(time)}>
          <i style={{height:value+"%"}}/>
        </button>;
      })}
      {[8,12,16,20,24].map(time=><span key={time} className="bc-tick" aria-hidden="true"
        style={{left:100*(time-start)/(midnight-start)+"%"}}>{String(time).padStart(2,"0")}</span>)}
    </div>
    <div className="bc-inspect" role="status" aria-atomic="true">
      <strong>{clock(hour)} · {series[hour-start]}% {metric}</strong>
      <span>{hour>=stop?"Outside preview hours":hour>=earliest?"After working hours":"Working hours"}</span>
    </div>
    <p className="bc-caption">Select a bar to inspect it. Faded bars show the hours your proposed schedule would remove.</p>
  </div>;
}

export function ScheduleLab() {
  const [stop,setStop]=useState(midnight);
  const estimate=schedule(stop);
  return <section className="bf-s-block" id="usage" aria-labelledby="bc-usage">
    <p className="bf-s-label">Simulated cloud usage</p>
    <h2 id="bc-usage">Why did the compute bill double?</h2>
    <p className="bc-intro">A deployment removed the 16:00 shutdown rule. Three test servers now run from 08:00 to midnight every weekday.</p>
    <div className="bc-layout">
      <UsageChart stop={stop}/>
      <div className="bc-plan">
        <div className="bc-comparison">
          <div>Last week<strong>{money(previous.cost)}</strong>{previous.hours} server hours</div>
          <div>This week<strong>{money(current.cost)}</strong>{current.hours} server hours</div>
        </div>
        <div className="bc-row">
          <label htmlFor="bc-stop">Weekday shutdown</label>
          <output htmlFor="bc-stop">{clock(stop)}</output>
        </div>
        <input id="bc-stop" type="range" min={earliest} max={midnight} step={1} value={stop}
          aria-valuetext={clock(stop)+" WAT"} onChange={e=>setStop(e.target.valueAsNumber)}/>
        <div className="bc-limits" aria-hidden="true"><span>16:00</span><span>Midnight</span></div>
        <div className="bc-estimate" role="status" aria-atomic="true">
          <div className="bc-row"><span>Weekly preview · {estimate.hours} h</span><strong>{money(estimate.cost)}</strong></div>
          <p>{estimate.removed ? money(estimate.saving)+" saved across "+estimate.removed+" fewer server hours." :
            "Move the slider to preview an earlier shutdown."}</p>
        </div>
        <div className="bc-buttons">
          <button type="button" onClick={()=>setStop(earliest)}>Preview 16:00</button>
          <button type="button" onClick={()=>setStop(midnight)}>Reset schedule</button>
        </div>
      </div>
    </div>
    <details className="bc-assumptions">
      <summary>How the estimate works</summary>
      <p>{servers} servers × {weekdays} weekdays × {stop-start} hours × {money(hourlyRate)} = {money(estimate.cost)} per week.
        The example uses a fictional rate per running server hour. It excludes storage, data transfer and taxes.
        Confirm evening test jobs with the QA team before changing a real schedule.</p>
    </details>
    <div className="bc-row bc-foot"><p className="bc-note">All readings and costs are fictional. This preview has no cloud account connection and makes no changes to your servers.</p>
      <a className="bf-s-secondary" href="#project">Discuss a pilot <span aria-hidden="true">↓</span></a>
    </div>
  </section>;
}

export function ServiceChecks() {
  const [mode,setMode]=useState(0);
  const sample=checks[mode];
  return <section id="health" className="bf-s-block" aria-labelledby="bc-health">
    <p className="bf-s-label">Service health</p>
    <h2 id="bc-health">Can every branch reach the order system?</h2>
    <div role="group" aria-label="Sample checks" className="bc-tabs">
      {checks.map((check,i)=><button type="button" key={check.label} aria-pressed={mode===i}
        aria-controls="bc-readings" onClick={()=>setMode(i)}>{check.label}</button>)}
    </div>
    <div className="bc-layout bc-probes" id="bc-readings" aria-live="polite" aria-atomic="true">
      <div>
        {branches.map((branch,i)=>{
          const value=sample.readings[i];
          const state=probe(value);
          return <div className="bc-site" key={branch}>
            <strong>{branch}</strong><span data-state={state}>{state}</span><span>{value}</span>
          </div>;
        })}
      </div>
      <div>
        <h3>{sample.title}</h3>
        <p>{sample.message}</p>
        <Link className="bf-s-secondary" href={sample.link} prefetch={false}>{sample.action} <span aria-hidden="true">↗</span></Link>
      </div>
    </div>
  </section>;
}
