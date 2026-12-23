"use client";
import { useState } from "react";
import {defaults,presets,capacity,snapshot,type Settings} from "./civic";
const outcomeText={
 Ready:"Submit the fictional request to see the published rules applied.",
 Paused:"No request processing occurred beyond the permission check.",
 "Needs evidence":"The request needs corrected evidence or an assisted verification.",
 "Needs revision":"A smaller group or a different facility may be needed.",
 Waitlisted:"No reservation was made. The fictional waitlist outcome is recorded.",
 Received:"The request passed the example checks and is ready for confirmation; it is not a reservation.",
};
export default function CivicLab(){
 const [settings,set]=useState<Settings>(defaults);
 const [submitted,submit]=useState(false);
 const [review,requestReview]=useState(false);
 const state=snapshot(settings,submitted,review);
 const configure=(next:Settings)=>{set(next);submit(false);requestReview(false);};
 const change=<K extends keyof Settings>(key:K,value:Settings[K])=>configure({...settings,[key]:value});
 return <section className="bf-s-block civic-lab" id="civic-lab" aria-labelledby="civic-lab-title">
   <p className="bf-s-label">Interactive citizen services engine</p>
   <h2 id="civic-lab-title">A request you can follow.</h2>
   <p className="civic-intro">Submit a fictional community hall request. Compare digital and assisted channels, inspect the same published rules, and explore how a citizen could seek human review. No real government service or identity is involved.</p>
   <div className="civic-presets" role="group" aria-label="Citizen service scenarios">{presets.map(p=><button key={p.label} type="button" aria-pressed={Object.entries(p.settings).every(([k,v])=>settings[k as keyof Settings]===v)} onClick={()=>configure(p.settings)}>{p.label}</button>)}</div>
   <div className="civic-workbench">
     <div className="civic-request">
       <div className="civic-heading"><h3>Community hall request</h3><span>DEMO-014</span></div>
       <dl className="civic-info"><div><dt>Service</dt><dd>Community space</dd></div><div><dt>Rule set</dt><dd>Example v1.0</dd></div><div><dt>Room capacity</dt><dd>{capacity} places</dd></div></dl>
       <div className="civic-fields">
         <label>Service channel<select value={settings.channel} onChange={e=>change("channel",e.target.value as Settings["channel"])}><option value="digital">Digital self-service</option><option value="assisted">Staff-assisted</option></select></label>
         <label>Processing permission<select value={settings.permission?"yes":"no"} onChange={e=>change("permission",e.target.value==="yes")}><option value="yes">Granted</option><option value="no">Withheld</option></select></label>
         <label>Contact attestation<select value={settings.evidence} onChange={e=>change("evidence",e.target.value as Settings["evidence"])}><option value="verified">Verified</option><option value="missing">Missing</option><option value="revoked">Revoked</option></select></label>
         <label>Group size<select value={settings.attendees} onChange={e=>change("attendees",Number(e.target.value) as Settings["attendees"])}><option value={12}>12 places</option><option value={36}>36 places</option></select></label>
         <label>Requested slot<select value={settings.slot} onChange={e=>change("slot",e.target.value as Settings["slot"])}><option value="open">Open</option><option value="occupied">Occupied</option></select></label>
       </div>
       <p className="civic-small">No name, address, identification number or biometric data is collected. Changing an input starts a new fictional case.</p>
       <div className="civic-actions"><button type="button" className="civic-primary" disabled={submitted} onClick={()=>submit(true)}>Submit demo request</button><button type="button" onClick={()=>configure(defaults)}>Reset</button></div>
       <div className="civic-policy"><h4>Published demo rules</h4><ul><li>Processing permission must be granted.</li><li>Contact attestation must be verified in either channel.</li><li>Group size must be at most {capacity} places.</li><li>Slot must be open for confirmation.</li></ul></div>
     </div>
     <div className="civic-result" aria-live="polite" aria-atomic="true">
       <div className="civic-heading"><h3>Decision trail</h3><span className="civic-status" data-outcome={state.outcome}>{state.outcome}</span></div>
       <p className="civic-result-note">{outcomeText[state.outcome]}</p>
       <ol className="civic-trail">{state.steps.map((step,i)=><li key={step.name} data-state={step.status}><span className="civic-marker" aria-hidden="true">{i+1}</span><div><div className="civic-step-head"><strong>{step.name}</strong><span>{step.status}</span></div><p>{step.detail}</p></div></li>)}</ol>
       <div className="civic-review"><h4>Human review & alternative access</h4><p>{state.reviewed?"A fictional review request has been recorded. The original outcome remains unchanged; no real reviewer has been contacted.":state.canReview?"Ask for a human to examine the original decision trail. This does not override the rules or change the outcome.":state.outcome==="Paused"?"The processing request is paused. General service information can still be obtained through an assisted channel.":"Assisted access uses the same example rules. A review is available after an eligible stopped or waitlisted outcome."}</p><button type="button" disabled={!state.canReview||state.reviewed} onClick={()=>requestReview(true)}>{state.reviewed?"Review requested":"Request demo review"}</button></div>
     </div>
   </div>
   <p className="civic-note">Illustrative administrative workflow only. It does not verify real credentials, adjudicate eligibility, reserve facilities, queue real requests or record an official appeal. No case data is persisted.</p>
 </section>;
}
