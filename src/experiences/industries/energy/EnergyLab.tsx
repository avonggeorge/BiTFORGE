"use client";
import {useState} from "react";
import {batteryCapacity,criticalLoad,dispatch,scenarios,type Scenario,type Policy} from "./dispatch";
const fmt=(v:number)=>Number(v.toFixed(1)).toString();
export default function EnergyLab(){
 const [scenario,setScenario]=useState<Scenario>("island");
 const [load,setLoad]=useState(100);
 const [initial,setInitial]=useState(60);
 const [reserve,setReserve]=useState(20);
 const [policy,setPolicy]=useState<Policy>("battery");
 const [hour,setHour]=useState(0);
 const result=dispatch(scenario,load,initial,reserve,policy);
 const h=result.hours[hour];
 const details=scenarios.find(s=>s.id===scenario)!;
 const reset=()=>{setScenario("island");setLoad(100);setInitial(60);setReserve(20);setPolicy("battery");setHour(0);};
 return <section className="bf-s-block energy-lab" id="energy-lab" aria-labelledby="energy-lab-title">
 <p className="bf-s-label">Interactive microgrid lab</p><h2 id="energy-lab-title">Balance the energy of tomorrow.</h2><p className="energy-intro">Operate a fictional four-hour microgrid model. Adjust demand, initial battery state and dispatch policy, then inspect how renewable generation, stored energy and external supply serve demand without breaching the selected reserve.</p>
 <div className="energy-scenarios" role="group" aria-label="Energy scenario">{scenarios.map(s=><button key={s.id} aria-pressed={s.id===scenario} onClick={()=>{setScenario(s.id);setHour(0)}}>{s.label}</button>)}</div>
 <div className="energy-console">
 <div className="energy-input"><div className="energy-panel-head"><h3>Dispatch controls</h3><span>Simulation</span></div>
 <p className="energy-incident">{details.description}</p>
 <label className="energy-range">Hourly demand <strong>{load} kW</strong><input type="range" min={40} max={160} step={10} value={load} onChange={e=>{setLoad(+e.target.value);setHour(0)}}/></label>
 <label className="energy-range">Initial state of charge <strong>{initial}%</strong><input type="range" min={40} max={100} step={10} value={initial} onChange={e=>{setInitial(+e.target.value);setHour(0)}}/></label>
 <label className="energy-select">Minimum reserve<select value={reserve} onChange={e=>{setReserve(+e.target.value);setHour(0)}}><option value={20}>20% · 40 kWh</option><option value={40}>40% · 80 kWh</option></select></label>
 <label className="energy-select">Deficit dispatch priority<select value={policy} onChange={e=>{setPolicy(e.target.value as Policy);setHour(0)}}><option value="battery">Battery before grid</option><option value="grid">Grid before battery</option></select></label>
 <div className="energy-assumptions"><span>Battery capacity <strong>200 kWh</strong></span><span>Charge / discharge limit <strong>60 kW</strong></span><span>Efficiency per direction <strong>90%</strong></span><span>Priority demand <strong>{criticalLoad} kW</strong></span></div>
 <button className="energy-reset" onClick={reset}>Reset scenario</button>
 <p className="energy-small">Renewables serve demand first; surplus can charge the battery. Remaining supply is assigned to priority demand first. The reserve is not bypassed.</p>
 </div>
 <div className="energy-results">
 <div className="energy-panel-head"><h3>Four-hour energy outlook</h3><span>{result.total.unserved>0?"Shortfall modeled":"Demand served"}</span></div>
 <div className="energy-metrics" aria-live="polite"><div><span>Served</span><strong className="energy-served">{fmt(result.total.served)} kWh</strong></div><div><span>Unserved</span><strong>{fmt(result.total.unserved)} kWh</strong></div><div><span>Ending charge</span><strong>{fmt(result.ending/batteryCapacity*100)}%</strong></div></div>
 <div className="energy-legend"><span><i/>Renewable to load</span><span><i/>Battery discharge</span><span><i/>Grid supply</span><span><i/>Unserved</span></div>
 <div className="energy-hours" role="group" aria-label="Inspect dispatch by hour">{result.hours.map((row,i)=><button key={row.hour} aria-pressed={hour===i} onClick={()=>setHour(i)}><div><strong>Hour {row.hour}</strong><span>{fmt(row.served)} / {load} kWh</span></div><div className="energy-bar" aria-hidden="true"><i style={{width:`${Math.min(row.renewable,load)/load*100}%`}}/><i style={{width:`${row.discharge/load*100}%`}}/><i style={{width:`${row.grid/load*100}%`}}/><i style={{width:`${row.unserved/load*100}%`}}/></div><small>Stored energy: {fmt(row.stored)} kWh</small></button>)}</div>
 <div className="energy-detail"><div className="energy-panel-head"><h3>Hour {h.hour} inspection</h3><span>{fmt(h.renewable)} kWh generated</span></div><div className="energy-detail-grid"><div><span>Renewable surplus used to charge</span><strong>{fmt(h.charge)} kWh</strong></div><div><span>Battery output</span><strong>{fmt(h.discharge)} kWh</strong></div><div><span>Grid input</span><strong>{fmt(h.grid)} kWh</strong></div><div><span>Curtailed renewable energy</span><strong>{fmt(h.curtailed)} kWh</strong></div></div>
 <div className="energy-battery"><div><span>Battery at end of hour</span><strong>{fmt(h.stored)} / {batteryCapacity} kWh</strong></div><div className="energy-battery-track" aria-hidden="true"><i style={{width:`${h.stored/batteryCapacity*100}%`}}/><b style={{left:`${reserve}%`}}/></div><small>Reserve marker: {reserve}%</small></div>
 <p className="energy-note" role="status">{result.total.criticalUnserved>0?`${fmt(result.total.criticalUnserved)} kWh of priority energy remains unserved over the four hours.`:result.total.unserved>0?"Priority demand served throughout; some flexible demand remains unserved.":"All priority and flexible demand is served in the modeled period."}</p>
 </div></div></div>
 <p className="energy-small">Illustrative one-hour intervals at constant power; kW × 1 h produces kWh. Battery losses are included. This educational model excludes electrical transients, equipment protection, inverter sizing, tariffs and grid synchronization; it is not a real control system or installation design.</p>
 </section>;
}
