"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { cases, preview, roles, type Case, type Role } from "./records";

export function VaultArt() {
  const [run, replay] = useState(0);
  return <div className="bf-s-art" aria-hidden="true"
    onPointerEnter={e=>{if(e.pointerType==="mouse") replay(n=>n+1);}}
    onPointerDown={()=>replay(n=>n+1)}>
    <Image priority unoptimized src="/products/bitvault.webp" width={1254} height={1254} alt=""/>
    <svg key={run} viewBox="0 0 1254 1254" fill="none">
      <ellipse cx="506" cy="577" rx="135" ry="142" pathLength="100"/>
      <ellipse cx="518" cy="571" rx="204" ry="214" pathLength="100"/>
      {Array.from({length:5},(_,i)=><path key={i} pathLength="100" d={"M951 "+(387+i*81)+" l100 -33"} style={{animationDelay:(i*.14+.3)+"s"}}/>)}
    </svg>
  </div>;
}

function CasePicker({active, select}:{active:Case; select:(record:Case)=>void}) {
  return <div className="bv-switch" role="group" aria-label="Sample case">
    {cases.map(c=><button key={c.id} type="button" aria-pressed={active===c} onClick={()=>select(c)}>{c.name}</button>)}
  </div>;
}

function Timeline({record}:{record:Case}) {
  const [index, setIndex] = useState(0);
  const item = record.entries[index];
  return <div className="bv-timeline">
    <div className="bv-list">
      <p className="bv-meta">{record.id} · All times WAT</p>
      <h3>{record.question}</h3>
      <div className="bv-track" role="group" aria-label="Inspect a record">
        {record.entries.map((e,i)=><button type="button" key={e.time} aria-pressed={i===index} onClick={()=>setIndex(i)}>
          <time>{e.time}</time><span>{e.title}</span><span aria-hidden="true">→</span>
        </button>)}
      </div>
    </div>
    <article className="bv-file" aria-live="polite" aria-atomic="true">
      <div className="bv-line">
        <svg width="26" height="30" viewBox="0 0 26 30" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
          <path d="M3 2H16L23 9V28H3Z M16 2V9H23 M8 14H18 M8 19H16"/>
        </svg>
        <span className="bv-meta">Record 0{index+1} / 04</span>
      </div>
      <h3>{item.title}</h3>
      <p className="bv-owner">{item.owner} · {item.time} WAT</p>
      <p>{item.body}</p>
      <div className="bv-readers"><span>Visible to</span>{item.readers.map(role=><strong key={role}>{role}</strong>)}</div>
    </article>
  </div>;
}

export function VaultPreview() {
  const [record, select] = useState(cases[0]);
  const [role, setRole] = useState<Role>("Finance");
  const {entries, text} = preview(record,role);
  return <>
    <section id="records" className="bf-s-block" aria-labelledby="bv-records">
      <p className="bf-s-label">Sample archive</p>
      <div className="bv-heading">
        <h2 id="bv-records">Follow a change.</h2>
        <CasePicker active={record} select={select}/>
      </div>
      <p className="bv-intro">Select a time to see what happened, who recorded it and who can read it.</p>
      <Timeline key={record.id} record={record}/>
      <div className="bv-next">
        <p><strong>Next check</strong> {record.next}</p>
        <Link className="bf-s-secondary" href={record.href}>{record.source} <span aria-hidden="true">↗</span></Link>
      </div>
    </section>
    <section id="access" className="bf-s-block" aria-labelledby="bv-access">
      <p className="bf-s-label">Role preview</p>
      <div className="bv-heading">
        <h2 id="bv-access">Who can see what?</h2>
        <CasePicker active={record} select={select}/>
      </div>
      <div className="bv-compare">
        <div>
          <div className="bv-switch bv-roles" role="group" aria-label="Preview as">
            {roles.map(r=><button key={r} type="button" aria-pressed={role===r} onClick={()=>setRole(r)}>{r}</button>)}
          </div>
          <p className="bv-scope" role="status">{record.scope[role]}</p>
          <p className="bv-note">All records are fictional. The role switch only changes the sample view and download. It does not enforce permissions or connect to a live vault.</p>
          <a className="bf-s-secondary" href="#project">Discuss access requirements <span aria-hidden="true">↓</span></a>
        </div>
        <div className="bv-export">
          <div className="bv-line" role="status" aria-atomic="true">
            <h3>{role} · {record.id}</h3>
            <span className="bv-meta">{entries.length} of {record.entries.length} included</span>
          </div>
          <ul>
            {record.entries.map(e=>{
              const visible=entries.includes(e);
              return <li key={e.time} data-allowed={visible}>
                <span>{e.title}</span>
                <strong><span aria-hidden="true">{visible?"✓":"−"}</span> {visible?"Included":"Excluded"}</strong>
              </li>;
            })}
          </ul>
          {text ? <a className="bv-download" download={"bitvault-"+record.id+"-"+role+".txt"}
            href={"data:text/plain;charset=utf-8,"+encodeURIComponent(text)}>Download sample (.txt) <span aria-hidden="true">↓</span></a>
            : <p className="bv-empty">No records to download for this role.</p>}
        </div>
      </div>
    </section>
  </>;
}
