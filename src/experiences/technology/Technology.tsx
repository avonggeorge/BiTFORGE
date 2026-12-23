"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type CSSProperties } from "react";
import { defaults, filterTopics, groups, perSwitch, simulate, type Settings } from "./overview";

type Props = {links:Record<string,{title:string;path:string}>};

export function TechnologyArt() {
  const [run,replay]=useState(0);
  return <div className="bf-s-art" aria-hidden="true"
    onPointerEnter={e=>{if(e.pointerType==="mouse") replay(n=>n+1);}}
    onPointerDown={()=>replay(n=>n+1)}>
    <Image priority unoptimized src="/technology/overview.webp" width={1254} height={1254} alt=""/>
    <svg key={run} viewBox="0 0 1254 1254" fill="none">
      <path pathLength="100" d="M341 393L348 780"/>
      <path pathLength="100" d="M905 780L911 392"/>
      <path pathLength="100" d="M627 489V890"/>
      <circle cx="628" cy="637" r="16"/>
    </svg>
  </div>;
}

const icons = {
  cloud:"M7 25a6 6 0 0 1 0-12 9 9 0 0 1 18 1 5.5 5.5 0 0 1 0 11Z",
  router:"M2 10h28v14H2Z M6 10V3 M26 10V3 M7 17h3m3 0h3m7 0h2",
  server:"M4 4h24v10H4Z M4 18h24v10H4Z M8 9h2 M8 23h2 M15 9h8 M15 23h8",
  switch:"M1 9h30v14H1Z M6 15v3 M11 15v3 M16 15v3 M21 15v3 M26 15v3",
};

function Node({x,y,label,icon,state="on"}:{x:number;y:number;label:string;icon:keyof typeof icons;state?:string}) {
  return <g transform={"translate("+x+" "+y+")"} data-state={state}>
    <rect x="-93" y="-27" width="186" height="54" rx="13"/>
    <path transform="translate(-81 -16)" d={icons[icon]} strokeWidth="2"/>
    <text x="16" y="6">{label}</text>
  </g>;
}

function Wire({d,state="on"}:{d:string;state?:string}) {
  return <g data-state={state} className="tech-wire">
    <path d={d}/>
    {state==="on" && <path className="tech-signal" pathLength="100" d={d}/>}
  </g>;
}

function Building({x,label,up}:{x:number;label:string;up:boolean}) {
  const state=up?"on":"off";
  return <g data-state={state} transform={"translate("+x+" 285)"}>
    <Node x={0} y={0} icon="switch" label={label} state={state}/>
    {Array.from({length:perSwitch},(_,i)=>{
      const dx=(i-2)*52;
      return <g key={dx}>
        <Wire d={"M"+dx*.65+" 27V45L"+dx+" 62V78"} state={state}/>
        <g transform={"translate("+dx+" 98)"} className="tech-ap">
          <circle r="19"/>
          <path d={up?"M-11 -4Q0 -14 11 -4M-7 1Q0 -5 7 1M-3 6Q0 3 3 6":"M-6 -6L6 6M-6 6L6 -6"} strokeWidth="2.6"/>
        </g>
      </g>;
    })}
    <text y="150">{up?"5 connected":"5 disconnected"}</text>
  </g>;
}

function Network({settings}:{settings:Settings}) {
  const primary=settings.primary?"on":"off";
  const backup=!settings.backup?"idle":settings.primary?"standby":"on";
  return <svg viewBox="0 0 600 463" className="tech-map" fill="none" aria-hidden="true">
    <Wire d="M150 77V97Q150 108 162 108H257Q270 108 270 122V142" state={primary}/>
    <Wire d="M450 77V97Q450 108 438 108H343Q330 108 330 122V142" state={backup}/>
    <Wire d="M393 169H410"/>
    <Wire d="M270 196V214Q270 227 257 227H163Q150 227 150 240V258"/>
    <Wire d="M330 196V214Q330 227 343 227H437Q450 227 450 240V258" state={settings.switchB?"on":"off"}/>
    <Node x={150} y={50} label={settings.primary?"Primary":"Link down"} icon="cloud" state={primary}/>
    <Node x={450} y={50} label={!settings.backup?"Backup off":settings.primary?"Standby":"Backup"} icon="cloud" state={backup}/>
    <Node x={300} y={169} icon="router" label="Router"/>
    <Node x={503} y={169} icon="server" label="Library"/>
    <Building x={150} label="Switch A" up={true}/>
    <Building x={450} label={settings.switchB?"Switch B":"B offline"} up={settings.switchB}/>
  </svg>;
}

const switches: [keyof Settings,string][] = [
  ["primary","Primary internet link"],["backup","Backup internet link"],["switchB","Switch B power"],
];

export function CampusLab({links}:Props) {
  const [settings,set]=useState(defaults);
  const {route,local,internet,insight}=simulate(settings);
  const topic=links[insight.topic];
  const original=switches.every(([key])=>settings[key]===defaults[key]);
  return <section id="lab" className="bf-s-block" aria-labelledby="tech-lab">
    <p className="bf-s-label">Interactive model</p>
    <div className="tech-row">
      <h2 id="tech-lab">Campus Wi-Fi</h2>
      <button className="tech-reset" type="button" disabled={original} onClick={()=>set(defaults)}>↺ Reset network</button>
    </div>
    <p className="tech-intro">One router serves two buildings. Each switch connects five access points. Change a setting to test which services they can reach.</p>
    <div className="tech-grid">
      <div className="tech-board">
        <Network settings={settings}/>
        <div className="tech-metrics" role="status" aria-atomic="true">
          <div>Internet route<strong>{route}</strong></div>
          <div>Internet access<strong>{internet} / 10</strong></div>
          <div>Local library<strong>{local} / 10</strong></div>
        </div>
      </div>
      <div className="tech-control">
        <div role="group" aria-label="Network settings">
          {switches.map(([key,name])=><button key={key} type="button" role="switch" aria-checked={settings[key]}
            onClick={()=>set(s=>({...s,[key]:!s[key]}))}>
            {name}<span aria-hidden="true">{settings[key]?"On":"Off"}<i/></span>
          </button>)}
        </div>
        <div aria-live="polite" className="tech-insight">
          <h3>{insight.title}</h3>
          <p>{insight.note}</p>
          <Link className="bf-s-secondary" href={topic.path}>Explore {topic.title} <span aria-hidden="true">↗</span></Link>
        </div>
      </div>
    </div>
    <details className="tech-assumptions">
      <summary>How the model works</summary>
      <p>Counts show access points with a working path to each service. The library runs on a local server connected directly to the router. The model assumes local sign-in, working power for the router and switch A, and automatic failover to an independent backup if enabled. It ignores coverage overlap, bandwidth and switching delays.</p>
      <p>All changes are simulated in this browser. Reloading restores the original settings.</p>
    </details>
  </section>;
}

export function Directory({links}:Props) {
  const [group,select]=useState<typeof groups[number]>("All");
  const list=filterTopics(group);
  return <section id="topics" className="bf-s-block" aria-labelledby="tech-topics">
    <p className="bf-s-label">Technology directory</p>
    <div className="tech-row">
      <h2 id="tech-topics">Explore by topic</h2>
      <div className="bf-s-filters" role="group" aria-label="Filter topics">
        {groups.map(g=><button key={g} aria-pressed={group===g} type="button" onClick={()=>select(g)}>{g}</button>)}
      </div>
    </div>
    <span className="sr-only" role="status">{list.length} topics shown</span>
    <div className="tech-cards">
      {list.map(t=><Link key={t.slug} href={links[t.slug].path} prefetch={false} style={{"--topic":t.colour} as CSSProperties}>
        <div className="tech-row" aria-hidden="true">
          <svg viewBox="0 0 40 40" width="38" height="38" stroke="currentColor" fill="none" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
            <path d={t.icon}/>
          </svg>
          <span>↗</span>
        </div>
        <h3>{links[t.slug].title}</h3>
        <p>{t.description}</p>
      </Link>)}
    </div>
    <a className="bf-s-secondary" href="#project">Talk through a project <span aria-hidden="true">↓</span></a>
  </section>;
}
