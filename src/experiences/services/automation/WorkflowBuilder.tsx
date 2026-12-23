"use client";

import Image from "next/image";
import { useState, type FormEvent } from "react";
import { evaluate, preset, rules, triggers, validNumber, type Result, type Settings } from "./workflows";

const paths = [
  "M422 880 Q510 957 695 902 C851 859 1109 811 1190 653",
  "M1232 378 Q1295 432 1281 484",
  "M725 124 Q905 46 1016 123",
  "M389 358 C236 423 113 581 248 682",
];

export function AutomationArt() {
  const [sequence, replay] = useState(0);
  return <div className="bf-s-art" aria-hidden="true"
    onPointerEnter={e => { if (e.pointerType === "mouse") replay(n => n + 1); }}
    onPointerDown={() => replay(n => n + 1)}>
    <Image priority unoptimized src="/services/automation.webp" alt="" width={1536} height={1024} />
    <svg key={sequence} viewBox="0 0 1536 1024" fill="none">
      {paths.map((d,i) => <path key={d} d={d} className="wf-orbit" pathLength="100"
        style={{animationDelay: i * .21 + "s"}}/>)}
      <path d="M824 338L739 486H814L722 651" pathLength="100" className="wf-charge" />
      <path d="M1207 578L1237 607L1293 539" pathLength="100" className="wf-confirm"/>
    </svg>
  </div>;
}

function StepIcon({ index }: { index:number }) {
  return <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
    {index===0 && <path d="M13 2L4 14h7l-1 8 10-13h-8z"/>}
    {index===1 && <><rect x="2" y="3" width="5" height="5" rx="1"/><rect x="17" y="3" width="5" height="5" rx="1"/>
      <rect x="17" y="16" width="5" height="5" rx="1"/><path d="M7 5.5h10M11 5.5v10a3 3 0 0 0 3 3h3"/></>}
    {index===2 && <path d="M21.5 2.5L2 10l8 4 4 8zM10 14L21.5 2.5"/>}
  </svg>;
}

function StepTitle({ index, label, status }: {index:number; label:string; status?:string}) {
  return <div className="wf-step-title">
    <span className="wf-symbol"><StepIcon index={index}/></span>
    <label htmlFor={["wf-event","wf-rule","wf-action"][index]}>{label}</label>
    <span className="wf-flag">{status ?? "0" + (index + 1)}</span>
  </div>;
}

function ValueField({ name, label, unit, value, update }: {
  name:string; label:string; unit:string; value:string; update:(value:string)=>void;
}) {
  const invalid = !validNumber(value);
  return <div className="wf-number">
    <label htmlFor={name}>{label}</label>
    <div>
      <input id={name} type="text" inputMode="numeric" required autoComplete="off"
        aria-invalid={invalid} aria-describedby={invalid ? name + "-error" : name + "-unit"}
        value={value} onChange={e => update(e.currentTarget.value)}/>
      <span id={name+"-unit"}>{unit}</span>
    </div>
    {invalid && <small id={name+"-error"}>Enter a whole number from 0 to 99999999 using digits only.</small>}
  </div>;
}

type Run = Result & { id:number };

export function WorkflowBuilder() {
  const [settings, setSettings] = useState(() => preset(0));
  const [runs, setRuns] = useState<Run[]>([]);
  const [current, setCurrent] = useState<Run|null>(null);
  const trigger = triggers[settings.trigger];
  const valid = validNumber(settings.value) && validNumber(settings.threshold);

  function edit(patch: Partial<Settings>) {
    setSettings(previous => ({ ...previous, ...patch }));
    setCurrent(null);
  }
  function run(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const result = evaluate(settings);
    if (!result) return;
    const next = { ...result, id: (runs[0]?.id ?? 0) + 1 };
    setRuns([next,...runs.slice(0,2)]);
    setCurrent(next);
  }
  function reset() {
    edit(preset(0));
    setRuns([]);
  }

  const status = current ? current.passed ? "passed" : "skipped" : "ready";
  return <section className="bf-s-block" id="builder" aria-labelledby="wf-heading">
    <div className="wf-head">
      <h2 id="wf-heading">Workflow builder</h2>
      <button type="button" className="wf-reset" onClick={reset}><span aria-hidden="true">↺</span> Reset demo</button>
    </div>
    <p className="wf-intro" id="wf-guide">Choose a trigger, set a rule and test the action. This simulation runs locally and sends nothing.</p>
    <form className="wf-board" aria-labelledby="wf-heading" aria-describedby="wf-guide" onSubmit={run} data-run={status}>
      <div className="wf-steps">
        <div className="wf-node wf-trigger">
          <StepTitle index={0} label="Trigger" status={current ? "Received" : undefined}/>
          <select id="wf-event" value={settings.trigger} onChange={e => edit(preset(Number(e.target.value)))}>
            {triggers.map((t,i) => <option key={t.name} value={i}>{t.name}</option>)}
          </select>
          <ValueField name="wf-value" label={trigger.field} unit={trigger.unit} value={settings.value}
            update={value => edit({ value })}/>
        </div>
        <div className="wf-connector" aria-hidden="true"><i key={current?.id ?? 0}/></div>
        <div className="wf-node wf-condition">
          <StepTitle index={1} label="Condition" status={current ? current.passed ? "Matched" : "No match" : undefined}/>
          <select id="wf-rule" value={settings.rule} onChange={e => edit({rule:Number(e.target.value)})}>
            {rules.map((test,i) => <option key={test.name} value={i}>{test.name}</option>)}
          </select>
          <ValueField name="wf-threshold" label="Threshold" unit={trigger.unit} value={settings.threshold}
            update={threshold => edit({ threshold })}/>
        </div>
        <div className="wf-connector" aria-hidden="true"><i key={current?.id ?? 0}/></div>
        <div className="wf-node wf-action">
          <StepTitle index={2} label="Action" status={current ? current.passed ? "Simulated" : "Skipped" : undefined}/>
          <select id="wf-action" value={settings.action} onChange={e => edit({action:Number(e.target.value)})}>
            {trigger.actions.map(([name],i) => <option key={name} value={i}>{name}</option>)}
          </select>
          <p>{trigger.actions[settings.action][1]}</p>
        </div>
      </div>
      <div className="wf-test">
        <button type="submit" disabled={!valid}>
          <svg width="14" height="16" viewBox="0 0 14 16" fill="currentColor" aria-hidden="true"><path d="M1 1L13 8L1 15Z"/></svg>
          Run workflow
        </button>
        <div role="status" aria-atomic="true">
          <strong>{!valid ? "Check the inputs" : current ? current.passed ? "Action simulated" : "Action skipped" : "Ready to test"}</strong>
          <p>{!valid ? "Both fields need a valid whole number." : current
            ? current.reason + (current.passed ? " The condition matched." : " The condition did not match.")
            : "Run the sample event to see whether it meets your condition."}</p>
        </div>
      </div>
    </form>
    {runs.length > 0 && <div className="wf-log">
      <h3>Recent test runs</h3>
      <ol>
        {runs.map(result => <li key={result.id} data-passed={result.passed}>
          <span>#{result.id} · {result.trigger}</span>
          <span>{result.comparison}</span>
          <span>{result.action}</span>
          <strong>{result.passed ? "Simulated" : "Skipped"}</strong>
        </li>)}
      </ol>
    </div>}
  </section>;
}
