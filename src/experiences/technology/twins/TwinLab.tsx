"use client";
import Image from "next/image";
import {useState} from "react";
import {observations,hypotheses,defaults,compare,formatValue,type Observation,type Hypothesis,type Telemetry} from "./twin";

export function TwinArt(){
 const [run,replay]=useState(0);
 return <div className="bf-s-art" aria-hidden="true" onPointerEnter={e=>{if(e.pointerType==="mouse")replay(n=>n+1)}} onPointerDown={()=>replay(n=>n+1)}>
   <Image priority unoptimized width={1254} height={1254} src="/technology/digital-twins.webp" alt=""/>
   <div className="twin-scan" key={run}><i/><i/></div>
 </div>;
}

function Topology({title,values,kind}:{title:string;values:Telemetry;kind:"observed"|"model"}){
 return <div className="twin-board" data-kind={kind}>
   <h3>{title}</h3>
   <div className="twin-wan" data-up={values.internet}><span>Internet probe</span><strong>{formatValue(values.internet)}</strong></div>
   <div className="twin-line" aria-hidden="true"/>
   <div className="twin-gateway" data-up={values.gateway}><span>Campus gateway</span><strong>{formatValue(values.gateway)}</strong></div>
   <div className="twin-branches" aria-hidden="true"><i/><i/></div>
   <div className="twin-buildings">
     {(["A","B"] as const).map((b)=>{const count=b==="A"?values.apA:values.apB;return <div className="twin-building" key={b} data-up={count===5}>
       <span>Building {b}</span><small>Via switch {b}</small>
       <div className="twin-aps" aria-hidden="true">{Array.from({length:5},(_,i)=><i key={i} data-up={i<count}/>)}</div>
       <strong>{count} / 5 APs reachable</strong>
     </div>;})}
   </div>
 </div>;
}

export function TwinLab(){
 const [observation,setObservation]=useState<Observation>(defaults.observation);
 const [hypothesis,setHypothesis]=useState<Hypothesis>(defaults.hypothesis);
 const result=compare(observation,hypothesis);
 const chosen=hypotheses.find(h=>h.id===hypothesis)!;
 const summary=result.exact.length===0?"No modeled hypothesis fits all observations.":result.exact.length===1?"One modeled hypothesis is consistent.":"Multiple hypotheses fit the same telemetry.";
 function reset(){setObservation(defaults.observation);setHypothesis(defaults.hypothesis);}
 return <section className="bf-s-block twin-lab" id="twin" aria-labelledby="twin-title-lab">
   <p className="bf-s-label">Digital twin lab · Campus network</p>
   <div className="twin-row"><h2 id="twin-title-lab">Can the model explain the fault?</h2><button className="twin-reset" onClick={reset}>↺ Reset</button></div>
   <p className="twin-intro">Choose a synthetic monitoring snapshot and a potential cause. The virtual twin predicts which network probes and access points should respond. Compare its predictions with the recorded values.</p>
   <div className="twin-controls">
     <label>Observed snapshot<select value={observation} onChange={e=>setObservation(e.target.value as Observation)}>{observations.map(o=><option key={o.id} value={o.id}>{o.time} · {o.name}</option>)}</select></label>
     <label>Model hypothesis<select value={hypothesis} onChange={e=>setHypothesis(e.target.value as Hypothesis)}>{hypotheses.map(h=><option key={h.id} value={h.id}>{h.name}</option>)}</select></label>
   </div>
   <div className="twin-topologies">
     <Topology title={"Observed · "+result.selected.time} values={result.selected.values} kind="observed"/>
     <Topology title="Predicted · Virtual twin" values={result.predicted} kind="model"/>
   </div>
   <div className="twin-layout">
     <div className="twin-table">
       <div className="twin-row"><h3>Telemetry comparison</h3><span className="twin-count">{result.matched} / 4 matched</span></div>
       <table><thead><tr><th scope="col">Metric</th><th scope="col">Observed</th><th scope="col">Predicted</th><th scope="col">Result</th></tr></thead><tbody>
         {result.rows.map(row=><tr key={row.id}><th scope="row">{row.label}</th><td>{formatValue(row.observed)}</td><td>{formatValue(row.predicted)}</td><td><span className="twin-match" data-match={row.match}>{row.match?"Match":"Mismatch"}</span></td></tr>)}
       </tbody></table>
       <p className="twin-note">{chosen.note}</p>
     </div>
     <div className="twin-diagnosis" aria-live="polite" aria-atomic="true">
       <p className="bf-s-label">Diagnostic result</p><h3>{summary}</h3>
       <p className="twin-selected">{result.matched===4?"The selected hypothesis matches all four readings.":"The selected hypothesis conflicts with "+(4-result.matched)+" of the four readings."}</p>
       {result.exact.length>0?<div className="twin-candidates"><span>Consistent with the snapshot</span><div>{result.exact.map(h=><button key={h.id} aria-pressed={hypothesis===h.id} onClick={()=>setHypothesis(h.id)}>{h.name} →</button>)}</div></div>:<p>Check whether the topology, the fault library or the monitoring snapshot needs to be expanded.</p>}
       <p>{result.exact.length>1?"Compare independent switch power and uplink telemetry before choosing a cause. Identical reachability does not distinguish those faults.":result.exact.length===1?"A match is evidence of consistency, not proof of cause. Confirm with independent observations.":"Do not force a root-cause decision from an incomplete model."}</p>
     </div>
   </div>
   <details className="twin-assumptions"><summary>Simulation assumptions</summary><p>The fictional network has one gateway, two switches and five access points behind each switch. A monitor outside the depicted downstream paths reports probe reachability. A missing response is not proof that an access point is powered off. Each hypothesis predicts a deterministic snapshot under a single fault or normal state. The two building B faults intentionally produce identical values; mixed reachability has no exact match in this hypothesis library. The reported count is one match per metric, not a probability. No actual telemetry is collected, no equipment is queried, and the model omits transient faults, multiple failures, redundancy and measurement noise.</p></details>
   <p className="twin-caption">Fictional snapshots and topology. No live device connections.</p>
 </section>;
}
