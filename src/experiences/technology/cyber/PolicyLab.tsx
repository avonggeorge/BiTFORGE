"use client";
import Image from "next/image";
import {useState} from "react";
import {roles,resources,controls,defaults,evaluate,inspect,type Role,type Resource,type Controls} from "./policy";

export function CyberArt(){
  const [run,replay]=useState(0);
  return <div className="bf-s-art" aria-hidden="true" onPointerEnter={e=>{if(e.pointerType==="mouse")replay(n=>n+1)}} onPointerDown={()=>replay(n=>n+1)}>
    <Image priority unoptimized width={1254} height={1254} src="/technology/cybersecurity.webp" alt=""/>
    <div className="cyber-sweep" key={run}><i/><i/></div>
  </div>;
}

export function PolicyLab(){
  const [policy,setPolicy]=useState<Controls>(defaults.policy);
  const [verified,setVerified]=useState(defaults.verified);
  const [role,setRole]=useState<Role>(defaults.role);
  const [resource,setResource]=useState<Resource>(defaults.resource);
  const result=inspect(policy,verified);
  const selected=evaluate(policy,role,resource,verified);
  const title=roles.find(r=>r.id===role)!.name+" → "+resources.find(r=>r.id===resource)!.name;
  function reset(){setPolicy(defaults.policy);setVerified(defaults.verified);setRole(defaults.role);setResource(defaults.resource);}
  return <section id="policy" className="bf-s-block cyber-lab" aria-labelledby="policy-title">
    <p className="bf-s-label">Interactive access lab · Campus network</p>
    <div className="cyber-row"><h2 id="policy-title">Who should get through?</h2><button className="cyber-reset" onClick={reset}>↺ Reset</button></div>
    <p className="cyber-intro">Configure the simulated gateway. Guest, staff and network admin roles need different permissions. Select any cell to inspect the decision and compare it with the intended policy.</p>
    <div className="cyber-controls" role="group" aria-label="Gateway controls">
      {controls.map(control=><label key={control.id} className="cyber-control" data-on={policy[control.id]}>
        <span className="cyber-control-head"><strong>{control.label}</strong><input type="checkbox" checked={policy[control.id]} onChange={e=>setPolicy(p=>({...p,[control.id]:e.target.checked}))}/></span>
        <small>{control.detail}</small>
      </label>)}
    </div>
    <div className="cyber-row cyber-session">
      <div><h3>Session state</h3><p>Apply this state to every request in the matrix.</p></div>
      <div className="bf-s-filters" role="group" aria-label="Session state">
        <button aria-pressed={verified} onClick={()=>setVerified(true)}>Verified</button>
        <button aria-pressed={!verified} onClick={()=>setVerified(false)}>Unverified</button>
      </div>
    </div>
    <div className="cyber-metrics" aria-live="polite" aria-atomic="true">
      <div><strong>{result.matched}<small> / 12</small></strong><span>Correct decisions</span></div>
      <div data-alert={result.excess>0}><strong>{result.excess}</strong><span>Excess permissions</span></div>
      <div><strong>{result.cells.filter(c=>!["records","console"].includes(c.resource)&&c.allowed).length}<small> / 6</small></strong><span>Public paths allowed</span></div>
    </div>
    <div className="cyber-layout">
      <div className="cyber-board">
        <h3>Access matrix</h3>
        <div className="cyber-table">
          <table>
            <thead><tr><th scope="col">Resource</th>{roles.map(r=><th scope="col" key={r.id}>{r.name}</th>)}</tr></thead>
            <tbody>{resources.map(res=><tr key={res.id}><th scope="row">{res.name}<small>{res.detail}</small></th>{roles.map(r=>{
              const cell=evaluate(policy,r.id,res.id,verified);
              return <td key={r.id}><button data-outcome={cell.outcome} aria-pressed={role===r.id&&resource===res.id} aria-label={r.name+" to "+res.name+": "+(cell.allowed?"Allowed":"Denied")+", "+(cell.outcome==="match"?"matches policy":cell.outcome==="excess"?"excess permission":"required access blocked")} onClick={()=>{setRole(r.id);setResource(res.id)}}>
                <span aria-hidden="true">{cell.allowed?"✓":"×"} </span>{cell.allowed?"Allow":"Deny"}{cell.outcome!=="match"&&<small>{cell.outcome==="excess"?"Excess":"Blocked"}</small>}
              </button></td>;
            })}</tr>)}</tbody>
          </table>
        </div>
        <p className="cyber-legend"><span><i/> Matches intended policy</span><span><i/> Policy violation</span></p>
      </div>
      <div className="cyber-detail" aria-live="polite" aria-atomic="true">
        <p className="bf-s-label">Selected request</p>
        <h3>{title}</h3>
        <div className="cyber-decision" data-outcome={selected.outcome}><span>{selected.allowed?"Allowed":"Denied"}</span><small>{selected.outcome==="match"?"Matches policy":selected.outcome==="excess"?"Excess permission":"Required access blocked"}</small></div>
        <ul className="cyber-rules">
          {selected.rules.map(rule=><li key={rule.id}><span>{rule.label}</span><strong data-blocked={rule.blocked}>{rule.blocked?"Blocked":rule.id==="role"?!policy.roleAccess?"Off":"Pass":rule.id==="segment"?!policy.segment?"Off":"Pass":!policy.verify?"Off":"Pass"}</strong></li>)}
        </ul>
        <p>Intended decision: <strong>{selected.target?"allow":"deny"}.</strong> {selected.outcome==="excess"?"Review the controls above to close this access gap.":selected.outcome==="disrupted"?"Review which control is blocking a required path.":"The configured controls produce the expected result for this request."}</p>
      </div>
    </div>
    <details className="cyber-assumptions"><summary>Intended access policy and assumptions</summary>
      <p>Internet and the public learning portal are available to all roles. Staff records are restricted to verified staff sessions. The network console is restricted to verified network administrators. An administrator has no automatic access to staff records. The lab assumes role and session labels are supplied by a trusted identity system, either verifies them or ignores them according to the selected controls, and denies a request if any enabled control blocks it. It does not model authentication, real VLANs, protocols, lateral movement, vulnerabilities or enforcement on live systems.</p>
    </details>
    <p className="cyber-caption">Fictional local simulation. No traffic is scanned, generated or blocked on a real network.</p>
  </section>;
}
