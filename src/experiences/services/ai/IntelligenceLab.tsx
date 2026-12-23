"use client";

import Image from "next/image";
import { useState } from "react";
import { classify, historyMs, isSpike, limitMs, manual, meanMs, searchManual, teams } from "./models";

const signals = [
  "M260 467 Q330 304 479 390 T649 298 C815 382 725 169 854 160 Q970 235 1033 168",
  "M268 573 Q410 533 475 562 T733 430 Q844 393 887 369 Q1036 335 1087 277",
  "M460 636 C525 560 552 672 652 579 S850 515 915 479 Q1010 411 1062 493 T1228 420",
  "M928 964 Q896 750 820 750 Q751 715 685 653 C822 592 950 536 1072 590 T1236 597",
  "M380 230 Q478 109 629 72 T891 78 C1011 80 970 160 1000 215 Q1030 288 1146 205",
];

export function NeuralArt() {
  const [sequence, replay] = useState(0);
  return <div className="bf-s-art" aria-hidden="true"
    onPointerEnter={e => { if (e.pointerType === "mouse") replay(n => n + 1); }}
    onPointerDown={() => replay(n => n + 1)}>
    <Image priority unoptimized src="/services/intelligence.webp" alt="" width={1536} height={1024} />
    <svg viewBox="0 0 1536 1024" fill="none" key={sequence}>
      {signals.map((path,i) => <path key={path} pathLength="100" d={path} className="ia-signal"
        style={{animationDelay: i * .16 + "s"}}/>)}
      {[[260,467],[479,390],[649,298],[733,430],[887,369],[1062,493],[1072,590],[1236,597],[891,78],[685,653]].map(([x,y],i) =>
        <circle key={x} cx={x} cy={y} r="13" className="ia-node" style={{animationDelay: (i % 6) * .18 + "s"}}/>)}
    </svg>
  </div>;
}

function explainMatch(words: string[]) {
  const terms = words.slice(0,4).map(word => word === "wifi" ? "Wi-Fi" : word);
  const last = terms.pop();
  const list = terms.length ? terms.join(", ") + " and " + last : last;
  return "The closest example also mentions " + list + ".";
}

function Routing() {
  const [ticket, setTicket] = useState<string>(teams[0].sample);
  const { matches, suggestion } = classify(ticket);
  return <>
    <div className="ia-entry">
      <h3>Who should handle this?</h3>
      <p>Choose an example or type a sample support ticket. The classifier compares it with 15 labelled requests.</p>
      <label htmlFor="ia-ticket">Support ticket</label>
      <textarea id="ia-ticket" rows={3} maxLength={320} spellCheck={false}
        value={ticket} onChange={e => setTicket(e.currentTarget.value)} />
      <div className="ia-choices" role="group" aria-label="Load a sample ticket">
        {["Wi-Fi issue","Login trouble","Duplicate charge"].map((label,i) =>
          <button type="button" key={label} aria-pressed={ticket === teams[i].sample}
            onClick={() => setTicket(teams[i].sample)}>{label}</button>)}
      </div>
    </div>
    <div className="ia-output">
      <div role="status" aria-atomic="true">
        <p className="bf-s-label">Suggested team</p>
        <h3>{!ticket.trim() ? "Enter a ticket" : suggestion?.name ?? "Human review"}</h3>
        <p className="ia-reason">{!ticket.trim() ? "A suggestion will appear as you type." : suggestion
          ? explainMatch(suggestion.shared)
          : "No clear match. A person should decide where to send this ticket."}</p>
      </div>
      <div className="ia-scores">
        {matches.map(match =>
          <div key={match.name}>
            <div><span>{match.name}</span><strong>{Math.round(match.score * 100)}%</strong></div>
            <div className="ia-track" aria-hidden="true"><i style={{width: match.score * 100 + "%"}} /></div>
          </div>)}
      </div>
      <p className="ia-detail">Scores show word similarity to each team’s closest example. They don’t measure accuracy.</p>
    </div>
  </>;
}

function Latency() {
  const [value, setValue] = useState(94);
  const alert = isSpike(value);
  const y = (v: number) => 148 - v;
  const data = [...historyMs,value].map((v,i) => `${10 + i * 16},${y(v)}`).join(" ");
  return <>
    <div className="ia-entry">
      <h3>Spot a slow connection</h3>
      <p>Adjust the latest network reading. The detector compares it with 24 earlier samples from a fictional office link.</p>
      <label htmlFor="ia-latency">Latest round-trip time <strong>{value} ms</strong></label>
      <input id="ia-latency" type="range" min="10" max="140" step="1" value={value}
        aria-valuetext={value + " milliseconds"} onChange={e => setValue(e.currentTarget.valueAsNumber)} />
      <div className="ia-choices" role="group" aria-label="Load a network reading">
        {[36,limitMs,94].map((ms,i) => <button key={ms} type="button"
          aria-pressed={ms === value} onClick={() => setValue(ms)}>{["Typical","At threshold","Spike"][i]}</button>)}
      </div>
    </div>
    <div className="ia-output" data-alert={alert}>
      <div role="status" aria-atomic="true">
        <p className="bf-s-label">Latency check</p>
        <h3>{alert ? "Spike detected" : "Within limit"}</h3>
        <p className="ia-reason">{value} ms is {alert ? "above" : value === limitMs ? "at" : "below"} the {limitMs} ms alert threshold.</p>
      </div>
      <svg viewBox="-60 -5 468 180" className="ia-chart" role="img"
        aria-label={`24 previous readings average ${meanMs.toFixed(1)} milliseconds. Latest reading ${value} milliseconds.`}>
        {[20, 80, 140].map(v => <g key={v}>
          <path stroke="#41435f" d={`M10 ${y(v)}h384`} />
          <text fill="#b3c4dc" fontSize="14" x="0" y={y(v)+5} textAnchor="end">{v} ms</text>
        </g>)}
        <text fill="#b3c4dc" fontSize="14" x="10" y="166">First sample</text>
        <text fill="#b3c4dc" fontSize="14" x="394" y="166" textAnchor="end">Latest</text>
        <text fill="#ffce9e" fontSize="14" x="0" y={y(limitMs)+5} textAnchor="end">{limitMs} ms</text>
        <path stroke="#eaba80" strokeDasharray="5 4" d={`M10 ${y(limitMs)}h384`} />
        <polyline fill="none" stroke="#aa98ff" strokeWidth="2.5" strokeLinejoin="round" points={data} />
        <circle cx="394" cy={y(value)} r="5" fill="currentColor" />
      </svg>
      <p className="ia-detail">The dashed line marks the sample average ({meanMs.toFixed(1)} ms) plus three standard deviations, rounded up.</p>
    </div>
  </>;
}

function Lookup() {
  const [query, setQuery] = useState<string>(manual[0].question);
  const results = searchManual(query);
  return <>
    <div className="ia-entry">
      <h3>Find a policy</h3>
      <p>Search four sample policies. Matching words bring up the original passages and their section numbers.</p>
      <label htmlFor="ia-query">Search the handbook</label>
      <input id="ia-query" type="search" maxLength={160} value={query}
        placeholder="Try guest Wi-Fi" autoComplete="off" spellCheck={false} onChange={e => setQuery(e.currentTarget.value)} />
      <div className="ia-choices ia-docs" role="group" aria-label="Sample questions">
        {manual.map(doc => <button type="button" key={doc.section} aria-pressed={query === doc.question}
          onClick={() => setQuery(doc.question)}>{doc.title}</button>)}
      </div>
    </div>
    <div className="ia-output" role="status" aria-atomic="true">
      <p className="bf-s-label">Sample IT handbook</p>
      {results.length === 0 && <>
        <h3>{query.trim() ? "No matching passage" : "Enter a search"}</h3>
        <p className="ia-reason">Try a topic such as backups or account recovery.</p>
      </>}
      {results.map(doc => <div key={doc.section} className="ia-passage">
        <h3>{doc.title}</h3><p>{doc.passage}</p>
        <small>IT handbook · Section {doc.section}</small>
      </div>)}
    </div>
  </>;
}

const demos = ["Ticket routing","Latency check","Document search"];

export function IntelligenceLab() {
  const [active, setActive] = useState(0);
  return <section id="demos" className="bf-s-block" aria-labelledby="ia-title">
    <div className="bf-s-filterrow">
      <h2 id="ia-title">AI in action</h2>
      <div className="bf-s-filters" role="group" aria-label="Choose a demo">
        {demos.map((name, i) => <button key={name} type="button" aria-pressed={active === i}
          aria-controls={"ia-panel-" + i} onClick={() => setActive(i)}>{name}</button>)}
      </div>
    </div>
    {[Routing, Latency, Lookup].map((Demo, i) =>
      <div key={demos[i]} className="ia-lab" id={"ia-panel-" + i} role="region" aria-label={demos[i]} hidden={active !== i}>
        <Demo />
      </div>)}
    <p className="ia-note">These demos run in your browser using sample data. Use fictional examples and leave out personal or confidential information.</p>
  </section>;
}
