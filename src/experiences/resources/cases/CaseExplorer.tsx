"use client";
import {useState,type CSSProperties} from "react";
import Image from "next/image";
import Link from "next/link";
import {cases,evaluate,type Scenario,type CapacityResult} from "./scenarios";
const format=(n:number)=>Number.isInteger(n)?String(n):n.toFixed(1);
function Result({title,summary,result,scenario}:{title:string;summary:string;result:CapacityResult;scenario:Scenario}){
 const recovery=scenario.id==="recovery",percent=result.ratio*100;
 return <article className="case-result"><p className="case-result-label">{title}</p><p className="case-result-summary">{summary}</p><div className="case-result-value">{format(result.fulfilled)} <span>{scenario.unit}</span></div><p>{scenario.metric}</p><div className="case-bar" role="img" aria-label={format(percent)+" percent of demand fulfilled"}><span style={{width:percent+"%"}}/></div><p className="case-ratio">{format(percent)}% of demand</p><dl><div><dt>{recovery?"Restore throughput":"Available capacity"}</dt><dd>{format(result.capacity)} {recovery?"GiB/h":scenario.unit}</dd></div><div><dt>{recovery?"Remaining at 4h":"Unmet demand"}</dt><dd>{format(result.unmet)} {scenario.unit}</dd></div>{recovery&&<div><dt>Transfer completion time</dt><dd>{result.hours===null?"Unavailable":format(result.hours)+" h"}</dd></div>}</dl></article>
}
export default function CaseExplorer(){
 const [active,setActive]=useState(0);
 const [preset,setPreset]=useState(1);
 const [impaired,setImpaired]=useState(false);
 const [stage,setStage]=useState(0);
 const scenario=cases[active],demand=scenario.presets[preset];
 const results=evaluate(scenario.id,demand,impaired);
 function choose(i:number){setActive(i);setPreset(1);setImpaired(false);setStage(0);}
 return <section id="case-explorer" className="case-section case-explorer" aria-labelledby="case-explorer-title" style={{"--case-color":scenario.color} as CSSProperties}>
 <div className="case-head"><div><p className="case-kicker">Engineering scenarios</p><h2 id="case-explorer-title">Explore the architecture.</h2></div><p>Choose a conceptual project, inspect its system layers and compare simplified design alternatives under different conditions.</p></div>
 <div className="case-options" role="group" aria-label="Select case study">{cases.map((c,i)=><button key={c.id} type="button" aria-pressed={active===i} aria-controls="case-study" onClick={()=>choose(i)} style={{"--case-color":c.color} as CSSProperties}><Image src={c.image} alt="" width={160} height={100} unoptimized/><div><span>{c.sector}</span><strong>{c.label}</strong></div><span aria-hidden="true">↗</span></button>)}</div>
 <div id="case-study" className="case-study">
  <div className="case-study-head"><div><p className="case-kicker">Illustrative case · {scenario.sector}</p><h3>{scenario.title}</h3><p>{scenario.challenge}</p></div><div><p className="case-kicker">Proposed design</p><p>{scenario.proposal}</p><Link href={scenario.related} className="case-link">{scenario.relatedLabel} ↗</Link></div></div>
  <div className="case-architecture"><div className="case-subhead"><h4>System walkthrough</h4><p>Select a layer to inspect its role in the proposed architecture.</p></div><div className="case-nodes" role="group" aria-label="Architecture layers">{scenario.nodes.map((n,i)=><div key={n.name} className="case-node-wrap"><button type="button" aria-pressed={stage===i} aria-controls="case-layer-detail" onClick={()=>setStage(i)}><span className="case-node-mark" aria-hidden="true"><i/><i/><i/></span><strong>{n.name}</strong></button>{i<scenario.nodes.length-1&&<span className="case-node-arrow" aria-hidden="true">→</span>}</div>)}</div><div id="case-layer-detail" className="case-layer-detail" aria-live="polite"><strong>{scenario.nodes[stage].name}</strong><p>{scenario.nodes[stage].detail}</p></div></div>
  <div className="case-lab"><div className="case-subhead"><h4>Scenario simulator</h4><p>Calculated results using illustrative assumptions, not actual performance data.</p></div>
   <div className="case-controls"><fieldset><legend>{scenario.input}</legend><div className="case-control-options">{scenario.presets.map((v,i)=><button key={v} type="button" aria-pressed={preset===i} onClick={()=>setPreset(i)}>{v} {scenario.unit}</button>)}</div></fieldset><fieldset><legend>Operating condition</legend><div className="case-control-options">{scenario.modeLabels.map((label,i)=><button key={label} type="button" aria-pressed={impaired===(i===1)} onClick={()=>setImpaired(i===1)}>{label}</button>)}</div></fieldset></div>
   <div className="case-result-grid" aria-live="polite"><Result title="Baseline design" summary={scenario.baselineName} result={results.baseline} scenario={scenario}/><Result title="Proposed design" summary={scenario.candidateName} result={results.candidate} scenario={scenario}/></div>
   <div className="case-caveat"><h4>Model assumptions & limitations</h4><p>{scenario.constraint}</p><p>{scenario.id==="recovery"?"Calculation: restored data = min(volume, available throughput × 4 hours); transfer completion = volume ÷ throughput, when throughput is positive.":"Calculation: served demand = min(incoming demand, available capacity); unmet demand = demand − served demand. No queuing or protocol overhead is modeled."}</p></div>
  </div>
 </div>
 </section>
}
