"use client";

import Image from "next/image";
import { useState } from "react";
import { defaults, designs, demands, times, simulate, type Design, type Demand, type Time } from "./recovery";

export function CloudArt() {
  const [run,replay]=useState(0);
  return <div className="bf-s-art" aria-hidden="true" onPointerEnter={e=>{if(e.pointerType==="mouse") replay(n=>n+1);}} onPointerDown={()=>replay(n=>n+1)}>
    <Image priority unoptimized width={1254} height={1254} src="/technology/cloud-computing.webp" alt=""/>
    <div className="cloud-glints" key={run}>{Array.from({length:5},(_,i)=><i key={i} style={{left:24+i*13+"%",animationDelay:i*.17+"s"}}/>)}</div>
  </div>;
}

export function RecoveryLab(){
  const [design,choose]=useState<Design>(defaults.design);
  const [demand,setDemand]=useState<Demand>(defaults.demand);
  const [time,seek]=useState<Time>(defaults.time);
  const result=simulate(design,demand,time);
  const {plan,failed,recovered,capacity,served,unserved,lost,status,copyTime}=result;
  return <section id="recovery" className="bf-s-block cloud-lab" aria-labelledby="recovery-title">
    <p className="bf-s-label">Recovery lab · Campus portal</p>
    <div className="cloud-row">
      <h2 id="recovery-title">Recover from a site outage</h2>
      <button className="cloud-reset" onClick={()=>{choose(defaults.design);setDemand(defaults.demand);seek(defaults.time);}}>↺ Reset</button>
    </div>
    <p className="cloud-intro">At 12:17, the primary location loses service. Choose a recovery design, then advance the clock to inspect the outcome.</p>
    <div role="group" aria-label="Recovery design" className="cloud-designs">
      {designs.map(p=><button key={p.id} aria-pressed={design===p.id} onClick={()=>choose(p.id)}>
        <strong>{p.name}</strong><small>{p.detail}</small><span>{p.primary+p.reserve} running server{p.primary+p.reserve===1?"":"s"} before failure</span>
      </button>)}
    </div>
    <div className="cloud-row cloud-controls">
      <div><span>Request demand (req/s)</span><div className="bf-s-filters" role="group" aria-label="Request demand">
        {demands.map(n=><button key={n} aria-pressed={demand===n} onClick={()=>setDemand(n)}>{n}</button>)}
      </div></div>
      <div><span>Time after outage</span><div className="bf-s-filters" role="group" aria-label="Time after outage">
        {times.map(n=><button key={n} aria-pressed={time===n} onClick={()=>seek(n)}>{n===-1?"Before":n+"m"}</button>)}
      </div></div>
    </div>
    <div className="cloud-grid">
      <div className="cloud-board">
        <div className="cloud-board-head cloud-row"><h3>Service route</h3><span className="cloud-status" data-up={!failed||recovered}>{status}</span></div>
        <div className="cloud-path">
          <div className="cloud-users">Campus users <strong>{demand} req/s</strong></div>
          <div className="cloud-fork" aria-hidden="true"><i/><i/></div>
          <div className="cloud-sites">
            <div data-active={!failed} className="cloud-site">
              <span>Primary site</span><strong>{failed?"Unavailable":"Serving"}</strong>
              <div className="cloud-servers" aria-hidden="true">{Array.from({length:plan.primary},(_,i)=><i key={i} data-on={!failed}/>)}</div>
              <small>{failed?0:plan.primary*100} req/s</small>
            </div>
            <div data-active={recovered} className="cloud-site">
              <span>Recovery site</span><strong>{recovered?"Serving":failed?"Recovering":plan.reserve?"Standby":"Snapshot"}</strong>
              <div className="cloud-servers" aria-hidden="true">{Array.from({length:plan.restored},(_,i)=><i key={i} data-on={recovered||i<plan.reserve}/>)}</div>
              <small>{recovered?plan.restored*100:0} req/s</small>
            </div>
          </div>
          <div className="cloud-copy">Recoverable database {failed?copyTime:"kept by "+(design==="backup"?"snapshots":"replication")}</div>
        </div>
        <div className="cloud-capacity">
          <div className="cloud-row"><span>Served requests</span><strong>{served} / {demand} req/s</strong></div>
          <div className="cloud-bar" aria-hidden="true"><i style={{width:100*served/demand+"%"}}/></div>
          <p>{unserved} req/s unserved · {capacity} req/s serving capacity</p>
        </div>
      </div>
      <div className="cloud-results" aria-live="polite" aria-atomic="true">
        <h3>Recovery outcome</h3>
        <dl>
          <div><dt>Modeled service recovery</dt><dd>{plan.recovery}<small> min</small></dd></div>
          <div><dt>Data gap at failure</dt><dd>{failed?plan.lag:0}<small> min</small></dd></div>
          <div><dt>Records missing from copy</dt><dd>{lost}</dd></div>
        </dl>
        <p>{!failed?"The primary serves traffic. Advance to the outage to inspect recovery.":plan.method}</p>
        {failed&&<p>{recovered?(unserved?"The recovery servers are online, but demand exceeds their capacity.":"The recovery site can serve the selected demand."):"The recovery path needs "+(plan.recovery-time)+" more minute"+(plan.recovery-time===1?"":"s")+" in this model."}</p>}
      </div>
    </div>
    <details className="cloud-assumptions">
      <summary>Simulation assumptions</summary>
      <p>Each server handles 100 requests per second. The primary stops at 12:17 and stays unavailable. No requests are served during recovery. The backup contains records through 12:00, the asynchronous replica through 12:15 and the synchronous copy through the last confirmed write at 12:17. Four records are committed per minute before failure. Missing records are absent from the recovered copy and may still exist at the failed site. Recovery durations are illustrative. The model assumes a healthy separate site, successful recovery and independent connectivity, and omits retries, database bottlenecks and further failures.</p>
    </details>
    <p className="cloud-caption">Fictional scenario. No cloud resources are deployed or changed.</p>
  </section>;
}
