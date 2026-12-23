"use client";
import { useState } from "react";
import { defaults, opening, presets, snapshot, type Settings } from "./transaction";

const format=(n:number)=>n.toLocaleString("en-US");
export default function FinanceEngine() {
  const [settings,setSettings]=useState<Settings>(defaults);
  const [progress,setProgress]=useState(0);
  const state=snapshot(settings,progress);
  const configure=(next:Settings)=>{setSettings(next);setProgress(0);};
  const change=<K extends keyof Settings>(key:K,value:Settings[K])=>configure({...settings,[key]:value});
  return <section className="bf-s-block finance-engine" id="transaction-engine" aria-labelledby="finance-engine-title">
    <p className="bf-s-label">Interactive settlement lab</p>
    <h2 id="finance-engine-title">Follow the money. Verify the trust.</h2>
    <p className="finance-intro">Run a fictional transfer step by step, then change its conditions to see how authorization, policy, funds and settlement affect the outcome. Credits are fictional units, not real currency.</p>
    <div className="finance-presets" role="group" aria-label="Transaction scenarios">
      {presets.map(p=><button key={p.label} type="button" aria-pressed={Object.entries(p.settings).every(([k,v])=>settings[k as keyof Settings]===v)} onClick={()=>configure(p.settings)}>{p.label}</button>)}
    </div>
    <div className="finance-workbench">
      <div className="finance-console">
        <h3>Transaction intent</h3>
        <div className="finance-intent">
          <div><span>Sender</span><strong>Atlas Treasury</strong></div>
          <span className="finance-intent-arrow" aria-hidden="true">→</span>
          <div><span>Recipient</span><strong>Meridian Supply</strong></div>
        </div>
        <div className="finance-fields">
          <label>Transfer amount<select value={settings.amount} onChange={e=>change("amount",Number(e.target.value) as Settings["amount"])}><option value={2400}>2,400 credits</option><option value={12000}>12,000 credits</option></select></label>
          <label>Credential<select value={settings.credential} onChange={e=>change("credential",e.target.value as Settings["credential"])}><option value="valid">Valid</option><option value="revoked">Revoked</option></select></label>
          <label>Beneficiary<select value={settings.beneficiary} onChange={e=>change("beneficiary",e.target.value as Settings["beneficiary"])}><option value="known">Known</option><option value="new">New</option></select></label>
          <label>Independent review<select value={settings.review} onChange={e=>change("review",e.target.value as Settings["review"])}><option value="pending">Not recorded</option><option value="approved">Approved</option><option value="rejected">Rejected</option></select></label>
          <label>Settlement rail<select value={settings.rail} onChange={e=>change("rail",e.target.value as Settings["rail"])}><option value="available">Available</option><option value="unavailable">Unavailable</option></select></label>
        </div>
        <p className="finance-hint">Changing any input starts a fresh simulation using the original balances. Review selection represents a hypothetical independent decision, not a way to bypass authorization.</p>
        <div className="finance-run">
          <button type="button" className="finance-primary" disabled={state.complete} onClick={()=>setProgress(state.total)}>Run transaction</button>
          <button type="button" disabled={state.complete} onClick={()=>setProgress(n=>Math.min(n+1,state.total))}>Next stage</button>
          <button type="button" onClick={()=>configure(defaults)}>Reset</button>
        </div>
      </div>
      <div className="finance-pipeline" aria-live="polite" aria-atomic="true">
        <div className="finance-pipeline-head"><h3>Transaction lifecycle</h3><span className="finance-status" data-status={state.outcome}>{state.outcome}</span></div>
        <ol className="finance-stages">
          {state.stages.map((s,i)=><li key={s.name} data-status={s.status}><span className="finance-stage-marker" aria-hidden="true">{i+1}</span><div><div className="finance-stage-head"><strong>{s.name}</strong><span>{s.status}</span></div><p>{s.detail}</p></div></li>)}
        </ol>
        <div className="finance-ledger">
          <h4>Simulated ledger</h4>
          <div className="finance-balances"><div><span>Sender balance</span><strong>{format(state.balances.sender)}</strong><small>{state.settled?"−"+format(settings.amount):"No debit"}</small></div><div><span>Recipient balance</span><strong>{format(state.balances.receiver)}</strong><small>{state.settled?"+"+format(settings.amount):"No credit"}</small></div></div>
          <p>Total: {format(state.balances.sender+state.balances.receiver)} credits · opening total {format(opening.sender+opening.receiver)}</p>
        </div>
      </div>
    </div>
    <p className="finance-note">Educational simulation only. It uses deterministic sample rules, not a production fraud model, identity service, payment provider or actual settlement network.</p>
  </section>;
}
