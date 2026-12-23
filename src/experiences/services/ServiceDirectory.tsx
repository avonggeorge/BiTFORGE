"use client";

import Link from "next/link";
import { useState, type CSSProperties } from "react";
import { getPage } from "@/lib/pages";
import { tint } from "@/components/layout/navigation/directory";

const filters = ["All services","Infrastructure","Software & AI","Security & operations"];
const offerings = [
  ["network-infrastructure",1,"Connect people across buildings and branches with wired networks, enterprise Wi-Fi and backup links."],
  ["software-engineering",2,"Build web applications, APIs and integrations around how your team actually works."],
  ["cloud-infrastructure",1,"Move workloads to the cloud with a plan for access, backups and running costs."],
  ["artificial-intelligence",2,"Turn documents and operational data into searchable knowledge and decision support tools."],
  ["cybersecurity",3,"Review who can reach critical systems, close gaps in access controls and prepare for incidents."],
  ["managed-services",3,"Keep systems running with monitoring, routine maintenance and a clear path for resolving incidents."],
  ["automation",2,"Connect your tools and automate approvals, notifications and recurring reports."],
  ["digital-transformation",3,"Replace manual processes and ageing systems in stages while keeping day-to-day work moving."],
  ["enterprise-systems",1,"Connect finance, customer and operations platforms so teams work from consistent records."],
] as const;

export default function ServiceDirectory(){
  const [selected,setSelected]=useState(0);
  const visible=offerings.filter(([,group])=>!selected || selected===group);
  return <section id="services" className="bf-s-block" aria-labelledby="directory-title">
    <div className="bf-s-filterrow">
      <h2 id="directory-title">Our services</h2>
      <div className="bf-s-filters" role="group" aria-label="Filter services">
        {filters.map((label,i)=><button type="button" key={label} aria-pressed={selected===i}
          onClick={()=>setSelected(i)}>{label}</button>)}
      </div>
    </div>
    <span className="sr-only" role="status">{visible.length} services</span>
    <div className="bf-s-cards">{visible.map(([slug,,copy])=>{
      const item=getPage("/services/"+slug);
      return <Link href={item.path} key={slug} prefetch={false}
        style={{"--tone":tint(item)} as CSSProperties}>
        <div aria-hidden="true" className="bf-s-symbols">
          <span className={"bf-icon bf-"+slug}><i/><i/><i/></span><span>↗</span>
        </div>
        <h3>{item.title}</h3><p>{copy}</p>
      </Link>;
    })}</div>
  </section>;
}
