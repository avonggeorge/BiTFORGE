"use client";
import {useState} from "react";
import {simulate,scenarios,type Scenario,type Policy} from "./factory";
export default function FactoryLab(){
 const [scenario,setScenario]=useState<Scenario>("normal");
 const [target,setTarget]=useState(72);
 const [policy,setPolicy]=useState<Policy>("throughput");
 const [hour,setHour]=useState(5);
 const result=simulate(scenario,target,policy);
 const h=result.hours[hour];
 const detail=scenarios.find(s=>s.id===scenario)!;
 const reset=()=>{setScenario("normal");setTarget(72);setPolicy("throughput");setHour(5);};
 return <section className="bf-s-block factory-lab" id="factory-lab" aria-labelledby="factory-lab-title">
 <p className="bf-s-label">Interactive production digital twin</p><h2 id="factory-lab-title">Make the factory observable.</h2><p className="factory-intro">Model a six-hour production window for a fictional industrial sensor enclosure. Compare work-order size, buffer policy and disruptions, then trace each kit through fabrication, assembly and mandatory inspection.</p>
 <div className="factory-scenarios" role="group" aria-label="Production scenario">{scenarios.map(s=><button key={s.id} aria-pressed={s.id===scenario} onClick={()=>{setScenario(s.id);setHour(5)}}>{s.label}</button>)}</div>
 <div className="factory-console">
 <div className="factory-controls"><div className="factory-panel-head"><h3>Work order</h3><span>Simulation</span></div>
 <p className="factory-incident">{detail.note}</p>
 <label className="factory-slider">Target quantity <strong>{target} units</strong><input type="range" min={12} max={120} step={12} value={target} onChange={e=>{setTarget(+e.target.value);setHour(5)}}/></label>
 <label className="factory-select">Buffer policy<select value={policy} onChange={e=>{setPolicy(e.target.value as Policy);setHour(5)}}><option value="throughput">Larger buffers · 60 units</option><option value="lean">Lean buffers · 12 units</option></select></label>
 <div className="factory-order-info"><span>Verified kits available <strong>{result.initialStock} / {target}</strong></span><span>Material shortfall <strong>{result.unavailable} units</strong></span><span>Buffer capacity per stage <strong>{result.bufferLimit} units</strong></span><span>Production horizon <strong>6 hours</strong></span></div>
 <div className="factory-gate"><strong>Mandatory quality gate</strong><p>Only inspected, passing units count as accepted output. Rejected units remain separated, and an inspection hold cannot be bypassed.</p></div>
 <button className="factory-reset" onClick={reset}>Reset simulation</button>
 <p className="factory-small">Each unit advances at most one stage per hour. Buffers start empty and rejected units are not automatically replaced. The model makes incomplete work visible.</p>
 </div>
 <div className="factory-results">
 <div className="factory-panel-head"><h3>Six-hour production outlook</h3><span>{result.end.passed===target?"Order completed":"Incomplete order"}</span></div>
 <div className="factory-metrics" aria-live="polite"><div><span>Accepted / target</span><strong className="factory-passed">{result.end.passed} / {target}</strong></div><div><span>Rejected</span><strong>{result.end.rejected}</strong></div><div><span>Inspection yield</span><strong>{result.end.inspected?`${Number(result.yield.toFixed(1))}%`:"—"}</strong></div></div>
 <div className="factory-legend"><span><i/>Accepted</span><span><i/>Rejected</span><span><i/>Work in progress</span><span><i/>Unissued / unavailable</span></div>
 <div className="factory-hours" role="group" aria-label="Inspect production by hour">{result.hours.map((row,i)=><button key={row.hour} aria-pressed={hour===i} onClick={()=>setHour(i)}><div><strong>Hour {row.hour}</strong><span>{row.passed} accepted</span></div><div className="factory-bar" aria-hidden="true"><i style={{width:`${row.passed/target*100}%`}}/><i style={{width:`${row.rejected/target*100}%`}}/><i style={{width:`${(row.fabricated+row.assembled)/target*100}%`}}/><i style={{width:`${(row.raw+result.unavailable)/target*100}%`}}/></div></button>)}</div>
 <div className="factory-detail"><div className="factory-panel-head"><h3>Hour {h.hour} inspection</h3><span>End-of-hour state</span></div>
 <div className="factory-flow"><div><span>Fabricate</span><strong>{h.made} / {h.fabCapacity}</strong><small>{h.fabricated} waiting</small></div><div><span>Assemble</span><strong>{h.built} / {h.assemblyCapacity}</strong><small>{h.assembled} waiting</small></div><div><span>Inspect</span><strong>{h.checked} / {h.inspectionCapacity}</strong><small>{h.failed} rejected this hour</small></div></div>
 <div className="factory-stock"><span>Raw kits remaining <strong>{h.raw}</strong></span><span>Accepted to date <strong>{h.passed}</strong></span><span>Rejected to date <strong>{h.rejected}</strong></span><span>Unfinished target <strong>{target-h.passed}</strong></span></div>
 <p className="factory-note" role="status">{h.inspectionCapacity===0?"Inspection held: no new product can be accepted in this hour.":h.fabCapacity===0?"Fabrication unavailable; downstream stations can use only existing buffered work.":`${h.fabricated+h.assembled} units remain in process; ${h.raw+result.unavailable} units have not entered production.`}</p>
 </div></div></div>
 <p className="factory-small">Fictional hourly capacities and deterministic reject frequencies. This educational flow model is not an industrial controller, safety interlock design, production guarantee or machine-maintenance recommendation.</p>
 </section>;
}
