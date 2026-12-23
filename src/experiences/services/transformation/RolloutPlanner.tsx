"use client";

import Image from "next/image";
import { useState } from "react";
import { advice, duration, estimate, examples, fields, preset, valid, type Inputs } from "./model";

const traces = [
  "M336 150C411 152 421 217 504 231",
  "M355 318C401 330 415 371 462 382",
  "M237 395C276 402 328 444 365 452M411 471Q470 485 528 480",
  "M322 514Q394 562 484 540",
  "M315 692C376 698 405 622 499 610S612 599 660 572",
  "M442 758Q531 799 590 774",
  "M892 514L1076 418 1118 356 1160 301",
];

export function TransformationArt() {
  const [sequence, replay] = useState(0);
  return <div className="bf-s-art" aria-hidden="true"
    onPointerEnter={e => { if (e.pointerType === "mouse") replay(n => n + 1); }}
    onPointerDown={() => replay(n => n + 1)}>
    <Image priority unoptimized src="/services/transformation.webp" alt="" width={1536} height={1024}/>
    <svg key={sequence} viewBox="0 0 1536 1024" fill="none">
      {traces.map((d,i) => <path key={d} d={d} pathLength="100" style={{animationDelay:i * .13 + "s"}}/>)}
      <circle cx="890" cy="504" r="43" fill="white"/>
    </svg>
  </div>;
}

function Comparison({ inputs, index }: { inputs: Inputs; index: number }) {
  const result = estimate(inputs);
  if (!result) return <div className="dt-compare" role="status">
    <h3>Check your figures</h3>
    <p>Enter a valid number in each field to see the weekly comparison.</p>
  </div>;

  const {before, remaining, digital, after, delta, widths, outcome} = result;
  const [phase, next] = advice(index, inputs.share, delta);
  return <>
    <div className="dt-compare" data-outcome={outcome}>
      <div aria-live="polite" aria-atomic="true">
        <p className="bf-s-label">Estimated weekly impact</p>
        <h3>{delta === 0 ? "No change" : <><em>{duration(delta)}</em> {outcome}</>}</h3>
        <div className="dt-chart">
          <div>Current process <strong>{duration(before)}</strong></div>
          <div className="dt-track" aria-hidden="true"><i style={{width:widths[0]+"%",minWidth:widths[0] ? 1 : 0}}/></div>
          <div>Planned mix <strong>{duration(after)}</strong></div>
          <div className="dt-track" aria-hidden="true">
            <i style={{width:widths[1]+"%",minWidth:widths[1] ? 1 : 0}}/><i style={{width:widths[2]+"%",minWidth:widths[2] ? 1 : 0}}/>
          </div>
          <div className="dt-key"><span>Manual · {duration(remaining)}</span><span>Digital · {duration(digital)}</span></div>
        </div>
      </div>
    </div>
    <div className="dt-advice">
      <strong>{phase}</strong><p>{next}</p>
    </div>
  </>;
}

export function RolloutPlanner() {
  const [index, setIndex] = useState(0);
  const [values, setValues] = useState(() => examples.map((_,i) => preset(i)));
  const inputs = values[index];

  function update(patch: Partial<Inputs>) {
    setValues(previous => previous.map((item,i) => i === index ? {...item,...patch} : item));
  }
  function reset() {
    setValues(examples.map((_,i) => preset(i)));
    setIndex(0);
  }

  return <section id="planner" className="bf-s-block" aria-labelledby="dt-heading">
    <div className="dt-title">
      <h2 id="dt-heading">Rollout planner</h2>
      <button className="dt-reset" type="button" onClick={reset}><span aria-hidden="true">↺</span> Reset all</button>
    </div>
    <p className="dt-intro">Choose a process and adjust the sample figures to see how much staff time it could take each week.</p>
    <div className="dt-board">
      <div className="dt-presets" role="group" aria-label="Business process">
        {examples.map(({name}, i) => <button type="button" key={name} aria-pressed={i===index} onClick={() => setIndex(i)}>
          {name}
        </button>)}
      </div>
      <div className="dt-inputs" role="group" aria-label={examples[index].name}>
        {fields.map(({key, label, max}) => {
          const invalid = !valid(inputs[key], max);
          const id = "dt-"+key;
          return <div className="dt-row" key={key}>
            <label htmlFor={id}>{label}</label>
            <input id={id} type="text" inputMode="numeric" autoComplete="off" required
              aria-invalid={invalid} aria-describedby={invalid ? id+"-error" : undefined}
              value={inputs[key]} onChange={e => update({[key]:e.currentTarget.value})}/>
            {invalid && <small id={id+"-error"}>Use digits only, from 1 to {max.toLocaleString("en-US")}.</small>}
          </div>;
        })}
        <div className="dt-range">
          <label htmlFor="dt-share">Share of cases handled digitally</label>
          <strong aria-hidden="true">{inputs.share}%</strong>
          <input id="dt-share" type="range" min="0" max="100" step="5" value={inputs.share}
            aria-valuetext={inputs.share+" percent"} onChange={e => update({share:e.currentTarget.valueAsNumber})}/>
        </div>
      </div>
      <Comparison inputs={inputs} index={index}/>
    </div>
    <details className="dt-math">
      <summary>How we estimate staff time</summary>
      <p>We multiply weekly cases by the current minutes per case. For the rollout, we apply the digital time only to the selected share and keep the rest at the current rate. The difference is the estimated time saved or added.</p>
      <p>The share represents an average across weeks. We round displayed times to two decimal places. Sample figures exclude setup, training and waiting time. Check them against a pilot before making decisions. Edits stay in this tab until you reset or reload the page.</p>
    </details>
  </section>;
}
