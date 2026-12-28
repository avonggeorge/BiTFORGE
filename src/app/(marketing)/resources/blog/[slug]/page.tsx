import type {Metadata} from "next";
import Image from "next/image";
import Link from "next/link";
import {notFound} from "next/navigation";
import {articlePath,articles,getArticle,getTopic,readingMinutes} from "@/experiences/resources/blog/articles";
import "@/experiences/services/services.css";
import "@/experiences/resources/blog/blog.css";
type Props={params:Promise<{slug:string}>};
export const dynamicParams=false;
export function generateStaticParams(){return articles.map(a=>({slug:a.slug}));}
export async function generateMetadata({params}:Props):Promise<Metadata>{
 const a=getArticle((await params).slug);if(!a)return {title:"Article not found"};
 return {title:a.title,description:a.excerpt,metadataBase:new URL(process.env.SITE_URL||"http://localhost:3000"),openGraph:{type:"article",title:a.title,description:a.excerpt,images:[{url:a.image,width:a.width,height:a.height,alt:a.alt}]}};
}
export default async function BlogArticle({params}:Props){
 const a=getArticle((await params).slug);if(!a)notFound();
 const topic=getTopic(a.topic),index=articles.indexOf(a);
 const next=articles[(index+1)%articles.length],previous=articles[(index+articles.length-1)%articles.length];
 return <div className="bf-services bf-journal bf-journal-reader" style={{"--topic-color":topic.color} as React.CSSProperties}>
 <article aria-labelledby="article-title" className="journal-article">
 <div className="journal-article-head journal-wrap">
 <nav className="bf-s-crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><Link href="/resources">Resources</Link><span aria-hidden="true">/</span><Link href="/resources/blog">Blog</Link><span aria-hidden="true">/</span><span aria-current="page">{topic.label}</span></nav>
 <div className="journal-article-title"><p className="journal-kicker">{topic.label} · Engineering perspective</p><h1 id="article-title">{a.title}</h1><p className="journal-article-deck">{a.excerpt}</p><p className="journal-article-byline">BiTFORGE editorial <span aria-hidden="true">·</span> {readingMinutes(a)} min read</p></div>
 <figure className="journal-article-image"><Image src={a.image} width={a.width} height={a.height} alt={a.alt} priority unoptimized/><figcaption>Concept illustration · not a statement of existing facilities or capabilities</figcaption></figure>
 </div>
 <div className="journal-reader-grid journal-wrap">
 <aside className="journal-toc"><nav aria-label="Article contents"><p className="journal-kicker">In this article</p><ol>{a.sections.map(s=><li key={s.id}><a href={"#"+s.id}>{s.heading}</a></li>)}<li><a href="#takeaway">Key takeaway</a></li></ol><Link className="journal-link" href="/resources/blog#articles">← All articles</Link></nav></aside>
 <div className="journal-prose"><p className="journal-lead">{a.lead}</p>{a.sections.map(s=><section key={s.id} id={s.id} aria-labelledby={"heading-"+s.id}><h2 id={"heading-"+s.id}>{s.heading}</h2>{s.paragraphs.map(p=><p key={p}>{p}</p>)}</section>)}
 <section className="journal-takeaway" id="takeaway" aria-labelledby="takeaway-title"><p className="journal-kicker" id="takeaway-title">Key takeaway</p><p>{a.takeaway}</p></section>
 <p className="journal-editorial-note">A conceptual engineering perspective, not a prediction or a report of verified project outcomes.</p>
 <Link href={a.related} className="journal-link">{a.relatedLabel} ↗</Link>
 </div>
 </div>
 </article>
 <section className="journal-section journal-related" aria-labelledby="related-title"><div><p className="journal-kicker">Keep reading</p><h2 id="related-title">More perspectives.</h2></div><div className="journal-related-grid">{[previous,next].map(b=><Link key={b.slug} href={articlePath(b.slug)} className="journal-related-card"><p className="journal-card-meta"><span>{getTopic(b.topic).label}</span><span>{readingMinutes(b)} min read</span></p><h3>{b.title}</h3><span className="journal-link">Read article ↗</span></Link>)}</div><Link href="/resources/blog#articles" className="journal-link">Browse the journal ↗</Link></section>
 </div>
}
