"use client";

import Image from "next/image";
import { useReducer, useState } from "react";
import { initial, limit, money, summary, transition, unitPrice, type Command, type Order } from "./orders";

export function EnterpriseArt() {
  const [sequence,replay] = useState(0);
  return <div className="bf-s-art" aria-hidden="true"
    onPointerEnter={event => { if (event.pointerType === "mouse") replay(n => n + 1); }}
    onPointerDown={() => replay(n => n + 1)}>
    <Image priority unoptimized src="/services/enterprise.webp" alt="" width={1536} height={1024}/>
    <svg key={sequence} viewBox="0 0 1536 1024" fill="none">
      {["M344 465 Q383 474 425 457 L525 405", "M1006 405 L1107 457 Q1144 473 1188 463", "M768 574V692"].map((d,i) =>
        <path key={d} d={d} pathLength="100" style={{animationDelay:i*.37+"s"}}/>)}
    </svg>
  </div>;
}

const icons = {
  Sales: <><path d="M2 3h3l3 13h11l3-9H6"/><circle cx="9" cy="20" r="1"/><circle cx="18" cy="20" r="1"/></>,
  Inventory: <path d="M3 7l9-5 9 5v10l-9 5-9-5V7Zm0 0 9 5 9-5m-9 5v10M7.5 4.5l9 5V14"/>,
  Finance: <path d="M3 21h18M5 17v-6h3v6zm6 0V7h3v10zm6 0V3h3v14z"/>,
};

function Department({name, status, rows}:{
  name:keyof typeof icons; status:string; rows:[string,string|number][];
}) {
  return <div className="es-module" data-name={name}>
    <div className="es-heading">
      <span><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor"
        strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.65">{icons[name]}</svg></span>
      <h3>{name}</h3>
      <small>{status}</small>
    </div>
    <dl>{rows.map(([label,value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
  </div>;
}

type Step = {command:Command; label:string; note:string};

function nextStep(stage: Order["stage"], shortage:number):Step {
  if (shortage) return {
    command:"restock", label:"Receive stock",
    note:"Short by " + shortage + (shortage === 1 ? " unit." : " units.") + " Reduce the quantity or simulate a delivery for the difference.",
  };
  switch(stage) {
    case "draft": return {
      command:"reserve",label:"Reserve stock",note:"Set units aside for this order. They stay in the warehouse until dispatch.",
    };
    case "reserved": return {
      command:"dispatch",label:"Dispatch and invoice",note:"Stock is reserved. Dispatch the goods to reduce the on-hand count and issue the invoice.",
    };
    case "invoiced": return {
      command:"pay",label:"Record payment",note:"The order has shipped. Record the full invoice payment to clear the balance.",
    };
    case "paid": return {
      command:"next",label:"New order",note:"Payment received. Start another order with the remaining stock and the same payment history.",
    };
  }
}

export function OrderDesk() {
  const [order,dispatch] = useReducer(transition,initial);
  const {id,stage,quantity,onHand,recent,payments} = order;
  const {total,available,reserved,due,received,shortage} = summary(order);
  const draft = stage === "draft";
  const step = nextStep(stage,shortage);
  const paidCount = id - initial.id + Number(stage === "paid");
  return <section id="orders" className="bf-s-block" aria-labelledby="es-heading">
    <div className="es-title">
      <h2 id="es-heading">From order to payment</h2>
      <button type="button" className="es-reset" onClick={() => dispatch("reset")}><span aria-hidden="true">↺</span> Reset demo</button>
    </div>
    <p className="es-intro">Follow a sample order across three teams. This demo uses fictional prices and makes no real transactions.</p>
    <div className="es-board" data-stage={stage} data-short={shortage>0}>
      <div className="es-toolbar">
        <div className="es-product">
          <span>Order #{id}</span>
          <strong>Wi-Fi access point</strong>
          <span>{money(unitPrice)} each</span>
        </div>
        <div className="es-quantity" role="group" aria-label="Order quantity">
          <span>Quantity</span>
          <div>
            <button type="button" aria-label="Decrease quantity" disabled={!draft || quantity<=1} onClick={() => dispatch("decrease")}>−</button>
            <output>{quantity}</output>
            <button type="button" aria-label="Increase quantity" disabled={!draft || quantity>=limit} onClick={() => dispatch("increase")}>+</button>
          </div>
        </div>
      </div>
      <div className="es-modules" key={id+"-"+stage+"-"+onHand}>
        <Department name="Sales" status={{draft:"Draft",reserved:"Confirmed",invoiced:"Shipped",paid:"Complete"}[stage]}
          rows={[["Quantity",quantity],["Unit price",money(unitPrice)],["Order total",money(total)]]}/>
        <Department name="Inventory" status={shortage ? "Shortage" : draft ? "In stock" : reserved ? "Reserved" : "Dispatched"}
          rows={[["On hand",onHand],["Reserved",reserved],["Available",available]]}/>
        <Department name="Finance" status={due ? "Unpaid" : received ? "Paid" : "Pending"}
          rows={[["Invoice",due || received ? "INV-"+id : "—"],["Received",money(received)],["Balance due",money(due)]]}/>
      </div>
      <div className="es-action">
        <div className="es-buttons">
          <button type="button" className="es-next" onClick={() => dispatch(step.command)}>
            {step.label}<span aria-hidden="true">→</span>
          </button>
          {stage==="reserved" && <button className="es-release" type="button" onClick={() => dispatch("release")}>Release stock</button>}
        </div>
        <p role="status" aria-atomic="true">
          <span className="sr-only">Order {id}. {quantity} units. Total {money(total)}. {available} available. Balance due {money(due)}. </span>
          {step.note}
        </p>
      </div>
    </div>
    {recent.length>0 && <div className="es-history">
      <h3>Recent payments</h3>
      <ol>{recent.map(item => <li key={item.id}>
        <span>INV-{item.id}</span><span>{item.quantity} {item.quantity===1 ? "unit" : "units"}</span><strong>{money(item.amount)}</strong>
      </li>)}</ol>
      <p>Total received across {paidCount} paid {paidCount === 1 ? "order" : "orders"} <strong>{money(payments)}</strong></p>
    </div>}
  </section>;
}
