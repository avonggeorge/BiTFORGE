"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type CSSProperties, type ReactNode } from "react";
import Inquiry from "@/features/contact/Inquiry";
import type { Solution } from "./catalog";

const arcs = [
  "M536 527 Q642 396 774 471 L890 538",
  "M608 398 Q693 314 805 341",
  "M660 624 Q752 548 890 538",
  "M732 872 Q793 796 892 787 Q984 773 1046 747",
  "M391 773 C687 759 1096 582 1243 436",
];
export function Globe() {
  const [sequence, replay] = useState(0);
  return <div className="bf-s-art" aria-hidden="true"
    onPointerEnter={e => { if (e.pointerType === "mouse") replay(n => n + 1); }}
    onPointerDown={() => replay(n => n + 1)}>
    <Image priority unoptimized src="/solutions/ecosystem.webp" alt="" width={1536} height={1024}/>
    <svg key={sequence} viewBox="0 0 1536 1024" fill="none">
      {arcs.map((d,i) => <path key={d} d={d} pathLength="100" style={{animationDelay:i*.16+"s"}}/>)}
      {[[890,538],[608,398],[391,773],[1004,334],[892,787],[660,624]].map(([x,y],i) =>
        <circle key={x} cx={x} cy={y} r="29" style={{animationDelay:i*.19+"s"}}/>)}
    </svg>
  </div>;
}

const symbols = {
  enterprise: <path d="M2 21h20M4 21V5l10-3v19M14 8h6v13M8 7h2M8 11h2m-2 4h2m7-3h.1m-.1 4h.1"/>,
  startups: <><path d="M8 15 5 12C9 4 15 2 22 2c0 7-2 13-10 17l-4-4Zm-1-6H4l-2 5 4-1m9 4v3l-5 2 1-4M6 17l-3 4 4-2"/><circle cx="15.5" cy="8.5" r="2.1"/></>,
  government: <path d="m2 8 10-6 10 6H2Zm1 11h18M2 22h20M5 11v5m4.7-5v5m4.6-5v5m4.7-5v5"/>,
  "smart-cities": <><path d="M2 21h20M3 21V11h5v10m8 0V9h5v12m-13-6h8M6 5q6-6 12 0M9 8q3-3 6 0"/><circle cx="12" cy="11" r=".8"/></>,
  "industry-4-0": <path d="M2 21V9l7 4V9l7 4 1-10h4l1 18H2Zm4-4h1m4 0h1m4 0h1"/>,
  "infrastructure-modernization": <><path d="M3 9a9 9 0 0 1 15-4l3 3M16 8h5V3M21 15a9 9 0 0 1-15 4l-3-3m5 0H3v5"/><path d="m9 12 2 2 4-4"/></>,
};

export function SolutionIcon({slug}: {slug:Solution["slug"]}) {
  return <svg aria-hidden="true" viewBox="0 0 24 24" width="36" height="36" fill="none" stroke="currentColor"
    strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round">{symbols[slug]}</svg>;
}

const tone = (colour:string) => ({"--tone":colour} as CSSProperties);

export function SolutionFinder({solutions,children}:{solutions:Solution[];children:ReactNode}) {
  const [choice,setChoice] = useState(0);
  const [topic,setTopic] = useState("Solutions");
  const active = solutions[choice];

  return <>
    <section id="finder" className="bf-s-block" aria-labelledby="finder-title">
      <h2 id="finder-title">What do you want to do?</h2>
      <p className="sol-intro">Choose a goal to see a first project and the services that support it.</p>
      <div className="sol-layout">
        <div role="group" className="sol-goals" aria-label="Choose your goal">
          {solutions.map((item,i) => <button key={item.slug} style={tone(item.colour)} type="button"
            aria-pressed={choice===i} aria-controls="sol-result" onClick={()=>setChoice(i)}>
            <SolutionIcon slug={item.slug}/>{item.goal}<span aria-hidden="true">→</span>
          </button>)}
        </div>
        <label className="sol-mobile">Your goal
          <select value={choice} aria-controls="sol-result" onChange={e=>setChoice(Number(e.target.value))}>
            {solutions.map((item,i) => <option key={item.slug} value={i}>{item.goal}</option>)}
          </select>
        </label>
        <div id="sol-result" className="sol-result" style={tone(active.colour)}>
          <div aria-live="polite" aria-atomic="true">
            <h3>{active.title}</h3>
            <p>{active.pilot}</p>
          </div>
          <div className="sol-branch" key={active.slug}>
            <svg viewBox="0 0 600 50" preserveAspectRatio="none" aria-hidden="true" fill="none">
              <path d="M300 0V10Q300 24 284 24H116Q100 24 100 40V50M300 0V50M300 0V10Q300 24 316 24H484Q500 24 500 40V50"/>
            </svg>
            {active.services.map(service =>
              <Link key={service.slug} href={service.path} prefetch={false} style={tone(service.colour)} title={service.title}>
                <span className={"bf-icon bf-"+service.slug} aria-hidden="true"><i/><i/><i/></span>
                {service.slug==="managed-services"?"Managed Services":service.title}
                <span aria-hidden="true">↗</span>
              </Link>)}
          </div>
          <div className="sol-actions">
            <Link href={active.path} className="bf-s-primary">Explore solution <span aria-hidden="true">↗</span></Link>
            <a href="#project" className="bf-s-secondary" onClick={()=>setTopic(active.title)}>Discuss this project <span aria-hidden="true">↓</span></a>
          </div>
        </div>
      </div>
    </section>
    {children}
    <section id="project" className="bf-s-block bf-s-split bf-s-project" aria-labelledby="solutions-project">
      <div>
        <p className="bf-s-label">Start a project</p>
        <h2 id="solutions-project">What would you like to improve?</h2>
        <p>Tell us who uses the system, where work gets held up and what you want to change. Please leave out passwords and private records.</p>
        <a className="bf-s-secondary" href="mailto:info@bitforge.com">info@bitforge.com <span aria-hidden="true">↗</span></a>
      </div>
      <div>
        <label className="sol-topic">Project area
          <select value={topic} onChange={e=>setTopic(e.target.value)}>
            <option value="Solutions">Help me choose</option>
            {solutions.map(item=><option key={item.slug} value={item.title}>{item.title}</option>)}
          </select>
        </label>
        <Inquiry category={topic}/>
      </div>
    </section>
  </>;
}
