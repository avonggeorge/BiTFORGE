"use client";

import {useState} from "react";

const designs = [
  {
    name:"Office", title:"Separate staff and guest access",
    description:"A firewall controls traffic between staff devices, visitor Wi-Fi and office equipment. A managed switch powers the access points. A second internet link can keep calls and cloud applications available during an outage.",
    source:"Internet links", edge:"Firewall", hub:"PoE switch", ends:["Staff Wi-Fi","Guest Wi-Fi","Wired desks"],
  },
  {
    name:"Campus", title:"Extend coverage across buildings",
    description:"A fibre backbone links the campus core to each building. Local switches feed access points in lecture halls and residences. Separate access policies let students use shared resources while keeping administrative systems private.",
    source:"ISP connections", edge:"Edge router", hub:"Fibre core", ends:["Lecture halls","Residences","Admin block"],
  },
  {
    name:"Multi-site", title:"Connect branches to shared services",
    description:"Each branch uses an encrypted tunnel to reach approved systems at headquarters. Local internet access keeps everyday traffic off the private link. A backup circuit gives each site a second route if the primary connection fails.",
    source:"Head office", edge:"VPN gateway", hub:"Encrypted WAN", ends:["Branch A","Branch B","Branch C"],
  },
];

export default function NetworkExamples(){
  const [active, setActive]=useState(0);
  const design=designs[active];
  return <section className="bf-s-block" id="examples" aria-labelledby="designs-title">
    <div className="bf-s-filterrow">
      <h2 id="designs-title">Network designs</h2>
      <div className="bf-s-filters" role="group" aria-label="Example network type">
        {designs.map((option,i)=><button key={option.name} type="button"
          aria-pressed={active===i} onClick={()=>setActive(i)}>{option.name}</button>)}
      </div>
    </div>
    <div className="bf-s-example" aria-live="polite">
      <div key={design.name}>
        <p className="bf-s-label">{design.name} example</p>
        <h3>{design.title}</h3>
        <p>{design.description}</p>
        <a href="#project" className="bf-s-secondary">Discuss your site <span aria-hidden="true">↗</span></a>
      </div>
      <figure className="bf-s-map" key={"map-"+design.name} aria-label={design.name+" network diagram"}>
        <div className="bf-s-spine">
          <span>{design.source}</span><i aria-hidden="true"/>
          <span>{design.edge}</span><i aria-hidden="true"/>
          <strong>{design.hub}</strong>
        </div>
        <div className="bf-s-fan" aria-hidden="true"><i/><i/><i/></div>
        <div className="bf-s-ends">{design.ends.map(end=><span key={end}>{end}</span>)}</div>
      </figure>
    </div>
  </section>;
}
