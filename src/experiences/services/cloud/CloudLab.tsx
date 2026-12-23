"use client";

import Image from "next/image";
import { useState } from "react";
import { distribute, serverLimit, type Setup } from "./capacity";

const scenarios = [
  { name: "Normal traffic", traffic: 150, outage: false, extra: false },
  { name: "Traffic spike", traffic: 360, outage: false, extra: false },
  { name: "Server outage", traffic: 250, outage: true, extra: false },
];

export function CloudArt() {
  const [sequence, replay] = useState(0);
  return <div className="bf-s-art" aria-hidden="true"
    onPointerEnter={event => { if (event.pointerType === "mouse") replay(n => n + 1); }}
    onPointerDown={() => replay(n => n + 1)}>
    <Image priority unoptimized width={1536} height={1024} alt="" src="/services/cloud.webp" />
    <svg key={sequence} viewBox="0 0 1536 1024" fill="none">
      {[538, 565, 636, 685, 748, 804, 872, 923, 950, 974].map((x, i) =>
        <path key={x} d={`M${x} 648V525`} className="cl-stream"
          style={{ animationDelay: (i % 4) * 0.16 + "s" }}/>)}
      {[706, 811, 917].map((y, i) =>
        <circle key={y} cx="927" cy={y} r="7" className="cl-led"
          style={{ animationDelay: i * 0.22 + "s" }}/>)}
    </svg>
  </div>;
}

function ServerIcon() {
  return <svg viewBox="0 0 64 52" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6">
    {[5, 28].map(y => <g key={y} transform={`translate(4,${y})`}>
      <rect width="56" height="18" rx="4" />
      <path d="M7 9h14" />
      <circle cx="41" cy="9" r="1.5" fill="currentColor" />
      <circle cx="48" cy="9" r="1.5" fill="currentColor" />
    </g>)}
  </svg>;
}

export function CloudLab() {
  const [setup, setSetup] = useState<Setup>(scenarios[0]);
  const { traffic, outage, extra } = setup;
  const { loads, count, capacity, served, excess } = distribute(setup);
  const spare = capacity - served;
  const suggestion = outage ? "Restart server B" : "Add a server";
  const recovery = extra && !outage
    ? "Lower the traffic to 400 requests per second or less."
    : suggestion + (excess > serverLimit ? " and reduce traffic or add more capacity." : " to handle the excess.");

  return <section id="simulator" className="bf-s-block" aria-labelledby="cl-title">
    <div className="bf-s-filterrow">
      <h2 id="cl-title">Cloud under load</h2>
      <div className="bf-s-filters" role="group" aria-label="Load a scenario">
        {scenarios.map(s => <button key={s.name} type="button"
          aria-pressed={traffic === s.traffic && outage === s.outage && extra === s.extra}
          onClick={() => setSetup(s)}>{s.name}</button>)}
      </div>
    </div>
    <div className="cl-lab">
      <div className="cl-controls">
        <p className="bf-s-label">Interactive simulation</p>
        <label htmlFor="cl-traffic">Incoming traffic<span className="sm:hidden"> (simulated)</span></label>
        <div className="cl-value"><strong>{traffic}</strong> requests per second</div>
        <input id="cl-traffic" type="range" min={0} max={450} step={10} value={traffic}
          aria-valuetext={traffic + " requests per second"}
          onChange={event => setSetup({ ...setup, traffic: event.currentTarget.valueAsNumber })} />
        <div className="cl-range" aria-hidden="true"><span>0</span><span>450</span></div>
        <div className="cl-actions">
          <button type="button" onClick={() => setSetup({ ...setup, extra: !extra })}>
            {extra ? "Remove server D" : "Add a server"}
          </button>
          <button type="button" onClick={() => setSetup({ ...setup, outage: !outage })}>
            {outage ? "Restart server B" : "Stop server B"}
          </button>
        </div>
        <div role="status" aria-atomic="true" className="cl-result" data-over={excess > 0}>
          <strong>{served} of {traffic} requests served per second</strong>
          <p>{excess > 0 ? `${excess} requests per second exceed capacity. ${recovery}`
            : spare > 0 ? `The ${count} active servers can handle ${spare} more requests per second.`
            : "All active servers are at capacity. Any additional traffic will exceed the limit."}</p>
        </div>
      </div>
      <div className="cl-map">
        <div className="cl-balancer">
          <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M16 8v15M5 23v-8h22v8" />
            <circle cx="16" cy="5" r="3" />
            {[5,16,27].map(x => <circle key={x} cx={x} cy="26" r="3" />)}
          </svg>
          Load balancer
        </div>
        <svg key={String(outage)+String(extra)+String(traffic > 0)} className="cl-lines" viewBox="0 0 400 80" preserveAspectRatio="none" fill="none" aria-hidden="true">
          {loads.map((load, i) => {
            const path = `M200 0 C200 48 ${50 + i*100} 20 ${50 + i*100} 80`;
            return <g key={i}>
              <path d={path} stroke={load === null ? "#455779" : "#4fa5ff"} strokeDasharray={load === null ? "4 5" : undefined}/>
              {load !== null && load > 0 && <path d={path} pathLength="100" className="cl-packet" />}
            </g>;
          })}
        </svg>
        <ul className="cl-pool" aria-label="Server traffic per second">
          {loads.map((load, i) => <li key={i} data-state={load === null ? i === 1 ? "down" : "absent" : "up"}>
            <ServerIcon />
            <span>Server {"ABCD"[i]}</span>
            <strong>{load === null ? i === 1 ? "Offline" : "Unused" : load + " / " + serverLimit}</strong>
            <div aria-hidden="true"><i style={{ width: ((load ?? 0) / serverLimit * 100) + "%" }} /></div>
          </li>)}
        </ul>
        <p>Capacity <strong>{capacity} requests/s</strong></p>
      </div>
    </div>
    <p className="cl-note">This example splits requests evenly across healthy servers. Each handles up to {serverLimit} requests per second. Changes take effect instantly in the simulator. Real servers need time to start and pass health checks.</p>
  </section>;
}
