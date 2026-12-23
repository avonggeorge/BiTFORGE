"use client";

import Image from "next/image";
import { useReducer, useState } from "react";
import { customers, initialSchedule, review, schedule, times } from "./schedule";

export function Launch() {
  const [run, replay] = useState(0);
  return <div className="bf-s-art" aria-hidden="true"
    onPointerEnter={event => { if (event.pointerType === "mouse") replay(n => n + 1); }}
    onPointerDown={() => replay(n => n + 1)}>
    <Image priority unoptimized src="/solutions/startups.webp" alt="" width={1536} height={1024}/>
    <svg key={run} viewBox="0 0 1536 1024" fill="none">
      <path pathLength="100" d="M409 321C457 207 760 107 917 109"/>
      <path pathLength="100" d="M1116 184C1401 191 1273 311 960 425"/>
      <path pathLength="100" d="M652 383C365 362 525 208 873 145"/>
      <circle cx="1194" cy="469" r="58"/>
      <circle cx="366" cy="416" r="60"/>
    </svg>
  </div>;
}

export function BookingDemo() {
  const [state, send] = useReducer(schedule, undefined, initialSchedule);
  const {active, slots, cancelled} = state;
  const {draft, confirmed, taken, conflict, alternative, other} = review(state);
  const booked = confirmed === draft;
  const count = customers.filter(name => slots[name].confirmed).length;

  let title = "Ready to book";
  let note = "Confirm a time for " + active + ". Then switch to " + other + " and try the same time.";
  if (conflict) {
    title = draft + " is already booked";
    note = "Choose another time for " + active + "." + (confirmed ? " The " + confirmed + " booking stays in place." : " The first booking stays in place.");
  } else if (booked) {
    title = active + " is booked for " + confirmed;
    note = count === 2 ? "Both customers have a session. Pick a new time to move one, or cancel to free up a slot."
      : "Switch to " + other + " and try " + draft + " to see how the prototype handles a clash.";
  } else if (confirmed) {
    title = "Move from " + confirmed + " to " + draft + "?";
    note = active + " keeps the original time until you confirm the change.";
  } else if (cancelled) {
    title = "Booking cancelled";
    note = draft + " is available again. Either customer can book it.";
  } else if (taken) {
    title = draft + " is available";
    note = "Confirm this session for " + active + ". The " + taken + " booking will stay in place.";
  }

  function advance() {
    if (booked) send({type:"switch", customer:other});
    else if (conflict && alternative) send({type:"choose", time:alternative});
    else send({type:"confirm"});
  }

  return <section className="bf-s-block" id="prototype" aria-labelledby="su-demo">
    <p className="bf-s-label">Interactive prototype</p>
    <h2 id="su-demo">Two customers. One time slot.</h2>
    <p className="sol-intro">Try booking a portrait session for Ada and Timi at a fictional Abuja studio. No real appointments are made.</p>
    <div className="su-demo">
      <div className="su-app">
        <div className="su-heading">
          <svg viewBox="0 0 32 32" width="36" height="36" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8">
            <circle cx="16" cy="16" r="14"/>
            {[0,60,120,180,240,300].map(angle => <path key={angle} transform={"rotate("+angle+" 16 16)"} d="M8 4.5 19 11"/>)}
          </svg>
          <div><h3>Portrait session</h3><p>Saturday · 30 minutes · WAT</p></div>
        </div>
        <div className="su-people" role="group" aria-label="Book as">
          {customers.map(person => <button key={person} type="button" aria-pressed={active===person}
            onClick={()=>send({type:"switch",customer:person})}>Book as {person}</button>)}
        </div>
        <div className="su-times" role="group" aria-label="Choose a start time in West Africa Time">
          {times.map(time => <button type="button" key={time} aria-pressed={draft===time}
            data-occupied={taken===time} data-own={confirmed===time}
            onClick={()=>send({type:"choose",time})}>
            {time}<small>{taken===time ? "Taken" : confirmed===time ? "Yours" : "Open"}</small>
          </button>)}
        </div>
        <p className="su-state" role="status" data-conflict={conflict}>{title}</p>
        <div className="su-buttons">
          <button type="button" className="su-confirm" onClick={advance}>
            {booked ? "Switch to " + other : conflict ? "Select " + alternative : confirmed ? "Confirm change" : "Confirm " + draft}
            <span aria-hidden="true">→</span>
          </button>
          {confirmed && <button type="button" className="su-cancel" onClick={()=>send({type:"cancel"})}>Cancel {confirmed}</button>}
        </div>
      </div>
      <div className="su-studio">
        <div className="su-row">
          <h3>Studio calendar</h3>
          <button className="su-reset" type="button" onClick={()=>send({type:"reset"})}><span aria-hidden="true">↺</span> Reset</button>
        </div>
        <div className="su-list" aria-live="polite" aria-atomic="true">
          {customers.map(person => <div key={person} className="su-row">
            <span className="su-avatar" aria-hidden="true">{person[0]}</span>
            <span>{person}</span>
            <span className="su-record" data-booked={!!slots[person].confirmed}>
              {slots[person].confirmed ? slots[person].confirmed + " · Confirmed" : "No booking"}
            </span>
          </div>)}
        </div>
        <div className="su-guide">
          <p className="bf-s-label">Try it</p>
          <p aria-live="polite">{note}</p>
        </div>
      </div>
    </div>
  </section>;
}
