"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { advance, owner, scenarios, stages, start, steps, type Phase, type Scenario } from "./workflows";

export function FlowArt() {
  const [run, replay] = useState(0);
  return <div className="bf-s-art" aria-hidden="true"
    onPointerEnter={e=>{if(e.pointerType==="mouse") replay(n=>n+1);}}
    onPointerDown={()=>replay(n=>n+1)}>
    <Image priority unoptimized src="/products/bitflow.webp" width={1254} height={1254} alt=""/>
    <svg key={run} viewBox="0 0 1254 1254" fill="none">
      <path pathLength="100" d="M190 401C173 516 282 530 369 570"/>
      <path pathLength="100" d="M768 452C838 333 959 405 1006 319"/>
      <path pathLength="100" d="M677 744C693 865 816 866 907 898"/>
    </svg>
  </div>;
}

const choices: Scenario[] = ["outage","cloud"];

export function FlowPreview() {
  const [key, select] = useState<Scenario>("outage");
  const [runs, setRuns] = useState(()=>({outage:start("outage"), cloud:start("cloud")}));
  const title = useRef<HTMLHeadingElement>(null);
  const run = runs[key];
  const scenario = scenarios[key];
  const step = steps(key)[run.phase];
  const complete = run.phase === "done";
  const held = run.phase === "issue" || run.phase === "revise";

  function update(to: Phase | "reset") {
    setRuns(previous => ({
      ...previous,
      [key]: to === "reset" ? start(key) : advance(previous[key],to),
    }));
    title.current?.focus({preventScroll:true});
  }

  return <>
    <section id="workflow" className="bf-s-block" aria-labelledby="bfl-demo">
      <p className="bf-s-label">Interactive simulation</p>
      <div className="bfl-row">
        <h2 id="bfl-demo">Run a workflow.</h2>
        <div className="bfl-switch" role="group" aria-label="Choose a workflow">
          {choices.map(id=><button type="button" key={id} aria-pressed={id===key}
            onClick={()=>select(id)}>{scenarios[id].name}</button>)}
        </div>
      </div>
      <p className="bfl-note">Play each role in turn. This simulation sends no approval requests and changes no live systems.</p>
      <div className="bfl-layout" data-phase={run.phase}>
        <ol className="bfl-stages" aria-label="Workflow stages">
          {stages.map((label,i)=><li key={label} aria-current={step.stage===i ? "step" : undefined}
            data-finished={i<step.stage}>
            <span className="bfl-dot" aria-hidden="true">{i<step.stage ? "✓" : "0"+(i+1)}</span>
            <div>{label}<small>{step.stage===i ? owner(run) : scenario.owners[i]}</small></div>
          </li>)}
        </ol>
        <div className="bfl-task">
          <div className="bfl-row">
            <span className="bfl-meta">{scenario.id} · {complete ? "Complete" : held ? "On hold" : "Step "+(step.stage+1)+" of 4"}</span>
            <button type="button" className="bfl-reset" onClick={()=>update("reset")} disabled={run.phase==="request"}>
              <span aria-hidden="true">↺</span> Reset
            </button>
          </div>
          <div role="status" aria-atomic="true">
            <h3 ref={title} tabIndex={-1}>{step.title}</h3>
            <p className="bfl-owner">{complete ? "✓ " : "Assigned to "}{owner(run)}</p>
            <p>{step.copy}</p>
          </div>
          <div className="bfl-actions">
            {step.actions.map(action=><button type="button" key={action.to} data-to={action.to}
              onClick={()=>update(action.to)}>{action.label}</button>)}
            {complete && <a className="bfl-result" href="#history">Review activity <span aria-hidden="true">↓</span></a>}
          </div>
        </div>
      </div>
      <div className="bfl-row bfl-links">
        <Link href={scenario.href} className="bf-s-secondary">{scenario.source} <span aria-hidden="true">↗</span></Link>
        <a href="#history" className="bf-s-secondary">Activity log ({run.log.length}) <span aria-hidden="true">↓</span></a>
      </div>
    </section>
    <section id="history" className="bf-s-block bf-s-split" aria-labelledby="bfl-history">
      <div>
        <p className="bf-s-label">{scenario.name} · {scenario.id}</p>
        <h2 id="bfl-history">Activity log</h2>
        <p className="bfl-note">The most recent action appears first. Switch workflows to compare runs. Reset clears the selected run and reloading clears both.</p>
        <a className="bf-s-secondary" href="#workflow">Back to workflow <span aria-hidden="true">↑</span></a>
      </div>
      <div>
        <ol className="bfl-log" aria-label="Activity, newest first">
          {run.log.map((entry,i)=><li key={key+"-"+(run.log.length-i)}>
            <span aria-hidden="true">0{run.log.length-i}</span>
            <div><strong>{entry.owner}</strong><p>{entry.message}</p></div>
          </li>)}
        </ol>
        <div className="bfl-row bfl-links">
          <Link className="bf-s-secondary" href="/products/bitvault">Explore sample records in BitVault <span aria-hidden="true">↗</span></Link>
          <a href="#project" className="bf-s-secondary">Discuss a workflow <span aria-hidden="true">↓</span></a>
        </div>
      </div>
    </section>
  </>;
}
