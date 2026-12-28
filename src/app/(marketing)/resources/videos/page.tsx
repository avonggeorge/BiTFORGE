import Link from "next/link";
import FilmDirectory from "@/experiences/resources/videos/FilmDirectory";
import TheatrePlayer from "@/experiences/resources/videos/TheatrePlayer";
import {films,filmPath} from "@/experiences/resources/videos/films";
import "@/experiences/services/services.css";
import "@/experiences/resources/videos/theatre.css";
export const metadata={title:"Videos",description:"The BiTFORGE Digital Theatre: original short visual explainers about artificial intelligence, cybersecurity and digital twins."};
export default function Videos(){const featured=films[0];return <div className="bf-services bf-theatre">
 <section className="dt-hero"><div className="dt-wrap"><nav className="bf-s-crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><Link href="/resources">Resources</Link><span aria-hidden="true">/</span><span aria-current="page">Videos</span></nav>
 <div className="dt-hero-intro"><div><p className="dt-kicker">BiTFORGE Digital Theatre</p><h1>Ideas in <em>motion.</em></h1></div><div><p className="dt-lead">Step inside the technology of tomorrow. Explore short visual journeys through intelligent systems, digital trust and the connected physical world.</p><a className="dt-link" href="#films">Explore the film library ↓</a></div></div>
 <div className="dt-feature"><div className="dt-feature-media"><TheatrePlayer film={featured}/></div><div className="dt-feature-info"><p className="dt-kicker">Featured film · {featured.topic}</p><h2>{featured.title}</h2><p>{featured.description}</p><p className="dt-note">Original concept animation · 4 chapters · Readable without audio.</p><Link className="dt-primary" href={filmPath(featured.slug)}>Open film & transcript ↗</Link></div></div>
 </div></section>
 <FilmDirectory/>
 <section className="dt-wrap dt-explore"><div className="dt-section-head"><div><p className="dt-kicker">Go deeper</p><h2>From the screen<br/>to the science.</h2></div><p>These films are conceptual educational illustrations, not footage of deployed BiTFORGE products or predictions of future outcomes. Explore the underlying engineering in our research and technology resources.</p></div><div className="dt-explore-grid"><Link href="/resources/research-papers"><h3>Research Papers</h3><p>Inspect the assumptions behind reproducible synthetic experiments.</p><span className="dt-link">Explore research ↗</span></Link><Link href="/technology"><h3>Technology</h3><p>Discover the technologies that could shape the next decade.</p><span className="dt-link">Explore technology ↗</span></Link><Link href="/resources/documentation"><h3>Documentation</h3><p>Explore technical references and implementation guidance.</p><span className="dt-link">Explore documentation ↗</span></Link></div></section>
 <nav className="dt-wrap dt-bottom" aria-label="Resource page navigation"><Link href="/resources/research-papers" className="dt-link">← Research Papers</Link><Link href="/resources/events" className="dt-link">Next · Events →</Link></nav>
 </div>;}
