"use client";
import {useState} from "react";
import {allocate,cases,initialQuantity,type CaseId,type Policy} from "./fulfilment";
export default function RetailLab(){
 const [scenario,setScenario]=useState<CaseId>("normal");
 const [quantity,setQuantity]=useState(initialQuantity);
 const [policy,setPolicy]=useState<Policy>("fastest");
 const [partial,setPartial]=useState(false);
 const [reserved,setReserved]=useState(false);
 const result=allocate(scenario,quantity,policy,partial);
 const detail=cases.find(c=>c.id===scenario)!;
 const reset=()=>{setScenario("normal");setQuantity(initialQuantity);setPolicy("fastest");setPartial(false);setReserved(false);};
 return <section className="bf-s-block retail-lab" id="retail-lab" aria-labelledby="retail-lab-title">
  <p className="bf-s-label">Interactive commerce lab</p>
  <h2 id="retail-lab-title">From discovery to delivery.</h2>
  <p className="retail-intro">A customer requests a fictional modular desk lamp. Explore how a commerce platform could coordinate verified inventory, dispatch capacity and customer preferences across three fulfilment locations.</p>
  <div className="retail-scenarios" role="group" aria-label="Supply scenario">{cases.map(c=><button key={c.id} aria-pressed={scenario===c.id} onClick={()=>{setScenario(c.id);setReserved(false)}}>{c.label}</button>)}</div>
  <div className="retail-console">
    <div className="retail-order"><div className="retail-panel-head"><h3>Customer intent</h3><span>Demo order</span></div>
      <div className="retail-product"><div className="retail-lamp" aria-hidden="true"><i/><i/><i/></div><div><strong>Modular desk lamp</strong><small>Fictional SKU · LUM-01</small></div></div>
      <p className="retail-incident">{detail.note}</p>
      <label className="retail-slider">Quantity <strong>{quantity} units</strong><input type="range" min={1} max={12} step={1} value={quantity} onChange={e=>{setQuantity(Number(e.target.value));setReserved(false)}}/></label>
      <label className="retail-policy">Fulfilment preference<select value={policy} onChange={e=>{setPolicy(e.target.value as Policy);setReserved(false)}}><option value="fastest">Earliest complete delivery</option><option value="consolidated">Fewest dispatch locations</option></select></label>
      <label className="retail-check"><input type="checkbox" checked={partial} onChange={e=>{setPartial(e.target.checked);setReserved(false)}}/>Allow partial fulfilment if full quantity is unavailable</label>
      <div className="retail-rule"><strong>Provenance gate</strong><p>Only batches with verified illustrative records can be allocated. Unverified inventory is held back regardless of stock levels.</p></div>
      <div className="retail-actions"><button className="retail-primary" disabled={reserved||result.fulfilled===0} onClick={()=>setReserved(true)}>{reserved?"Reservation confirmed":"Confirm demo reservation"}</button><button disabled={!reserved} onClick={()=>setReserved(false)}>Release reservation</button><button onClick={reset}>Reset</button></div>
      <p className="retail-small">No purchase, payment or actual shipment. Changing an input releases the local demo reservation.</p>
    </div>
    <div className="retail-fulfilment"><div className="retail-panel-head"><h3>{reserved?"Reserved inventory":"Proposed allocation"}</h3><span className="retail-status" data-status={result.status}>{result.status}</span></div>
      <div className="retail-metrics"><div><span>{reserved?"Reserved":"Proposed"} / ordered</span><strong className="retail-served">{result.fulfilled} / {result.requested}</strong></div><div><span>Dispatch groups</span><strong>{result.shipments}</strong></div><div><span>Final delivery</span><strong>{result.latest?`Day ${result.latest}`:"—"}</strong></div></div>
      <div className="retail-stock">{result.nodes.map(p=><article key={p.id}><div className="retail-node-head"><div><h4>{p.name}</h4><small>{p.detail} · Day {p.days}</small></div><span data-verified={p.verified}>{p.verified?"Verified":"On hold"}</span></div>
        <div className="retail-stock-bar" aria-hidden="true"><i style={{width:`${p.stock?p.reserved/p.stock*100:0}%`}}/><i style={{width:`${p.stock?(p.eligible-p.reserved)/p.stock*100:0}%`}}/></div>
        <div className="retail-stock-data"><span>Stock {reserved?p.stock-p.reserved:p.stock}</span><span>Dispatch limit {p.capacity}</span><strong>{reserved?"Reserved":"Planned"} {p.reserved}</strong></div>
        <p>{!p.verified?"Batch verification required.":p.eligible===0?"No dispatchable stock.":`${p.eligible-p.reserved} eligible units remain after allocation.`}</p>
      </article>)}</div>
      <div className="retail-legend"><span><i/>Allocated</span><span><i/>Eligible remainder</span><span><i/>Held or capacity-limited</span></div>
      <div className="retail-summary" aria-live="polite"><strong className="retail-reservation">{reserved?"Reservation active":"Preview only"}</strong><p>{result.unfilled>0?`${result.unfilled} unit${result.unfilled===1?"":"s"} unallocated. ${result.fulfilled===0&&!partial?"Full order required; no inventory reserved.":"Unallocated demand remains outstanding."}`:"All units are allocated to verified, dispatchable inventory."}</p></div>
    </div>
  </div>
  <p className="retail-small">Illustrative stock, provenance and delivery assumptions. The model optimizes independent allocations; it does not verify real supply-chain records, predict logistics, or process payments.</p>
 </section>;
}
