import type {Metadata} from "next";
import type {CSSProperties} from "react";
import Link from "next/link";
import Image from "next/image";
import {notFound} from "next/navigation";
import {getProfile,profilePath,roleProfiles} from "@/experiences/careers/positions";
import ProfileDownload from "@/experiences/careers/ProfileDownload";
import "@/experiences/services/services.css";
import "@/experiences/careers/talent.css";
type Props={params:Promise<{slug:string}>};
export const dynamicParams=false;
export function generateStaticParams(){return roleProfiles.map(p=>({slug:p.slug}));}
export async function generateMetadata({params}:Props):Promise<Metadata>{const p=getProfile((await params).slug);return p?{title:p.title+" — Illustrative role profile",description:p.description+" Career exploration only; not a vacancy."}:{title:"Role profile not found"};}
export default async function RoleProfilePage({params}:Props){const p=getProfile((await params).slug);if(!p)notFound();
 return <div className="bf-services bf-talent tg-profile" style={{"--tg-track":p.color} as CSSProperties}>
 <section className="tg-wrap tg-profile-hero"><nav className="bf-s-crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><Link href="/careers">Careers</Link><span aria-hidden="true">/</span><Link href="/careers/open-positions">Open Positions</Link><span aria-hidden="true">/</span><span aria-current="page">{p.title}</span></nav><div className="tg-profile-grid"><div><p className="tg-kicker">{p.family} · Illustrative role profile</p><h1>{p.title}</h1><p className="tg-lead">{p.description}</p><p className="tg-profile-level">Indicative preparation level: <strong>{p.level}</strong></p><p className="tg-disclaimer">This profile is for career exploration. It is not a vacancy, a job offer, an application or confirmed hiring criteria. No employment location, compensation or eligibility is implied.</p><div className="tg-actions"><ProfileDownload profile={p}/><Link className="tg-primary" href="/careers#pathways">Explore preparation pathways ↗</Link></div></div><Image className="tg-profile-art" src={p.image} width={960} height={640} alt={"Concept illustration of "+p.family.toLowerCase()} priority unoptimized/></div></section>
 <section className="tg-wrap tg-detail-block"><div><p className="tg-kicker">Illustrative scope</p><h2>What the work could involve.</h2></div><ul className="tg-detail-list">{p.scope.map(s=><li key={s}>{s}</li>)}</ul></section>
 <section className="tg-wrap tg-detail-block"><div><p className="tg-kicker">Capability building</p><h2>Skills to develop.</h2><p>These are example technical capabilities, not recruitment requirements.</p></div><ul className="tg-detail-list">{p.capabilities.map(s=><li key={s}>{s}</li>)}</ul></section>
 <section className="tg-wrap tg-exercise"><div><p className="tg-kicker">Independent project</p><h2>Practice the discipline.</h2><p>{p.exercise}</p><Link className="tg-link" href={p.related}>Explore related technology ↗</Link></div><div><h3>Evidence to prepare</h3><p>{p.evidence}</p><p className="tg-note">Use an authorized environment. Explain assumptions, limitations and the results of your own work.</p><ProfileDownload profile={p}/></div></section>
 <section className="tg-wrap tg-prepare"><div className="tg-head"><h2>Explore other role profiles.</h2><p>Discover adjacent technical disciplines and skills.</p></div><div className="tg-prepare-grid">{roleProfiles.filter(x=>x.slug!==p.slug).slice(0,3).map(x=><Link href={profilePath(x.slug)} key={x.slug}><p className="tg-kicker">{x.family}</p><h3>{x.title}</h3><span className="tg-link">Explore profile ↗</span></Link>)}</div></section><nav className="tg-wrap tg-bottom" aria-label="Role profile navigation"><Link className="tg-link" href="/careers/open-positions#positions">← All role profiles</Link><Link className="tg-link" href="/careers#career-interest">General career inquiry ↗</Link></nav>
 </div>;}
