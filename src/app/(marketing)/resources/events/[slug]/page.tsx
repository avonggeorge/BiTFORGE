import type {Metadata} from "next";
import type {CSSProperties} from "react";
import Link from "next/link";
import Image from "next/image";
import {notFound} from "next/navigation";
import Inquiry from "@/features/contact/Inquiry";
import AgendaDownload from "@/experiences/resources/events/AgendaDownload";
import {dateLabel,eventPath,events,getEvent} from "@/experiences/resources/events/events";
import "@/experiences/services/services.css";
import "@/experiences/resources/events/arena.css";
type Props={params:Promise<{slug:string}>};
export const dynamicParams=false;
export function generateStaticParams(){return events.map(e=>({slug:e.slug}));}
export async function generateMetadata({params}:Props):Promise<Metadata>{const e=getEvent((await params).slug);return e?{title:e.title+" — Proposed event",description:e.description+" Illustrative planning proposal; not a confirmed event."}:{title:"Event proposal not found"};}
export default async function EventDetail({params}:Props){const e=getEvent((await params).slug);if(!e)notFound();
 return <div className="bf-services bf-arena ev-detail" style={{"--ev-topic":e.color} as CSSProperties}>
 <section className="ev-wrap ev-detail-hero"><nav className="bf-s-crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><Link href="/resources">Resources</Link><span aria-hidden="true">/</span><Link href="/resources/events">Events</Link><span aria-hidden="true">/</span><span aria-current="page">{e.title}</span></nav><div className="ev-detail-grid"><div><p className="ev-kicker">{e.topic} · Proposed {e.format}</p><h1>{e.title}</h1><p className="ev-lead">{e.description}</p><div className="ev-detail-facts"><div><span>Illustrative planning date</span><strong><time dateTime={e.date}>{dateLabel(e.date)}</time></strong></div><div><span>Indicative duration</span><strong>{e.minutes} minutes</strong></div><div><span>Delivery & venue</span><strong>To be determined</strong></div></div><p className="ev-disclaimer">This is a concept for a possible future session. The date, venue, speakers and format have not been confirmed. No ticketing or booking is open.</p><div className="ev-actions"><a href="#interest" className="ev-primary">Express interest ↓</a><AgendaDownload event={e}/></div></div><Image src={e.image} width={960} height={640} alt={"Concept illustration of "+e.topic.toLowerCase()} unoptimized priority className="ev-detail-art"/></div></section>
 <section className="ev-wrap ev-agenda" aria-labelledby="ev-agenda-title"><div><p className="ev-kicker">Draft session outline</p><h2 id="ev-agenda-title">An agenda for exploration.</h2><p>Times below are relative to the proposed session start, not confirmed event times.</p><h3>Who it is for</h3><p>{e.audience}</p></div><ol>{e.agenda.map((a,i)=><li key={a.title}><span>{e.agenda.slice(0,i).reduce((n,x)=>n+x.minutes,0).toString().padStart(2,"0")} min</span><div><h3>{a.title}</h3><p>{a.description}</p><span>{a.minutes} min</span></div></li>)}</ol></section>
 <section className="ev-wrap ev-outcomes"><div><p className="ev-kicker">Learning objectives</p><h2>What we would explore.</h2></div><ul>{e.outcomes.map(o=><li key={o}>{o}</li>)}</ul><div className="ev-related-links"><Link className="ev-link" href={e.related}>Explore related technology ↗</Link><Link className="ev-link" href={e.resource}>Explore related resource ↗</Link></div></section>
 <section id="interest" className="ev-wrap ev-interest"><div><p className="ev-kicker">Event inquiry</p><h2>Interested in this proposal?</h2><p>Send BiTFORGE an inquiry about the session, your learning goals or potential collaboration. Submitting an inquiry is not a registration and does not reserve a place.</p><p className="ev-disclaimer">Only contact details and your message are submitted using the existing BiTFORGE contact service. Please do not include sensitive information.</p></div><Inquiry category={"Event interest: "+e.title}/></section>
 <section className="ev-wrap ev-more"><h2>Other proposed sessions.</h2><div>{events.filter(x=>x.slug!==e.slug).slice(0,3).map(x=><Link href={eventPath(x.slug)} key={x.slug}><p className="ev-kicker">{x.format} · Proposed</p><h3>{x.title}</h3><span className="ev-link">View agenda ↗</span></Link>)}</div><Link className="ev-link" href="/resources/events#programme">← All event proposals</Link></section>
 </div>;
}
