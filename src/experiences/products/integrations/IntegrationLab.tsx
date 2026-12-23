"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { advance, begin, guidance, mapEvent, samples, tests, type Run, type Source, type Test } from "./delivery";

export function IntegrationArt() {
  const [run,replay]=useState(0);
  return <div className="bf-s-art" aria-hidden="true"
    onPointerEnter={e=>{if(e.pointerType==="mouse") replay(n=>n+1);}}
    onPointerDown={()=>replay(n=>n+1)}>
    <Image priority unoptimized src="/products/integrations.webp" width={1254} height={1254} alt=""/>
    <svg key={run} viewBox="0 0 1254 1254" fill="none">
      <path pathLength="100" d="M600 569L737 508"/>
      <path pathLength="100" d="M747 596L623 650"/>
    </svg>
  </div>;
}

const icons = {
  network:"M3 5h26v18H3z M10 28h12 M16 23v5 M6 14h5l3-6 4 11 3-5h5",
  cloud:"M9 25a7 7 0 0 1-1-14 9 9 0 0 1 17 2 6 6 0 0 1-1 12Z M16 11v10 M12 17l4 4 4-4",
  api:"M10 8l-7 8 7 8 M22 8l7 8-7 8 M19 5l-6 22",
  desk:"M3 6h26v6a4 4 0 0 0 0 8v6H3v-6a4 4 0 0 0 0-8z M21 9v3m0 3v2m0 3v3 M9 13h7 M9 18h4",
};

function Station({icon,label,value}:{icon:keyof typeof icons;label:string;value:string}) {
  return <div className="ix-station">
    <svg viewBox="0 0 32 32" width="32" height="32" strokeWidth="1.7" stroke="currentColor" strokeLinejoin="round" strokeLinecap="round" fill="none" aria-hidden="true"><path d={icons[icon]}/></svg>
    <div><strong>{label}</strong><span>{value}</span></div>
  </div>;
}

function Signals({run}:{run:Run}) {
  const source=samples[run.source];
  return <div className="ix-signals" key={run.source+run.test+run.phase}
    data-sent={run.attempts>0 && run.phase!=="renewed"} data-received={!!run.ticket}>
    <Station icon={run.source} label={source.source} value={source.event.time_wat+" WAT"}/>
    <i aria-hidden="true"/>
    <Station icon="api" label="Ticket API" value={guidance[run.phase].api}/>
    <i aria-hidden="true"/>
    <Station icon="desk" label="Service desk" value={run.ticket ? run.ticket.id+" · 1 ticket" : "0 tickets"}/>
  </div>;
}

const sourceKeys = Object.keys(samples) as Source[];
const testKeys = Object.keys(tests) as Test[];

function Sources({source,choose}:{source:Source;choose:(s:Source)=>void}) {
  return <div className="ix-switch" role="group" aria-label="Sample event">
    {sourceKeys.map(key=><button key={key} type="button" aria-pressed={source===key}
      onClick={()=>choose(key)}>{samples[key].label}</button>)}
  </div>;
}

function FieldInspector({source,choose}:{source:Source;choose:(s:Source)=>void}) {
  const [raw,setRaw]=useState(false);
  const input=samples[source].event;
  const output=mapEvent(input);
  const json=JSON.stringify(output,null,2)+"\n";
  return <section className="bf-s-block" id="fields" aria-labelledby="ix-fields">
    <p className="bf-s-label">Data exchange</p>
    <div className="ix-row">
      <h2 id="ix-fields">What gets shared?</h2>
      <Sources source={source} choose={choose}/>
    </div>
    <div className="ix-fields">
      <div>
        <p>The event ID stays the same on every attempt. The event type selects the team, and the asset name becomes part of the ticket summary.</p>
        <dl>
          <div><dt>Event ID</dt><dd>{output.external_id}</dd></div>
          <div><dt>Event type</dt><dd>{input.type}</dd></div>
          <div><dt>Assigned team</dt><dd>{output.queue}</dd></div>
        </dl>
        <p className="ix-small">The connector only forwards the listed ticket fields. Internal notes stay at the source. Authentication details never appear in these samples.</p>
        <a href="#delivery" className="bf-s-secondary">Back to delivery <span aria-hidden="true">↑</span></a>
      </div>
      <div className="ix-code">
        <div className="ix-switch" role="group" aria-label="Inspect JSON">
          <button type="button" aria-pressed={raw} onClick={()=>setRaw(true)}>Source event</button>
          <button type="button" aria-pressed={!raw} onClick={()=>setRaw(false)}>Ticket request</button>
        </div>
        <pre aria-label={raw?"Source event JSON":"Ticket request JSON"}><code>{raw ? JSON.stringify(input,null,2) : json}</code></pre>
        <a download={input.event_id+"-ticket.json"} href={"data:application/json;charset=utf-8,"+encodeURIComponent(json)}>
          Download ticket JSON <span aria-hidden="true">↓</span>
        </a>
      </div>
    </div>
    <div className="ix-row ix-bottom">
      <Link className="bf-s-secondary" href="/products/bitflow#workflow">Follow the approval in BitFlow <span aria-hidden="true">↗</span></Link>
      <a className="bf-s-secondary" href="#project">Discuss an integration <span aria-hidden="true">↓</span></a>
    </div>
  </section>;
}

export function IntegrationLab() {
  const [source,choose]=useState<Source>("network");
  const [runs,setRuns]=useState(()=>({network:begin("network","normal"),cloud:begin("cloud","normal")}));
  const run=runs[source];
  const sample=samples[source];
  const step=guidance[run.phase];
  const warning=run.phase==="unknown" || run.phase==="blocked";

  function reset(test:Test) {
    setRuns(previous=>({...previous,[source]:begin(source,test)}));
  }

  function send() {
    setRuns(previous=>{
      const active=previous[source];
      const next=active.phase==="matched" ? begin(source,active.test) : advance(active);
      return {...previous,[source]:next};
    });
  }

  return <>
    <section className="bf-s-block" id="delivery" aria-labelledby="ix-lab">
      <p className="bf-s-label">Delivery simulator</p>
      <div className="ix-row">
        <h2 id="ix-lab">Trace an event.</h2>
        <Sources source={source} choose={choose}/>
      </div>
      <p className="ix-intro">Choose a delivery condition and send a fictional event. Nothing leaves your browser during the simulation.</p>
      <div className="ix-board" data-phase={run.phase} data-warning={warning}>
        <div className="ix-row">
          <div className="ix-conditions" role="group" aria-label="Delivery condition">
            {testKeys.map(test=><button type="button" key={test} aria-pressed={run.test===test}
              onClick={()=>{if(run.test!==test) reset(test);}}>{tests[test]}</button>)}
          </div>
          <button type="button" className="ix-reset" onClick={()=>reset(run.test)} disabled={run.phase==="ready"}>↺ Reset</button>
        </div>
        <Signals run={run}/>
        <div className="ix-trace">
          <div>
            <div role="status" aria-atomic="true">
              <h3>{step.title}</h3>
              <p>{step.text}</p>
              {run.ticket && <p className="ix-team">{run.ticket.id} · {run.ticket.fields.queue}</p>}
            </div>
            <button type="button" className="ix-send" onClick={send}>{step.action} <span aria-hidden="true">→</span></button>
          </div>
          <div className="ix-log">
            <div className="ix-row"><strong>Delivery log</strong><span>Attempts · {run.attempts}</span></div>
            <ol>
              <li>{sample.event.event_id} · {sample.event.detail}</li>
              {run.history.map((entry,i)=><li key={i}>{entry}</li>)}
            </ol>
          </div>
        </div>
      </div>
      <div className="ix-row ix-caption">
        <p className="ix-small">Switching conditions starts a new run. Each sample keeps its own progress until you reload.</p>
        <a className="bf-s-secondary" href="#fields">Inspect API fields <span aria-hidden="true">↓</span></a>
      </div>
    </section>
    <FieldInspector source={source} choose={choose}/>
  </>;
}
