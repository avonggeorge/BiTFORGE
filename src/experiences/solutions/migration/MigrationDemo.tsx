"use client";

import Image from "next/image";
import { useReducer, useState } from "react";
import { batch, choices, healthy, limits, readings, transition, type Phase, type Action } from "./traffic";

export function ServerBridge() {
  const [run, replay] = useState(0);
  return <div className="bf-s-art" aria-hidden="true"
    onPointerEnter={e => { if (e.pointerType === "mouse") replay(n => n + 1); }}
    onPointerDown={() => replay(n => n + 1)}>
    <Image priority unoptimized src="/solutions/migration.webp" width={1536} height={1024} alt=""/>
    <svg key={run} viewBox="0 0 1536 1024" fill="none">
      {["M485 693C775 771 885 312 1100 313", "M479 630C821 753 925 418 1094 421",
        "M500 695C838 822 899 383 1095 365"].map((d,i) =>
        <path key={d} d={d} pathLength="100" style={{animationDelay:i*.31+"s"}}/>)}
    </svg>
  </div>;
}

const guidance: Record<Phase, [string, string]> = {
  baseline: ["Start with a small pilot", "Both servers have the same catalogue. Send 100 of the next 1,000 requests to the new server and check the results."],
  pilot: ["The pilot passed", "Move half the traffic to the new server. Choose the slowdown to see what happens if the database struggles with that load."],
  half: ["Halfway there", "Both checks passed with 500 requests on each server. Move the rest or rehearse switching back."],
  slow: ["Pause the migration", "The new server ran out of database connections. Requests queued and some timed out. Roll back to send the next batch to the original server."],
  rollback: ["Back on the original server", "The original route passed both checks. The new server is on standby. Start another pilot when you’re ready."],
  restored: ["Service recovered", "Traffic is back on the original server. In this simulation, the team can adjust the database connection limit, test it under load and retry the pilot."],
  full: ["All traffic has moved", "Keep the original server ready. Run a second batch of 1,000 requests to check the new server under sustained load."],
  done: ["Migration verified", "Both full batches passed. Keep monitoring through peak hours before retiring the old server. You can replay the migration to try another path."],
};
const labels: Record<Action,string> = {
  pilot:"Move 10%", expand:"Move to 50%", fault:"50% with slowdown", move:"Move to 100%",
  rollback:"Roll back", verify:"Run final check", repair:"Fix and retry at 10%", reset:"Replay migration",
};

function TrafficMap({phase}:{phase:Phase}) {
  const sample = readings[phase];
  const ok = healthy(sample);
  const current = sample.share * batch / 100;
  return <div className="move-board">
    <div className="move-line">
      <h3>Traffic split</h3>
      <span className="move-tag" data-ok={ok}>{ok ? "Checks passed" : "Checks failed"}</span>
    </div>
    <div className="move-diagram">
      <div className="move-source">1,000 requests</div>
      <svg key={phase} viewBox="0 0 400 52" preserveAspectRatio="none" fill="none" aria-hidden="true">
        {[100-sample.share,sample.share].map((load,i) =>
          <g key={i} stroke={i ? "#ff9eb6" : "#7bcaff"} opacity={load ? 1 : .23}>
            <path id={"move-path-"+i} d={i ? "M200 0V8Q200 24 216 24H284Q300 24 300 40V52" : "M200 0V8Q200 24 184 24H116Q100 24 100 40V52"}
              pathLength="100" strokeWidth={load ? 1.6+load*.035 : 1.5} strokeDasharray={load ? undefined : "3 3"}/>
            {load > 0 && <use href={"#move-path-"+i} stroke="#fff" strokeWidth="2.5" strokeDasharray="6 44"/>}
          </g>)}
      </svg>
      <div className="move-nodes">
        {[batch-current,current].map((amount,i) =>
          <div key={i} className="move-node" data-idle={!amount}>
            <span>{i ? "New server" : "Original server"}</span>
            <strong>{amount * 100 / batch}%</strong>
            <span>{amount.toLocaleString("en-US")} requests</span>
          </div>)}
      </div>
    </div>
    <div className="move-metrics">
      <div data-fail={sample.p95 > limits.p95}>Response time (p95)<strong>{sample.p95} ms</strong>Limit {limits.p95} ms</div>
      <div data-fail={sample.errors > limits.errors}>Failed requests<strong>{sample.errors}</strong>Limit {limits.errors} per 1,000</div>
    </div>
  </div>;
}

export function MigrationDemo() {
  const [history,dispatch] = useReducer(transition, ["baseline"] as Phase[]);
  const phase = history[history.length-1];
  const [title,copy] = guidance[phase];
  const sample = readings[phase];
  const actions: Action[] = phase === "done" ? ["reset"] : choices(phase);
  return <section id="migration" className="bf-s-block" aria-labelledby="move-title">
    <p className="bf-s-label">Migration simulator</p>
    <h2 id="move-title">When would you switch back?</h2>
    <p className="sol-intro">Move a read-only product catalogue to a new server. Each step uses 1,000 simulated requests.</p>
    <div className="move-layout">
      <TrafficMap phase={phase}/>
      <div className="move-controls">
        <div className="move-line">
          <span>New server · {sample.share}%</span>
          <button type="button" className="move-reset" onClick={()=>dispatch("reset")}>↻ Reset</button>
        </div>
        <div role="status" aria-atomic="true">
          <span className="move-sr">{sample.share}% on the new server. Response time at the 95th percentile is {sample.p95} milliseconds. {sample.errors} requests failed.</span>
          <h3>{title}</h3><p>{copy}</p>
        </div>
        <div className="move-actions">
          {actions.map((action,i)=><button key={i} type="button" data-action={action}
            onClick={event=>{
              if (i > 0) event.currentTarget.parentElement?.querySelector("button")?.focus({preventScroll:true});
              dispatch(action);
            }}>{labels[action]}</button>)}
        </div>
        <details className="move-history">
          <summary>Migration log</summary>
          <ol>{history.map((entry,i)=>{
            const row = readings[entry];
            return <li key={i}><strong>{row.label} · {row.share}% on new</strong>
              <span>{row.p95} ms p95 · {row.errors} {row.errors===1?"failure":"failures"}</span></li>;
          })}</ol>
          <p>Up to six batches, oldest first. The p95 time is the time within which 95% of requests finished. The limits apply to the whole batch and are fictional.</p>
        </details>
      </div>
    </div>
    <p className="move-note">Switching traffic back only changes where the next requests go. If your application also writes data, you need a separate plan to keep both copies in sync.</p>
  </section>;
}
