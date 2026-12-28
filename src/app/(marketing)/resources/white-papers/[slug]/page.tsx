import type {Metadata} from "next";
import Image from "next/image";
import Link from "next/link";
import {notFound} from "next/navigation";
import {papers,getPaper,paperPath,pdfPath,coverPath,paperPages,readMinutes} from "@/experiences/resources/whitepapers/papers";
import "@/experiences/services/services.css";
import "@/experiences/resources/whitepapers/whitepapers.css";
type Props={params:Promise<{slug:string}>};
export const dynamicParams=false;
export function generateStaticParams(){return papers.map(p=>({slug:p.slug}));}
export async function generateMetadata({params}:Props):Promise<Metadata>{
 const p=getPaper((await params).slug);if(!p)return {title:"White paper not found"};
 return {title:p.title,description:p.abstract,metadataBase:new URL(process.env.SITE_URL||"http://localhost:3000"),openGraph:{type:"article",title:p.title,description:p.abstract,images:[{url:coverPath(p.slug),width:804,height:1137,alt:"Cover: "+p.title}]}};
}
export default async function WhitePaper({params}:Props){const p=getPaper((await params).slug);if(!p)notFound();
 return <div className="bf-services bf-whitepapers wp-reader" style={{"--wp-topic":p.color} as React.CSSProperties}><article aria-labelledby="wp-title">
 <header className="wp-reader-head wp-wrap"><div><nav className="bf-s-crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><Link href="/resources">Resources</Link><span aria-hidden="true">/</span><Link href="/resources/white-papers">White Papers</Link><span aria-hidden="true">/</span><span aria-current="page">{p.topic}</span></nav><p className="wp-kicker">{p.topic} · 2036 design horizon</p><h1 id="wp-title">{p.title}</h1><p className="wp-lead">{p.subtitle}</p><p className="wp-reader-meta">BiTFORGE editorial · {paperPages} pages · {readMinutes(p)} min read</p><div className="wp-actions"><a href={pdfPath(p.slug)} download className="bf-s-primary">Download PDF ↓</a><a href="#executive-summary" className="wp-link">Read online ↓</a></div></div><figure className="wp-reader-cover"><Image src={coverPath(p.slug)} alt={"Cover: "+p.title} width={804} height={1137} priority unoptimized/><figcaption>Complete PDF publication · 4 pages</figcaption></figure></header>
 <div className="wp-reader-grid wp-wrap"><aside className="wp-toc"><nav aria-label="White paper contents"><p className="wp-kicker">Contents</p><ol><li><a href="#executive-summary">Executive summary</a></li>{p.sections.map(s=><li key={s.id}><a href={"#"+s.id}>{s.heading.split(" / ")[1]}</a></li>)}</ol><a className="wp-download" href={pdfPath(p.slug)} download>Download PDF ↓</a></nav></aside>
 <div className="wp-prose"><section id="executive-summary" aria-labelledby="wp-summary"><p className="wp-kicker">Executive summary</p><h2 id="wp-summary">{p.abstract}</h2><blockquote>{p.thesis}</blockquote><p className="wp-scope">Conceptual design perspective. Not peer-reviewed research, a verified project outcome or a prediction. Artwork is illustrative.</p></section>{p.sections.map(s=><section id={s.id} key={s.id} aria-labelledby={"heading-"+s.id}><h2 id={"heading-"+s.id}>{s.heading.split(" / ")[1]}</h2>{s.paragraphs.map(body=><p key={body}>{body}</p>)}<div className="wp-callout">{s.callout}</div></section>)}<div className="wp-reader-end"><Link className="wp-link" href={p.related}>{p.relatedLabel} ↗</Link><a className="wp-download" href={pdfPath(p.slug)} download>Download complete paper ↓</a></div></div></div></article>
 <section className="wp-section wp-related" aria-labelledby="wp-related-title"><p className="wp-kicker">Continue reading</p><h2 id="wp-related-title">Related perspectives.</h2><div>{papers.filter(other=>other.slug!==p.slug).map(other=><Link key={other.slug} href={paperPath(other.slug)}><Image src={coverPath(other.slug)} alt="" width={804} height={1137} unoptimized/><div><p>{other.topic}</p><h3>{other.title}</h3><span className="wp-link">Read paper ↗</span></div></Link>)}</div><Link className="wp-link" href="/resources/white-papers#publications">← All white papers</Link></section></div>;
}
