"use client";
import { useState } from "react";
import { defaults,presets,snapshot,type Settings } from "./twin";
export default function TwinLab(){
  const [settings,set]=useState<Settings>(defaults);
  const [stage,setStage]=useState(0);
  const state=snapshot(settings,stage);
  const configure=(next:Settings)=>{set(next);setStage(0);};
  const change=<K extends keyof Settings>(key:K,value:Settings[K])=>configure({...settings,[key]:value});
  return <section id="twin-lab" className="bf-s-block health-lab" aria-labelledby="twin-title">
    <p className="bf-s-label">Interactive patient digital twin lab</p>
    <h2 id="twin-title">One patient. A virtual counterpart.</h2>
    <p className="health-intro">Explore a fictional observation stream, synchronize a simplified virtual record, and generate a one-step mathematical extrapolation. The synthetic motion signal uses arbitrary units; it is not a medical measurement, diagnosis or treatment recommendation.</p>
    <div className="health-presets" role="group" aria-label="Teaching scenarios">{presets.map(p=><button key={p.label} type="button" aria-pressed={Object.entries(p.settings).every(([key,value])=>settings[key as keyof Settings]===value)} onClick={()=>configure(p.settings)}>{p.label}</button>)}</div>
    <div className="health-workbench">
      <div className="health-console">
        <h3>Observation controls</h3>
        <div className="health-profile"><span className="health-avatar" aria-hidden="true"><i/></span><div><strong>Patient Twin · PT-001</strong><small>Completely synthetic record</small></div></div>
        <div className="health-fields">
          <label>Observation sequence<select value={settings.dataset} onChange={e=>change("dataset",e.target.value as Settings["dataset"])}><option value="steady">Complete observations</option><option value="variable">Variable signal</option><option value="incomplete">Missing observation</option></select></label>
          <label>Data use consent<select value={settings.consent?"granted":"withdrawn"} onChange={e=>change("consent",e.target.value==="granted")}><option value="granted">Granted</option><option value="withdrawn">Withdrawn</option></select></label>
          <label>Record identifier<select value={settings.source} onChange={e=>change("source",e.target.value as Settings["source"])}><option value="matched">Source matched</option><option value="conflict">Source mismatch</option></select></label>
          <label>Record freshness<select value={settings.freshness} onChange={e=>change("freshness",e.target.value as Settings["freshness"])}><option value="fresh">Current</option><option value="stale">Stale</option></select></label>
        </div>
        <p className="health-hint">Changing inputs clears the synchronized state and review. No record is stored or sent to a backend.</p>
        <div className="health-actions"><button type="button" className="health-primary" disabled={!state.ready||state.synced} onClick={()=>setStage(1)}>Synchronize twin</button><button type="button" disabled={!state.synced||state.simulated} onClick={()=>setStage(2)}>Run simulation</button><button type="button" disabled={!state.simulated||state.reviewed} onClick={()=>setStage(3)}>Mark demo reviewed</button><button type="button" onClick={()=>configure(defaults)}>Reset</button></div>
      </div>
      <div className="health-monitor" aria-live="polite" aria-atomic="true">
        <div className="health-monitor-head"><h3>Virtual patient record</h3><span className="health-status" data-status={state.status}>{state.status}</span></div>
        <p className="health-reason"><strong>{state.reason}.</strong> {state.detail}</p>
        {state.points.length>0?<div className="health-chart" role="group" aria-label="Synthetic motion observations on a zero to one hundred arbitrary unit scale">
          <div className="health-chart-title"><span>Motion signal · arbitrary units</span><span>0–100 AU</span></div>
          <div className="health-bars">{[...state.points,state.projected].map((n,i)=><div key={i} className="health-bar-column" data-projected={i===5}><span>{n===null?(i===5?"—":"Missing"):n}</span><div className="health-bar-track"><div className="health-bar" style={{height:n===null?"0%":n+"%"}}/></div><small>{i===5?"Model":"T"+(i+1)}</small></div>)}</div>
          <p className="health-chart-key"><span>■ Observed (synthetic)</span><span>■ Model estimate</span></p>
        </div>:<div className="health-private">Observations hidden — data use consent withdrawn.</div>}
        <div className="health-readouts"><div><small>Latest synchronized</small><strong>{state.latest??"—"}</strong><span>arbitrary units</span></div><div><small>Next model point</small><strong>{state.projected??"—"}</strong><span>arbitrary units</span></div></div>
        <div className="health-review"><strong>{state.reviewed?"Demonstration reviewed":state.simulated?"Awaiting review":"Review unavailable"}</strong><p>{state.reviewed?"The example is marked reviewed. This does not authorize any clinical action.":state.simulated?"The next point repeats the last observed change, bounded to the 0–100 scale. Review it as a mathematical example only.":"A simulated result must exist before the demonstration can be marked reviewed."}</p></div>
      </div>
    </div>
    <p className="health-note">Educational model only. It does not represent human physiology, predict a clinical outcome or replace a qualified healthcare professional.</p>
  </section>;
}
