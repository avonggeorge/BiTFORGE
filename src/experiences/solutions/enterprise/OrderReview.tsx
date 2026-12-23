"use client";

import Image from "next/image";
import { useState } from "react";
import { naira, orders, reconcile } from "./orders";

export function Campus() {
  const [run, setRun] = useState(0);
  return <div className="bf-s-art" aria-hidden="true"
    onPointerEnter={e => { if (e.pointerType === "mouse") setRun(n => n + 1); }}
    onPointerDown={() => setRun(n => n + 1)}>
    <Image priority unoptimized src="/solutions/enterprise.webp" alt="" width={1536} height={1024}/>
    <svg key={run} viewBox="0 0 1536 1024" fill="none">
      <path pathLength="100" d="M415 717L437 726V754Q437 772 458 772H626Q635 772 644 776L680 792"/>
      <path pathLength="100" d="M1091 716L1074 723V754Q1074 773 1052 773H866Q858 773 850 777L815 792"/>
      <path pathLength="100" d="M750 688V559"/>
      <circle cx="747" cy="758" r="62"/>
    </svg>
  </div>;
}

const marks = [
  <path key="box" d="M12 2 2.5 7v10l9.5 5 9.5-5V7L12 2Zm0 20V12M3 7l9 5 9-5M7 4.6l9.5 5V14"/>,
  <path key="invoice" d="M5 22V2h14v20l-3.5-2-3.5 2-3.5-2L5 22Zm4-15h6m-6 4h6m-6 4h3"/>,
  <path key="bank" d="M2 8 12 2l10 6H2Zm1 13h18M5 11v7m5-7v7m4-7v7m5-7v7"/>,
];

export function OrderReview() {
  const [index, select] = useState(0);
  const [applied, setApplied] = useState(() => orders.map(() => false));
  const order = orders[index];
  const done = applied[index];
  const count = applied.filter(Boolean).length;
  const {delivered, billed, paid, correction, balance, matched} = reconcile(order, done);
  const records = [
    ["Delivered", delivered, order.shipped + " of " + order.quantity + " units"],
    ["Net invoice", billed, done && order.adjustment !== "receipt" ? "After " + naira(correction) + " adjustment" : "Finance records"],
    ["Payment linked", paid, done && order.adjustment === "receipt" ? "2 receipts" : "1 receipt"],
  ] as const;

  return <section id="review" className="bf-s-block" aria-labelledby="ops-review">
    <p className="bf-s-label">Interactive demo</p>
    <h2 id="ops-review">Why is there a balance?</h2>
    <p className="sol-intro">Choose a sample order and try the approved correction. All records are fictional.</p>
    <div className="ops-desk">
      <div className="ops-list">
        <div className="ops-caption">
          <h3>Branch orders</h3>
          <span role="status">{count} of {orders.length} resolved</span>
        </div>
        <div role="group" aria-label="Select a sample order">
          {orders.map((entry,i) =>
            <button type="button" key={entry.id} onClick={()=>select(i)} aria-pressed={index===i} aria-controls="ops-detail">
              <span>{entry.branch}<small>{entry.issue}</small></span>
              <span className={applied[i] ? "ops-ok" : ""}>
                {applied[i] ? <><span aria-hidden="true">✓</span><span className="sr-only">Resolved</span></> : <span aria-hidden="true">→</span>}
              </span>
            </button>)}
        </div>
      </div>
      <div id="ops-detail">
        <div className="ops-caption">
          <span>{order.id} &nbsp;·&nbsp; {order.item}</span>
          <button type="button" className="ops-reset" onClick={()=>{ setApplied(orders.map(()=>false)); select(0); }}>
            <span aria-hidden="true">↺</span> Reset all
          </button>
        </div>
        <p className="ops-units">{order.quantity} ordered at {naira(order.unit)} each</p>
        <div aria-live="polite" aria-atomic="true">
          <div className="ops-records" key={order.id+String(done)}>
            {records.map(([name,value,detail],i) =>
              <div key={name}>
                <svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">{marks[i]}</svg>
                {name}<strong>{naira(value)}</strong><small>{detail}</small>
              </div>)}
          </div>
          <div className="ops-result" data-matched={matched}>
            <h3>{matched ? "Records match" : order.issue} <span>{naira(balance)} outstanding</span></h3>
            <p>{done ? order.outcome : order.evidence}</p>
          </div>
        </div>
        <button type="button" className="ops-action" onClick={()=>setApplied(prev=>prev.map((value,i)=>i===index ? !value : value))}>
          {done ? "Undo correction" : order.action} <span>{naira(correction)}</span>
        </button>
      </div>
    </div>
  </section>;
}
