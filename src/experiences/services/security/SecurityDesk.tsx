"use client";

import Image from "next/image";
import { useState } from "react";
import { activity, advance, incidents, labels, nextPending, type Stage } from "./incidents";

const outline = "M756 16 Q895 124 1098 157 Q1120 160 1118 201 C1133 607 986 765 752 989 C489 755 380 561 400 185 Q401 157 430 155 Q625 129 756 16Z";
const tracks = [
  "M624 452H570L530 412H491", "M624 473H562L536 499H509", "M650 368L593 310H540",
  "M882 452H933L973 412H1007", "M882 474H946L981 525", "M856 367L910 310H967",
  "M740 608V687L698 728V781", "M789 608V676L845 705V739",
];

export function ShieldArt() {
  const [sequence, replay] = useState(0);
  return <div className="bf-s-art" aria-hidden="true"
    onPointerEnter={e => { if (e.pointerType === "mouse") replay(n => n + 1); }}
    onPointerDown={() => replay(n => n + 1)}>
    <Image priority unoptimized width={1536} height={1024} alt="" src="/services/security.webp"/>
    <svg viewBox="0 0 1536 1024" fill="none" key={sequence}>
      {[0,1,2].map(i => <path className="sc-ring" d={outline} key={i}
        style={{ animationDelay: i * .31 + "s" }}/>)}
      {tracks.map((d,i) => <path key={d} d={d} pathLength="100" className="sc-current"
        style={{ animationDelay: (i % 3) * .21 + "s" }}/>)}
    </svg>
  </div>;
}

function Icon({ kind }: {kind: typeof incidents[number]["id"]}) {
  return <svg width="22" height="22" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.65"
    strokeLinecap="round" strokeLinejoin="round" fill="none" aria-hidden="true">
    {kind === "identity" && <><circle cx="12" cy="7" r="4"/><path d="M4 21v-2a8 6 0 0 1 16 0v2"/></>}
    {kind === "sharing" && <path d="M2 7V5a1 1 0 0 1 1-1h6l3 3h9a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1zM2 10h20"/>}
    {kind === "network" && <><path d="M2 9q10-10 20 0M5.5 12.5q6.5-6.5 13 0M9 16q3-3 6 0"/><circle cx="12" cy="19.5" r=".8"/></>}
  </svg>;
}

function EventChart({ index, stage }: { index:number; stage:Stage }) {
  const points = activity(index, stage);
  const [focus, setFocus] = useState<number | null>(null);
  const current = focus ?? points.length - 1;
  const { time, value } = points[current];
  const x = (i: number) => 8 + i * 484 / (points.length - 1);
  const y = (v: number) => 93 - v * 4.5;
  const line = points.map(({value},i) => [x(i), y(value)].join(",")).join(" ");
  return <figure className="sc-history">
    <figcaption><span>{incidents[index].metric}</span><strong>{value}/min · {time}</strong></figcaption>
    <div className="sc-plot">
      <div className="sc-ticks" aria-hidden="true"><span>20</span><span>10</span><span>0</span></div>
      <svg viewBox="0 0 500 102" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="sc-area" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#ffb54d" stopOpacity=".42"/>
            <stop offset="100%" stopColor="#ffb54d" stopOpacity=".02"/>
          </linearGradient>
        </defs>
        {[3,48,93].map(top => <path key={top} d={`M8 ${top}H492`} stroke="#39415a" strokeDasharray="3 5"/>)}
        <polygon fill="url(#sc-area)" points={`8,93 ${line} 492,93`}/>
        <polyline fill="none" stroke="#ffc071" strokeWidth="2.2" strokeLinejoin="round" points={line}/>
        <path d={`M${x(current)} 3V93`} stroke="#c8d5eb" strokeDasharray="3 3" strokeOpacity=".65"/>
        <circle cx={x(current)} cy={y(value)} r="5" stroke="#101729" strokeWidth="2" fill={current>=incidents[index].readings.length ? "#7debd0" : "#fff0c1"}/>
      </svg>
      <input type="range" min={0} max={points.length-1} value={current} aria-label="Inspect activity by minute"
        aria-valuetext={`${value} per minute at ${time}`} onChange={e=>setFocus(e.currentTarget.valueAsNumber)}/>
    </div>
    <div className="sc-axis"><span>{points[0].time}</span>
      <button type="button" onClick={()=>setFocus(null)} disabled={focus===null || current===points.length-1}>
        {current === points.length-1 ? "Drag to inspect" : "Show latest ↗"}
      </button><span>{points[points.length-1].time}</span></div>
  </figure>;
}

const initial: Stage[] = incidents.map(() => 0);

export function SecurityDesk() {
  const [selected, select] = useState(0);
  const [round, setRound] = useState(0);
  const [stages, setStages] = useState(initial);
  const stage = stages[selected];
  const item = incidents[selected];
  const verified = stages.filter(s => s === 2).length;
  const pending = nextPending(stages, selected);

  function reset() {
    setStages(initial);
    setRound(n => n + 1);
    select(0);
  }
  function respond() {
    if (stage !== 2) setStages(previous => advance(previous, selected));
    else if (pending >= 0) select(pending);
    else reset();
  }

  return <section id="dashboard" className="bf-s-block" aria-labelledby="sc-title">
    <div className="sc-heading">
      <h2 id="sc-title">Security operations</h2>
      <button className="sc-reset" type="button" onClick={reset}><span aria-hidden="true">↺</span> Reset demo</button>
    </div>
    <p className="sc-intro">Choose a simulated alert, contain the issue and verify the result.</p>
    <div className="sc-console">
      <div className="sc-queue">
        <div className="sc-count"><h3>Alert queue</h3><span>{verified} of {incidents.length} verified</span></div>
        <div className="sc-progress" aria-hidden="true">
          {stages.map((s,i) => <i key={i} data-stage={s}/>)}
        </div>
        <div role="group" aria-label="Simulated security alerts" className="sc-list">
          {incidents.map((alert,i) => <button key={alert.id} type="button" aria-controls="sc-detail"
            aria-pressed={i===selected} onClick={() => select(i)} data-stage={stages[i]}>
            <span className="sc-symbol"><Icon kind={alert.id}/></span>
            <span className="sc-label"><strong>{alert.title}</strong><span>{alert.area} · {alert.priority} priority</span></span>
            <span className="sc-state">{labels[stages[i]]}</span>
          </button>)}
        </div>
      </div>
      <div id="sc-detail" className="sc-detail">
        <div role="status" aria-atomic="true">
          <p className="bf-s-label" data-stage={stage}>{pending === -1 ? "All alerts verified" : ["Review alert","Verify response","Response verified"][stage]}</p>
          <h3>{item.title}</h3>
          <p className="sc-description">{[item.summary,item.contained,item.verified][stage]}</p>
        </div>
        <EventChart key={round + item.id + stage} stage={stage} index={selected} />
        <button className="sc-action" type="button" onClick={respond}>
          {stage === 0 ? item.action : stage === 1 ? item.check : pending >= 0 ? "Next alert" : "Replay demo"}
          <span aria-hidden="true"> →</span>
        </button>
      </div>
    </div>
  </section>;
}
