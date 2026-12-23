"use client";
import Image from "next/image";
import {useState} from "react";
import {architectures,links,loads,limits,defaults,simulate,compare,type Architecture,type LinkState,type Load} from "./latency";

export function EdgeArt(){
  const [run,replay]=useState(0);
  return <div className="bf-s-art" aria-hidden="true" onPointerEnter={e=>{if(e.pointerType==="mouse")replay(n=>n+1)}} onPointerDown={()=>replay(n=>n+1)}>
    <Image priority unoptimized width={1254} height={1254} src="/technology/edge-computing.webp" alt=""/>
    <div className="edge-pulses" key={run}>{Array.from({length:5},(_,i)=><i key={i} style={{left:16+i*17+"%",animationDelay:i*.13+"s"}}/>)}</div>
  </div>;
}

export function EdgeLab(){
  const [link,setLink]=useState<LinkState>(defaults.link);
  const [load,setLoad]=useState<Load>(defaults.load);
  const [architecture,setArchitecture]=useState<Architecture>(defaults.architecture);
  const result=simulate(architecture,link,load);
  const wan=links.find(l=>l.id===link)!;
  const chosen=architectures.find(a=>a.id===architecture)!;
  function reset(){setLink(defaults.link);setLoad(defaults.load);setArchitecture(defaults.architecture);}
  return <section className="bf-s-block edge-lab" id="latency" aria-labelledby="latency-title">
    <p className="bf-s-label">Interactive latency lab · Campus sensor network</p>
    <div className="edge-row"><h2 id="latency-title">Where should the processing happen?</h2><button className="edge-reset" onClick={reset}>↺ Reset</button></div>
    <p className="edge-intro">Compare three architectures for the same one-second batch of noncritical building sensor events. Try a congested link, a WAN outage or a higher event load. The response target is {limits.deadline} ms per served event.</p>
    <div className="edge-row edge-controls">
      <div><span>WAN condition</span><div className="bf-s-filters" role="group" aria-label="WAN condition">{links.map(l=><button key={l.id} aria-pressed={link===l.id} onClick={()=>setLink(l.id)}>{l.name}</button>)}</div></div>
      <div><span>Events per second</span><div className="bf-s-filters" role="group" aria-label="Events per second">{loads.map(n=><button key={n} aria-pressed={n===load} onClick={()=>setLoad(n)}>{n}</button>)}</div></div>
    </div>
    <div className="edge-compare" role="group" aria-label="Compare and select an architecture">
      <div className="edge-row"><h3>Response target · {limits.deadline} ms</h3><span className="edge-link-state">{wan.rtt===null?"WAN unavailable":wan.rtt+" ms WAN round trip"}</span></div>
      <div className="edge-legend"><span><i data-kind="onTime"/> On time</span><span><i data-kind="late"/> Late</span><span><i data-kind="unserved"/> Unserved</span></div>
      {compare(link,load).map(a=><button className="edge-choice" aria-pressed={architecture===a.id} key={a.id} onClick={()=>setArchitecture(a.id)} aria-label={a.name+", "+a.onTime+" on time, "+a.late+" late, "+a.unserved+" unserved"}>
        <span className="edge-choice-title"><strong>{a.name}</strong><small>{a.description}</small></span>
        <span className="edge-stack" aria-hidden="true"><i data-kind="onTime" style={{width:100*a.onTime/load+"%"}}/><i data-kind="late" style={{width:100*a.late/load+"%"}}/><i data-kind="unserved" style={{width:100*a.unserved/load+"%"}}/></span>
        <span className="edge-count"><strong>{a.onTime}/{load}</strong><small>on time</small></span>
      </button>)}
    </div>
    <div className="edge-layout">
      <div className="edge-board">
        <div className="edge-row"><h3>Event path</h3><span className="edge-mode">{chosen.name}</span></div>
        <div className="edge-origin"><span>Campus sensor events</span><strong>{load} events/s</strong></div>
        <div className="edge-branches" aria-hidden="true"><i/><i/></div>
        <div className="edge-nodes">
          <div className="edge-node" data-active={result.local>0}><span>Local gateway</span><div className="edge-device" aria-hidden="true"><i/><i/><i/></div><strong>{result.local} / {limits.edge}</strong><small>events/s processed</small><span>{result.local?limits.edgeLatency+" ms":"Not used"}</span></div>
          <div className="edge-node" data-active={result.remote>0}><span>Cloud processor</span><div className="edge-device edge-server" aria-hidden="true"><i/><i/><i/></div><strong>{result.remote} / {limits.cloud}</strong><small>events/s processed</small><span>{wan.rtt===null?"WAN offline":result.remote?result.cloudLatency+" ms":"Not used"}</span></div>
        </div>
        <p className="edge-event-count">{result.unserved} events unserved in this one-second window.</p>
      </div>
      <div className="edge-outcome" aria-live="polite" aria-atomic="true">
        <p className="bf-s-label">Selected architecture</p><h3>{chosen.name}</h3>
        <dl><div><dt>On-time events</dt><dd>{result.onTime}<small> / {load}</small></dd></div><div><dt>Mean latency, served</dt><dd>{result.mean??"—"}{result.mean!==null&&<small> ms</small>}</dd></div><div><dt>Late events</dt><dd>{result.late}</dd></div><div><dt>Unserved events</dt><dd>{result.unserved}</dd></div></dl>
        <p>{result.unserved===load?"No events are processed in this scenario.":result.unserved>0?"Some events exceed available capacity or cannot reach the selected processor.":result.late>0?"All events are processed, but some miss the response target.":"All events are processed within the response target."}</p>
        {result.served>0&&result.late>0&&<p>Mean latency includes late responses and excludes unserved events.</p>}
      </div>
    </div>
    <details className="edge-assumptions"><summary>Simulation assumptions</summary><p>Each one-second window contains independent events. The local gateway can accept 80 events/s, with a fixed modeled latency of 20 ms (4 ms local round trip and 16 ms processing). The cloud can accept 200 events/s and adds 30 ms of processing to a 35 ms or 180 ms WAN round trip. During a WAN outage, the cloud cannot accept events. Hybrid processing fills local capacity before routing overflow. Offered events beyond available capacity are unserved in this window. The model does not queue, retry, synchronize data or model bandwidth limits, varying processing times, dependencies or future recovery. All figures are illustrative, not measurements or service guarantees.</p></details>
    <p className="edge-caption">Local educational simulation. No actual network requests or device measurements.</p>
  </section>;
}
