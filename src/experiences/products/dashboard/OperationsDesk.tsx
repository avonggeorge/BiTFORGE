"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { money } from "../bitcloud/usage";
import { handover, initial, snapshot, timeline } from "./snapshot";

export function DashboardArt() {
  const [run,replay]=useState(0);
  return <div className="bf-s-art" aria-hidden="true"
    onPointerEnter={e=>{if(e.pointerType==="mouse") replay(n=>n+1);}}
    onPointerDown={()=>replay(n=>n+1)}>
    <Image priority unoptimized src="/products/enterprise-dashboard.webp" width={1254} height={1254} alt=""/>
    <svg key={run} viewBox="0 0 1254 1254" fill="none">
      <path pathLength="100" d="M156 682C200 681 220 650 292 650S407 575 456 570S550 613 620 556S692 492 733 483S825 535 909 438L1040 330"/>
      <circle cx="225" cy="812" r="61" pathLength="100"/>
    </svg>
  </div>;
}

type View = ReturnType<typeof snapshot>;
type Ticket = View["tickets"][number];

function Metrics({view}:{view:View}) {
  const {sites,online,verified,open,costs}=view;
  return <div className="ed-grid">
    <article>
      <h3>Order service</h3>
      <p className="ed-value">{online}/{sites.length} <span>sites ready</span></p>
      <ul className="ed-sites">{sites.map(site=><li key={site.name} data-ok={site.ok}>
        <span>{site.name}</span><strong>{site.state}</strong><span>{site.reading}</span>
      </li>)}</ul>
      <Link href="/products/bitcloud#health">Branch checks in BitCloud <span aria-hidden="true">↗</span></Link>
    </article>
    <article>
      <h3>QA compute</h3>
      {costs ? <>
        <p className="ed-value">{money(costs.billed.cost)} <span>reported week</span></p>
        <div className="ed-bars">
          {[{title:"Previous week",data:costs.baseline},{title:"Reported week",data:costs.billed},
            ...(costs.forecast ? [{title:"Next week forecast",data:costs.forecast}] : [])].map(({title,data})=>
            <div key={title}><div className="ed-row"><span>{title}</span><strong>{data.hours} h · {money(data.cost)}</strong></div>
              <div className="ed-bar" aria-hidden="true"><i style={{width:100*data.hours/costs.billed.hours+"%"}}/></div>
            </div>)}
        </div>
      </> : <p className="ed-pending">No usage report yet. The next report will compare two weeks of QA server hours.</p>}
      <Link href="/products/bitcloud#usage">Cost model in BitCloud <span aria-hidden="true">↗</span></Link>
    </article>
    <article>
      <h3>Change checks</h3>
      <div className="ed-progress">
        <svg viewBox="0 0 100 100" aria-hidden="true">
          <circle cx="50" cy="50" r="41" stroke="#213753"/>
          <circle cx="50" cy="50" r="41" stroke="#7fedd3" pathLength="100" strokeDasharray={100*verified/view.tickets.length+" 100"}/>
        </svg>
        <strong>{verified}/{view.tickets.length}</strong>
        <div><p>{verified} verified</p><p>{open} in progress</p></div>
      </div>
      <p className="ed-fine">Verified changes can still need follow-up.</p>
      <a href="#cases">See owners and next steps <span aria-hidden="true">↓</span></a>
    </article>
  </div>;
}

function CaseReview({ticket}:{ticket:Ticket}) {
  return <div className="ed-review">
    <p className="ed-meta">{ticket.id} · {ticket.status}</p>
    <h3>{ticket.name}</h3>
    <ol>{ticket.entries.map(record=><li key={record.time}>
      <time>{record.time}</time>
      <div><strong>{record.title}</strong> · {record.owner}<p>{record.body}</p></div>
    </li>)}</ol>
    <div className="ed-next"><strong>Next · {ticket.team}</strong><p>{ticket.next}</p></div>
    <div className="ed-links">
      {ticket.id==="NET-042" && <Link href="/products/bitcore#map">Map in BitCore ↗</Link>}
      <Link href="/products/bitai#analysis">Evidence in BitAI ↗</Link>
      <Link href="/products/bitflow#workflow">Workflow in BitFlow ↗</Link>
      <Link href="/products/bitvault#records">Archive in BitVault ↗</Link>
    </div>
  </div>;
}

export function OperationsDesk() {
  const [index,setIndex]=useState(initial);
  const [selected,select]=useState(timeline[initial].id);
  const view=snapshot(index);
  const {event,tickets}=view;
  const ticket=tickets.find(t=>t.id===selected) ?? tickets[0];

  function seek(i:number) {
    if(i<0 || i>=timeline.length) return;
    setIndex(i);
    select(timeline[i].id);
  }

  return <>
    <section id="desk" className="bf-s-block" aria-labelledby="ed-desk">
      <p className="bf-s-label">Operations replay · Sample data</p>
      <div className="ed-row">
        <h2 id="ed-desk">Shift overview</h2>
        <a className="ed-save" download={"bitforge-shift-"+event.time.replace(":","")+"-WAT.txt"}
          href={"data:text/plain;charset=utf-8,"+encodeURIComponent(handover(view))}>Download handover <span aria-hidden="true">↓</span></a>
      </div>
      <p className="ed-note">Choose an event to see what the team knew at that point. All times are in West Africa Time.</p>
      <div className="ed-clock">
        <div className="ed-row">
          <div className="ed-current" role="status" aria-atomic="true">
            <time>{event.time} WAT</time>
            <div><strong>{event.title}</strong><p>{event.id} · {event.owner}</p></div>
          </div>
          <div className="ed-nav">
            <button type="button" aria-label="Previous event" disabled={index===0} onClick={()=>seek(index-1)}>←</button>
            <span>{index+1} / {timeline.length}</span>
            <button type="button" aria-label="Next event" disabled={index===timeline.length-1} onClick={()=>seek(index+1)}>→</button>
          </div>
        </div>
        <div className="ed-times" role="group" aria-label="Events in West Africa Time">
          {timeline.map((e,i)=><button type="button" key={e.time} aria-pressed={i===index} data-past={i<index}
            aria-label={e.time+" · "+e.title} title={e.title} onClick={()=>seek(i)}>{e.time}</button>)}
        </div>
      </div>
      <Metrics view={view}/>
      <p className="ed-note ed-fine">This preview uses fictional records and makes no live connections. Compute estimates exclude storage, transfers and taxes.</p>
    </section>
    <section id="cases" className="bf-s-block" aria-labelledby="ed-cases">
      <div className="ed-row">
        <div>
          <p className="bf-s-label">Case review · {event.time} WAT</p>
          <h2 id="ed-cases">Who acts next?</h2>
        </div>
        <a className="bf-s-secondary" href="#desk">Back to replay <span aria-hidden="true">↑</span></a>
      </div>
      <div className="ed-layout">
        <div>
          <div className="ed-tickets" role="group" aria-label="Review a case">
            {tickets.map(t=><button type="button" key={t.id} aria-pressed={ticket.id===t.id} onClick={()=>select(t.id)}>
              <span className="ed-row"><span className="ed-meta">{t.id}</span><span>{t.status}</span></span>
              <strong>{t.name}</strong>
              <span>Next · {t.team}</span>
            </button>)}
          </div>
          <p className="ed-note ed-fine">The handover includes every case reported by {event.time} WAT. Product links open separate demos with their own controls.</p>
          <a className="bf-s-secondary" href="#project">Discuss your dashboard <span aria-hidden="true">↓</span></a>
        </div>
        <div aria-live="polite" aria-atomic="true"><CaseReview ticket={ticket}/></div>
      </div>
    </section>
  </>;
}
