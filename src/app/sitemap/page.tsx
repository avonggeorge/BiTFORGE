import Link from "next/link";
import {pages} from "@/lib/pages";
import {articlePath,articles} from "@/experiences/resources/blog/articles";
import {paperPath,papers} from "@/experiences/resources/whitepapers/papers";
import {researchPath,studies} from "@/experiences/resources/research/studies";
import {films,filmPath} from "@/experiences/resources/videos/films";
import {events,eventPath} from "@/experiences/resources/events/events";
import {roleProfiles,profilePath} from "@/experiences/careers/positions";
export default function Sitemap(){return <section className="section"><h1>Sitemap</h1>{pages.map(p=><p key={p.path}><Link href={p.path}>{p.title}</Link></p>)}<h2>Blog articles</h2>{articles.map(a=><p key={a.slug}><Link href={articlePath(a.slug)}>{a.title}</Link></p>)}<h2>White papers</h2>{papers.map(p=><p key={p.slug}><Link href={paperPath(p.slug)}>{p.title}</Link></p>)}<h2>Research studies</h2>{studies.map(s=><p key={s.slug}><Link href={researchPath(s.slug)}>{s.title}</Link></p>)}<h2>Videos</h2>{films.map(f=><p key={f.slug}><Link href={filmPath(f.slug)}>{f.title}</Link></p>)}<h2>Proposed events</h2>{events.map(e=><p key={e.slug}><Link href={eventPath(e.slug)}>{e.title} (proposed)</Link></p>)}<h2>Illustrative career role profiles</h2>{roleProfiles.map(p=><p key={p.slug}><Link href={profilePath(p.slug)}>{p.title} (illustrative)</Link></p>)}</section>}
