"use client";
import Image from "next/image";
import {useState} from "react";
import {gates,noiseLevels,maxGates,presets,probabilities,sample,type Gate,type Noise} from "./qubit";
const notes={H:"Hadamard · mix amplitudes",X:"Bit flip · exchange amplitudes",Z:"Phase flip · change the sign of |1⟩"};
const pct=(n:number)=>Math.round(n*1000)/10+"%";
const amp=(n:number)=>Math.abs(n)<.00001?"0.000":n.toFixed(3);
export function QuantumArt(){
 const [run,replay]=useState(0);
 return <div className="bf-s-art" aria-hidden="true" onPointerEnter={e=>{if(e.pointerType==="mouse")replay(n=>n+1)}} onPointerDown={()=>replay(n=>n+1)}>
  <Image priority unoptimized width={1254} height={1254} src="/technology/quantum-research.webp" alt=""/>
  <div className="quantum-pulses" key={run}>{Array.from({length:3},(_,i)=><i key={i} style={{animationDelay:i*.24+"s"}}/>)}</div>
 </div>;
}
export function QuantumLab(){
 const [sequence,setSequence]=useState<Gate[]>(["H","Z","H"]);
 const [noise,setNoise]=useState<Noise>(0);
 const [shots,setShots]=useState<ReturnType<typeof sample>|null>(null);
 const [run,setRun]=useState(0);
 const result=probabilities(sequence,noise);
 const angle=Math.atan2(result.x,result.z)*180/Math.PI;
 function change(next:Gate[]){setSequence(next);setShots(null);}
 function reset(){change(["H","Z","H"]);setNoise(0);setRun(0);}
 return <section className="bf-s-block quantum-lab" id="quantum-lab" aria-labelledby="quantum-lab-title">
  <p className="bf-s-label">Quantum experiment · Single qubit</p>
  <div className="quantum-row"><h2 id="quantum-lab-title">Make the amplitudes interfere.</h2><button className="quantum-reset" onClick={reset}>↺ Reset</button></div>
  <p className="quantum-intro">Prepare a qubit in |0⟩, assemble a sequence of ideal quantum gates, then measure it. Explore how a phase change can become visible when amplitudes interfere.</p>
  <div className="quantum-layout">
   <div className="quantum-board">
    <h3>Build a circuit</h3>
    <div className="quantum-gates" role="group" aria-label="Add a quantum gate">{gates.map(g=><button key={g} onClick={()=>change([...sequence,g])} disabled={sequence.length>=maxGates}><strong>{g}</strong><small>{notes[g]}</small></button>)}</div>
    <div className="quantum-circuit" aria-label={"Circuit: start in zero, "+sequence.join(", ")+", measure"}>
     <span>|0⟩</span><div className="quantum-wire">{Array.from({length:maxGates},(_,i)=><span key={i} data-filled={i<sequence.length}>{sequence[i]??"·"}</span>)}</div><span>M</span>
    </div>
    <div className="quantum-row quantum-edit"><span>{sequence.length} / {maxGates} gates</span><div><button disabled={!sequence.length} onClick={()=>change(sequence.slice(0,-1))}>Undo</button><button disabled={!sequence.length} onClick={()=>change([])}>Clear</button></div></div>
    <div className="quantum-presets"><span>Try a circuit</span><div className="bf-s-filters">{presets.map(p=><button key={p.name} aria-pressed={p.gates.join("")===sequence.join("")} onClick={()=>change([...p.gates])}>{p.name}</button>)}</div></div>
    <div className="quantum-row quantum-noise"><span>Random readout mixture</span><div className="bf-s-filters" role="group" aria-label="Readout mixture percent">{noiseLevels.map(n=><button key={n} aria-pressed={noise===n} onClick={()=>{setNoise(n);setShots(null)}}>{n}%</button>)}</div></div>
    <p className="quantum-small">Changing a gate or noise setting clears the previous shot results.</p>
   </div>
   <div className="quantum-state" aria-label="Ideal Bloch sphere plane and state amplitudes">
    <h3>Ideal state · X–Z plane</h3>
    <div className="quantum-sphere" aria-hidden="true"><div className="quantum-equator"/><div className="quantum-meridian"/><span className="q-zero">|0⟩</span><span className="q-one">|1⟩</span><span className="q-plus">+X</span><span className="q-minus">−X</span><div className="quantum-vector" style={{transform:"rotate("+angle+"deg)"}}><i/></div><b/></div>
    <div className="quantum-amplitudes"><div><span>α · |0⟩</span><strong>{amp(result.a)}</strong></div><div><span>β · |1⟩</span><strong>{amp(result.b)}</strong></div></div>
    <p>The ideal state is shown before readout noise. A Z gate can change phase without changing the immediate measurement probabilities.</p>
   </div>
  </div>
  <div className="quantum-measure">
   <div className="quantum-row"><h3>Measurement probabilities</h3><button className="quantum-shoot" onClick={()=>{const next=run+1;setRun(next);setShots(sample(result.p1,3589+next*951))}}>Measure 100 shots</button></div>
   <div className="quantum-hist" aria-live="polite" aria-atomic="true">
    {([0,1] as const).map(bit=>{const p=bit===0?result.p0:result.p1;const observed=shots===null?null:bit===0?shots.zeros:shots.ones;return <div className="quantum-hist-row" key={bit}><strong>|{bit}⟩</strong><div><span>Expected · {pct(p)}</span><div className="quantum-bar"><i style={{width:p*100+"%"}}/></div>{observed!==null&&<><span>Sampled · {observed} / 100</span><div className="quantum-bar quantum-sampled"><i style={{width:observed+"%"}}/></div></>}</div></div>})}
   </div>
   <p>{shots?"The sampled counts use a reproducible pseudo-random draw. Repeating a measurement batch can yield different counts.":"Measure a batch to compare sampled outcomes with the expected distribution."}</p>
  </div>
  <details className="quantum-assumptions"><summary>Model assumptions</summary><p>The simulation uses normalized real amplitudes, starts in |0⟩ and applies ideal H, X and Z gates in order. Measurement probabilities are squared amplitudes. The readout setting mixes the ideal distribution with an unbiased coin flip; it is a simplified measurement model rather than a calibrated physical noise channel. Measurements are independent repetitions of the prepared circuit, not sequential measurements on one qubit. The experiment does not simulate complex phases, entanglement, quantum error correction or actual hardware.</p></details>
  <p className="quantum-caption">Educational classical simulation. No quantum computer or active research program is claimed.</p>
 </section>;
}
