"use client";
import {useState} from "react";
import {scenarios,plan,criticalDemand,latencyLimit,initialDemand,type Scenario,type Policy} from "./network";
export default function NetworkLab(){
 const [scenario,setScenario]=useState<Scenario>("fiber-cut");
 const [demand,setDemand]=useState(initialDemand);
 const [policy,setPolicy]=useState<Policy>("latency");
 const [applied,setApplied]=useState(false);
 const current=plan(scenario,demand,policy,"existing");
 const proposal=plan(scenario,demand,policy,"recovery");
 const active=applied?proposal:current;
 const reset=()=>{setScenario("fiber-cut");setDemand(initialDemand);setPolicy("latency");setApplied(false);};
 const detail=scenarios.find(s=>s.id===scenario)!;
 return <section className="bf-s-block tel-lab" id="network-lab" aria-labelledby="tel-lab-title">
  <p className="bf-s-label">Interactive network operations lab</p>
  <h2 id="tel-lab-title">Orchestrate a resilient network.</h2>
  <p className="tel-intro">Simulate a transport failure and model service recovery across three independent paths. Protect delay-sensitive traffic first, then allocate remaining capacity to best-effort traffic. Review the proposal before applying it.</p>
  <div className="tel-scenarios" role="group" aria-label="Incident scenario">{scenarios.map(s=><button key={s.id} aria-pressed={scenario===s.id} onClick={()=>{setScenario(s.id);setApplied(false);}}>{s.label}</button>)}</div>
  <div className="tel-console">
   <div className="tel-controls"><div className="tel-panel-head"><h3>Service intent</h3><span>Simulation</span></div>
    <p className="tel-incident">{detail.detail}</p>
    <label className="tel-slider">Offered demand <strong>{demand} Mbps</strong><input type="range" min={40} max={500} step={10} value={demand} onChange={e=>{setDemand(Number(e.target.value));setApplied(false);}}/></label>
    <div className="tel-intent"><span>Delay-sensitive <strong>{criticalDemand} Mbps</strong></span><span>Best effort <strong>{demand-criticalDemand} Mbps</strong></span><span>Critical path delay limit <strong>{latencyLimit} ms</strong></span></div>
    <label className="tel-policy">Best-effort allocation policy<select value={policy} onChange={e=>{setPolicy(e.target.value as Policy);setApplied(false);}}><option value="latency">Lowest delay first</option><option value="headroom">Most remaining capacity first</option></select></label>
    <div className="tel-comparison"><div><span>Existing · fiber only</span><strong>{current.served} Mbps</strong><small>{current.unserved} Mbps unserved</small></div><div><span>Proposed · multipath</span><strong>{proposal.served} Mbps</strong><small>{proposal.unserved} Mbps unserved</small></div></div>
    <div className="tel-actions"><button className="tel-primary" disabled={applied} onClick={()=>setApplied(true)}> {applied?"Plan applied":"Apply recovery plan"}</button><button onClick={()=>setApplied(false)} disabled={!applied}>Roll back</button><button onClick={reset}>Reset lab</button></div>
    <p className="tel-small">Applying changes only this demonstration. Changing the scenario, demand or policy returns the lab to the existing fiber-only model.</p>
   </div>
   <div className="tel-topology">
    <div className="tel-panel-head"><h3>{applied?"Applied allocation":"Proposed allocation"}</h3><span>{proposal.status}</span></div>
    <div className="tel-route-map" aria-hidden="true"><div className="tel-terminal">Service<br/>ingress</div><div className="tel-branches">{proposal.lanes.map(p=><div className="tel-branch" key={p.id} data-mode={p.available===0?"down":p.critical+p.bestEffort>0?"active":"idle"}><i/><span>{p.id==="fiber"?"OPTICAL":p.id==="edge"?"EDGE":"ORBITAL"}</span><i/></div>)}</div><div className="tel-terminal">Service<br/>egress</div></div>
    <div className="tel-legend"><span><i/>Delay-sensitive</span><span><i/>Best effort</span><span><i/>Unused capacity</span></div>
    <div className="tel-paths">{proposal.lanes.map(p=><article key={p.id}><div className="tel-path-title"><div><h4>{p.name}</h4><small>{p.detail} · {p.latency} ms model delay</small></div><strong>{p.available===0?"Down":`${p.critical+p.bestEffort} / ${p.available} Mbps`}</strong></div><div className="tel-path-bar" aria-hidden="true"><i style={{width:`${p.available?p.critical/p.available*100:0}%`}}/><i style={{width:`${p.available?p.bestEffort/p.available*100:0}%`}}/></div><p>{p.available===0?"No usable capacity":`${p.critical} critical + ${p.bestEffort} best effort · ${p.available-p.critical-p.bestEffort} Mbps spare`}{p.available>0&&p.latency>latencyLimit?" · Critical traffic excluded":""}</p></article>)}</div>
    <div className="tel-live" aria-live="polite"><div><span>Active model</span><strong className="tel-state">{applied?"Recovery applied":"Existing path"}</strong></div><div><span>Served / offered</span><strong>{active.served} / {demand} Mbps</strong></div><div><span>Critical admitted</span><strong>{active.criticalServed} / {criticalDemand} Mbps</strong></div><div><span>Unserved</span><strong>{active.unserved} Mbps</strong></div></div>
    <p className="tel-note" role="status">{active.criticalLeft>0?`${active.criticalLeft} Mbps of delay-sensitive demand remains unserved; the delay constraint is not bypassed.`:active.unserved>0?"Delay-sensitive demand is protected; some best-effort traffic remains unserved.":"All offered demand is admitted under the illustrative constraints."}</p>
   </div>
  </div>
  <p className="tel-small">Fictional capacities and path delays, not measured service levels or 6G performance predictions. The model assumes independent paths and divisible aggregate traffic. Real orchestration needs end-to-end measurements, routing convergence, shared-risk and physical-layer validation.</p>
 </section>;
}
