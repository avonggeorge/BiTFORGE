import type {Metadata} from "next";
import Link from "next/link";
import Image from "next/image";
import {notFound} from "next/navigation";
import ResearchLab from "@/experiences/resources/research/ResearchLab";
import {studies,getStudy,researchPath} from "@/experiences/resources/research/studies";
import "@/experiences/services/services.css";
import "@/experiences/resources/research/research.css";
type Props={params:Promise<{slug:string}>};
export const dynamicParams=false;
export function generateStaticParams(){return studies.map(s=>({slug:s.slug}));}
export async function generateMetadata({params}:Props):Promise<Metadata>{const s=getStudy((await params).slug);return s?{title:s.title,description:s.question}:{title:"Study not found"};}
export default async function ResearchStudy({params}:Props){const s=getStudy((await params).slug);if(!s)notFound();return <div className="bf-services bf-research rs-reader" style={{"--rs-topic":s.color} as React.CSSProperties}><article aria-labelledby="rs-title">
 <section className="rs-reader-head rs-wrap"><div><nav className="bf-s-crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><Link href="/resources">Resources</Link><span aria-hidden="true">/</span><Link href="/resources/research-papers">Research Papers</Link><span aria-hidden="true">/</span><span aria-current="page">{s.topic}</span></nav><p className="rs-kicker">{s.topic} · Conceptual study</p><h1 id="rs-title">{s.title}</h1><p className="rs-lead">{s.question}</p><p className="rs-note">BiTFORGE editorial · Deterministic experiment · Synthetic inputs</p><div className="rs-actions"><a className="bf-s-primary" href="#experiment">Run the experiment ↓</a><a className="rs-link" href="#methodology">Read the method ↓</a></div></div><figure className="rs-reader-art"><Image src={s.image} alt={"Concept illustration of "+s.topic.toLowerCase()} width={1536} height={1024} unoptimized priority/><figcaption>Concept illustration · not experimental evidence</figcaption></figure></section>
 <section className="rs-section rs-study-method" id="methodology" aria-labelledby="rs-method-title"><div><p className="rs-kicker">Research hypothesis</p><h2 id="rs-method-title">{s.hypothesis}</h2></div><div><h3>Experimental method</h3><p>{s.method}</p><p>Change the controls below to test the hypothesis under different permitted settings. No external data is collected and no live service is accessed.</p></div></section>
 <ResearchLab study={s}/>
 <section className="rs-section rs-study-interpret"><div><p className="rs-kicker">Interpretation</p><h2>Model behavior, not empirical proof.</h2></div><div><p>{s.interpretation}</p><p>Further real-world investigation would require a suitable dataset or environment, independently defined acceptance criteria and reviewed experimental evidence.</p><Link className="rs-link" href={s.related}>{s.relatedLabel} ↗</Link></div></section></article>
 <section className="rs-section rs-related"><p className="rs-kicker">Continue exploring</p><h2>Other experimental studies.</h2><div>{studies.filter(o=>o.id!==s.id).map(o=><Link key={o.slug} href={researchPath(o.slug)}><p>{o.topic}</p><h3>{o.title}</h3><span className="rs-link">Open study ↗</span></Link>)}</div><Link href="/resources/research-papers#studies" className="rs-link">← All research studies</Link></section></div>;}
