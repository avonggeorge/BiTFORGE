import type {Metadata} from "next";
import type {CSSProperties} from "react";
import Link from "next/link";
import Image from "next/image";
import {notFound} from "next/navigation";
import TheatrePlayer from "@/experiences/resources/videos/TheatrePlayer";
import {films,getFilm,filmAsset,filmPath,timecode} from "@/experiences/resources/videos/films";
import "@/experiences/services/services.css";
import "@/experiences/resources/videos/theatre.css";
type Props={params:Promise<{slug:string}>};
export const dynamicParams=false;
export function generateStaticParams(){return films.map(f=>({slug:f.slug}));}
export async function generateMetadata({params}:Props):Promise<Metadata>{const f=getFilm((await params).slug);return f?{title:f.title,description:f.description}:{title:"Film not found"};}
export default async function FilmPage({params}:Props){const f=getFilm((await params).slug);if(!f)notFound();
 return <div className="bf-services bf-theatre dt-watch" style={{"--dt-accent":f.color} as CSSProperties}>
 <div className="dt-wrap dt-watch-head"><nav className="bf-s-crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><Link href="/resources">Resources</Link><span aria-hidden="true">/</span><Link href="/resources/videos">Videos</Link><span aria-hidden="true">/</span><span aria-current="page">{f.title}</span></nav>
 <p className="dt-kicker">{f.topic} · Digital Theatre</p><h1>{f.title}<em>.</em></h1><p className="dt-lead">{f.description}</p><a className="dt-link" href="#transcript">Read the transcript ↓</a></div>
 <section className="dt-wrap dt-watch-media" aria-label="Film player"><TheatrePlayer film={f} chapters/></section>
 <article id="transcript" className="dt-wrap dt-transcript"><div><p className="dt-kicker">Accessible film companion</p><h2>Full transcript.</h2><p>Silent, original motion graphics with on-screen text. This expanded text describes the concepts and visual sequence without requiring the film.</p></div><div className="dt-transcript-list">{f.chapters.map((ch,i)=><section key={ch.title}><span>{timecode(i*6)} – {timecode((i+1)*6)}</span><div><h3>{ch.title}</h3><p>{ch.transcript}</p></div></section>)}</div></article>
 <section className="dt-wrap dt-explore"><div className="dt-section-head"><div><p className="dt-kicker">Engineering context</p><h2>Explore the concept.</h2></div><p>This is a simplified educational illustration, not a verified implementation, product demonstration or performance claim.</p></div><div className="dt-explore-grid dt-two"><Link href={f.related}><h3>{f.relatedLabel}</h3><span className="dt-link">Discover technology ↗</span></Link><Link href={f.study}><h3>Explore a related experiment</h3><span className="dt-link">Open research ↗</span></Link></div></section>
 <section className="dt-wrap dt-more"><h2>Continue watching.</h2><div className="dt-film-grid dt-two">{films.filter(other=>other.slug!==f.slug).map(other=><article className="dt-film" key={other.slug}><Link className="dt-film-image" href={filmPath(other.slug)} aria-label={"Watch "+other.title}><Image src={filmAsset(other.slug,"webp")} width={960} height={540} alt="" unoptimized/><span className="dt-play-icon" aria-hidden="true"></span><span className="dt-duration">{timecode(other.duration)}</span></Link><div className="dt-film-body"><p className="dt-kicker">{other.topic}</p><h3><Link href={filmPath(other.slug)}>{other.title}</Link></h3></div></article>)}</div><Link className="dt-link" href="/resources/videos#films">← All films</Link></section>
 </div>;
}
