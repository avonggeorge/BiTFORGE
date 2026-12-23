"use client";

import Image from "next/image";
import { useReducer, useState } from "react";
import { minutes, prior, samples, status, transition, wearPattern, type Phase, type Sample } from "./motor";

export function AssemblyCell() {
  const [run,replay] = useState(0);
  return <div className="bf-s-art" aria-hidden="true"
    onPointerEnter={e=>{ if(e.pointerType==="mouse") replay(n=>n+1); }}
    onPointerDown={()=>replay(n=>n+1)}>
    <Image priority unoptimized src="/solutions/industry.webp" width={1536} height={1024} alt=""/>
    <svg key={run} viewBox="0 0 1536 1024" fill="none">
      {["M804 480Q841 415 933 413","M800 480Q815 410 863 377","M803 480Q860 437 927 452",
        "M801 479Q852 389 901 389","M803 481Q754 420 721 428"].map((d,i)=>
        <path key={d} d={d} pathLength="100" style={{animationDelay:i*.13+"s"}}/>)}
      <circle cx="559" cy="574" r="22"/><circle cx="1073" cy="618" r="22"/>
    </svg>
  </div>;
}

const metrics = [
  {label:"Temperature",unit:"°C",min:40,max:100},
  {label:"Vibration",unit:"mm/s",min:0,max:9},
] as const;

function Trace({phase}:{phase:Phase}) {
  const [metric,setMetric] = useState(0);
  const [overlay,setOverlay] = useState(true);
  const {min,max,unit,label} = metrics[metric];
  const current = samples[phase];
  const stopped = phase==="planned" || phase==="breakdown";
  const last = current[current.length-1];
  const height = (sample:Sample) => 100*(max-sample[metric])/(max-min);
  const x = (i:number) => i*100/15;
  const path = (trace:Sample[]) => trace.map((s,i)=> (i===0?"M":"L")+x(i)+" "+height(s)).join(" ");
  const end = x(current.length-1);
  const format = (s:Sample) => s[metric].toFixed(metric);
  const description = (trace:Sample[])=>trace.map(format).join(", ")+" "+unit;
  return <div className="mill-graph">
    <div className="mill-line">
      <h3>Conveyor motor <span>· M-04</span></h3>
      <span className="mill-tag" data-phase={phase}>{status[phase]}</span>
    </div>
    <div className="mill-metrics" role="group" aria-label="Choose chart reading">
      {metrics.map((m,i)=><button type="button" key={m.label} aria-pressed={i===metric} onClick={()=>setMetric(i)}>
        {m.label}<strong>{last[i].toFixed(i)} <small>{m.unit}</small></strong>
      </button>)}
    </div>
    <div className="mill-plot" role="img" aria-label={label+" by sample. Current run, "+description(current)+(overlay?". Previous breakdown, "+description(prior):"")}>
      {[0,1,2,3].map(t=><div key={t} className="mill-grid" style={{top:t*100/3+"%"}}><span>{max-t*(max-min)/3}</span></div>)}
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" fill="none" aria-hidden="true">
        <defs><linearGradient id="mill-fill" x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#ffa259" stopOpacity=".29"/><stop offset="1" stopColor="#ffa259" stopOpacity="0"/>
        </linearGradient></defs>
        <path d={path(current)+" L"+end+" 100 L0 100Z"} fill="url(#mill-fill)"/>
        {overlay && <path d={path(prior)} vectorEffect="non-scaling-stroke" stroke="#75d6ff" strokeDasharray="4 6" strokeWidth="2"/>}
        <path key={phase+metric} d={path(current)} className="mill-trace" vectorEffect="non-scaling-stroke"
          stroke="#ffb566" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round"/>
      </svg>
      {current.map((sample,i)=><i key={i} style={{left:x(i)+"%",top:height(sample)+"%"}}/>)}
      {[0,3,6,9,12,15].map(i=><span key={i} style={{left:x(i)+"%"}}>{i+1}</span>)}
    </div>
    <div className="mill-line mill-key">
      <span>{stopped ? "Last run" : "Current run"} · {current.length} samples</span>
      <label><input type="checkbox" checked={overlay} onChange={e=>setOverlay(e.target.checked)}/> Previous breakdown</label>
    </div>
  </div>;
}

const difference = minutes.breakdown-minutes.planned;
const messages:Record<Phase,string> = {
  running:"The motor is running steadily. Simulate gradual bearing wear or a short increase in load and compare the readings.",
  warning:"Heat and vibration are rising together, as they did before the last bearing failure. Compare an early stop with a simulated breakdown.",
  transient:"The heavier load raises the temperature to 79 °C, but vibration stays low. Check the next samples to see if the spike passes.",
  clear:"Both readings returned to their usual range. The shift continued without a maintenance stop.",
  planned:"The team pauses the conveyor for a planned inspection. The last running readings remain on the chart. The crew finds a worn bearing.",
  breakdown:"The bearing failed and the conveyor stopped. The chart shows the last readings before shutdown. The team now needs an unscheduled repair.",
  serviced:"The crew replaced the bearing. Three restart readings show stable operation. This example uses "+difference+" fewer minutes of downtime than the breakdown.",
  repaired:"The crew restored the line after a bearing failure. Three restart readings show stable operation. This stop took "+difference+" minutes longer than planned service.",
};

export function MotorDemo() {
  const [phase,send] = useReducer(transition,"running");
  const planned = phase==="planned" || phase==="serviced";
  const failure = phase==="breakdown" || phase==="repaired";
  const stopped = phase==="planned" || phase==="breakdown";
  const complete = phase==="serviced" || phase==="repaired";
  const pattern = wearPattern(samples[phase]);
  const title = stopped ? "Line stopped" : complete || phase==="clear" ? "Line running" :
    pattern ? "Possible bearing wear" : phase==="transient" ? "Temperature spike" : "Normal operation";

  return <section className="bf-s-block" id="motor" aria-labelledby="mill-title">
    <p className="bf-s-label">Interactive simulator</p>
    <h2 id="mill-title">When should the line stop?</h2>
    <p className="sol-intro">Compare bearing wear with a brief load spike. A simple rule flags rising heat and vibration in these fictional readings.</p>
    <div className="mill-layout">
      <Trace phase={phase}/>
      <div className="mill-controls">
        <div className="mill-line">
          <h3>{title}</h3>
          <button type="button" className="mill-reset" onClick={()=>send("reset")}>↺ Reset</button>
        </div>
        <div role="status" aria-atomic="true">
          <p>{messages[phase]}</p>
          {(planned || failure || phase==="clear") && <div className="mill-total">
            {stopped ? "Estimated downtime" : "Simulated downtime"}
            <strong>{planned ? minutes.planned : failure ? minutes.breakdown : 0} min</strong>
          </div>}
        </div>
        <div className="mill-actions">
          {phase==="running" && <>
            <button type="button" onClick={()=>send("wear")}>Simulate wear</button>
            <button type="button" onClick={()=>send("spike")}>Load spike</button>
          </>}
          {phase==="warning" && <>
            <button type="button" onClick={()=>send("service")}>Plan service</button>
            <button type="button" onClick={()=>send("failure")}>Simulate failure</button>
          </>}
          {phase==="transient" && <button type="button" onClick={()=>send("sample")}>Check next samples →</button>}
          {phase==="clear" && <button type="button" onClick={()=>send("reset")}>Try another scenario</button>}
          {stopped && <button type="button" onClick={()=>send("finish")}>Show restart readings →</button>}
          {complete && <button type="button" onClick={()=>send("compare")}>{planned ? "Compare breakdown" : "Compare planned service"} →</button>}
        </div>
        <details className="mill-log">
          <summary>Maintenance log · M-04</summary>
          <p>Last breakdown — vibration rose from 1.9 to 5.3 mm/s as the motor warmed from 54 to 78 °C. The bearing failed three samples later. Repair time was 95 minutes.</p>
          <p>For this demo, a warning needs two consecutive rises in both readings, a temperature of at least 75 °C and vibration of at least 4 mm/s. These fictional values are for illustration only.</p>
        </details>
      </div>
    </div>
  </section>;
}
