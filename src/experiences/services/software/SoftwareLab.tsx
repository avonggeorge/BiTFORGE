"use client";

import { useState, type ReactNode } from "react";

const demos = [
  {
    tab: "School portal",
    title: "Publish a report card",
    intro: "Teachers enter marks once. The portal calculates the average and makes the report available to the student when the teacher publishes it.",
    instructions: "Change a score from 0 to 100, then publish the report to see the student view.",
    colour: "#bc9aff",
  },
  {
    tab: "IT support",
    title: "Route a support ticket",
    intro: "A support desk gives staff one place to report faults. Each ticket records who owns the issue and when the team closes it.",
    instructions: "Choose a team to take the ticket, then mark the issue as resolved.",
    colour: "#7bdcff",
  },
  {
    tab: "Inventory",
    title: "Reserve equipment",
    intro: "A shared stock register shows what the warehouse can still issue after project teams reserve equipment.",
    instructions: "Enter the number of access points you need. Reserve them or release them back into stock.",
    colour: "#67e9cb",
  },
] as const;

function DemoBar({children,done=false}:{children:ReactNode;done?:boolean}) {
  return <span className="sw-status" data-done={done}>{children}</span>;
}

const subjects = ["Mathematics","English","Chemistry"];
function School(){
  const [marks,setMarks]=useState(["84","72","90"]);
  const [published,setPublished]=useState(false);
  const valid=marks.every(mark=>mark!=="" && Number.isInteger(+mark) && +mark>=0 && +mark<=100);
  const average=valid?(marks.reduce((sum,mark)=>sum+Number(mark),0)/marks.length).toFixed(1)+"%":"—";
  return <form onSubmit={e=>{
    e.preventDefault();
    if(valid) setPublished(true);
  }}>
    <div className="sw-title"><strong>Term report</strong>
      <DemoBar done={published}>{published?"Published":"Draft"}</DemoBar>
    </div>
    <p className="sw-context">{published?"Student view":"Teacher view"} · SS 2 · First term</p>
    <div className="sw-marks">
      {subjects.map((subject,i)=><div key={subject}>
        <span>{subject}</span>
        <div className="sw-track" aria-hidden="true">
          <i style={{width:Math.max(0,Math.min(100,Number(marks[i])))+"%"}}/>
        </div>
        {published?<strong>{Number(marks[i])}%</strong>:
          <input type="number" min="0" max="100" required step="1" aria-label={subject+" score out of 100"}
            value={marks[i]} onChange={e=>{
              const value=e.currentTarget.value;
              setMarks(previous=>previous.map((mark,index)=>index===i?value:mark));
            }}/>}
      </div>)}
    </div>
    <div className="sw-outcome">
      <span aria-live="polite">{published?"Published average":"Average"} <strong>{average}</strong></span>
      {published?<button type="button" key="edit" onClick={()=>setPublished(false)}>Edit scores</button>:
        <button type="submit" key="publish">Publish report</button>}
    </div>
  </form>;
}

function Support(){
  const [team,setTeam]=useState("Network operations");
  const [state,setState]=useState<"Open"|"Assigned"|"Resolved">("Open");
  return <div>
    <div className="sw-title"><strong>Ticket BF-104</strong>
      <DemoBar done={state==="Resolved"}>{state}</DemoBar>
    </div>
    <p className="sw-context">Main office · Second floor</p>
    <div className="sw-event">
      <strong>Wi-Fi keeps disconnecting</strong>
      <p>Three workstations lose connection during video calls.</p>
    </div>
    <label className="sw-team">Assigned team
      <select value={team} onChange={e=>setTeam(e.currentTarget.value)} disabled={state!=="Open"}>
        <option>Network operations</option><option>IT support</option><option>Field engineering</option>
      </select>
    </label>
    <div className="sw-outcome">
      <span role="status">{state==="Open"?"Awaiting assignment":state==="Assigned"?"Assigned to "+team:"Resolved by "+team}</span>
      <button type="button" onClick={()=>setState(state==="Open"?"Assigned":state==="Assigned"?"Resolved":"Open")}>
        {state==="Open"?"Assign ticket":state==="Assigned"?"Mark resolved":"Reopen ticket"}
      </button>
    </div>
  </div>;
}

const total=24;
function Inventory(){
  const [reserved,setReserved]=useState(0);
  const [quantity,setQuantity]=useState("6");
  const available=total-reserved;
  return <form onSubmit={e=>{
    e.preventDefault();
    const count=Number(quantity);
    if(!Number.isInteger(count)||count<1||count>available) return;
    setReserved(reserved+count);
    setQuantity(available===count?"":String(Math.min(count,available-count)));
  }}>
    <div className="sw-title"><strong>Access points</strong><DemoBar>{total} in stock</DemoBar></div>
    <p className="sw-context">Equipment store · Wireless</p>
    <div className="sw-stock" aria-hidden="true">
      {Array.from({length:total},(_,i)=><i key={i} data-held={i<reserved}/>)}
    </div>
    <div className="sw-balance" role="status">
      <strong>{reserved} reserved</strong><span>{available} available</span>
    </div>
    <div className="sw-outcome">
      {available>0?<label>Quantity
        <input type="number" min="1" max={available} step="1" required value={quantity}
          onChange={e=>setQuantity(e.currentTarget.value)}/>
      </label>:<span>All units reserved</span>}
      {reserved>0 && <button className="sw-link" type="button"
        onClick={()=>{setReserved(0);setQuantity("6");}}>Release all</button>}
      {available>0 && <button type="submit">Reserve</button>}
    </div>
  </form>;
}

export default function SoftwareLab(){
  const [active,setActive]=useState(0);
  const [reset,setReset]=useState([0,0,0]);
  const demo=demos[active];
  return <section id="demos" className="bf-s-block" aria-labelledby="lab-title">
    <div className="bf-s-filterrow">
      <h2 id="lab-title">Software in action</h2>
      <div className="bf-s-filters" role="group" aria-label="Choose a demo">
        {demos.map((item,i)=><button key={item.tab} type="button" aria-pressed={active===i}
          aria-controls="sw-workspace" onClick={()=>setActive(i)}>{item.tab}</button>)}
      </div>
    </div>
    <div className="sw-lab" id="sw-workspace" style={{"--sw-tint":demo.colour} as React.CSSProperties}>
      <div className="sw-intro" aria-live="polite">
        <p className="bf-s-label">{demo.tab}</p>
        <h3>{demo.title}</h3>
        <p>{demo.intro}</p>
        <p className="sw-instruction">{demo.instructions}</p>
      </div>
      <div className="sw-window">
        <div className="sw-toolbar">
          <span><i aria-hidden="true"/>Sample data</span>
          <button type="button" onClick={()=>setReset(values=>values.map((n,i)=>i===active?n+1:n))}>
            <span aria-hidden="true">↺</span> Reset demo
          </button>
        </div>
        {[School,Support,Inventory].map((Example,i)=>
          <div key={i} hidden={i!==active} className="sw-example">
            <Example key={reset[i]}/>
          </div>
        )}
      </div>
    </div>
  </section>;
}
