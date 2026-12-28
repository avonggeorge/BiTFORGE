import Image from "next/image";
import Link from "next/link";
import BlogDirectory from "@/experiences/resources/blog/BlogDirectory";
import {articlePath,featured,getTopic,readingMinutes} from "@/experiences/resources/blog/articles";
import "@/experiences/services/services.css";
import "@/experiences/resources/blog/blog.css";
export const metadata={title:"Blog",description:"The BiTFORGE journal: original engineering perspectives on infrastructure, software, intelligence, cybersecurity, operations and future systems."};
export default function Blog(){return <div className="bf-services bf-journal">
 <section className="journal-hero" aria-labelledby="journal-title"><div className="journal-wrap">
 <nav className="bf-s-crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><Link href="/resources">Resources</Link><span aria-hidden="true">/</span><span aria-current="page">Blog</span></nav>
 <div className="journal-masthead"><div><p className="journal-kicker">The BiTFORGE journal</p><h1 id="journal-title">Perspectives <em>from the future.</em></h1></div><div><p>Engineering ideas for a world that is still being built. Discover how technology might evolve by 2036 — and the decisions that matter today.</p><a href="#articles" className="journal-link">Browse all articles ↓</a></div></div>
 <article className="journal-feature">
 <Link className="journal-feature-media" href={articlePath(featured.slug)} aria-label={featured.title}><Image src={featured.image} width={featured.width} height={featured.height} alt={featured.alt} priority unoptimized/><span>2036 concept illustration</span></Link>
 <div className="journal-feature-copy"><p className="journal-kicker">Featured perspective</p><p className="journal-feature-meta">{getTopic(featured.topic).label} <span aria-hidden="true">·</span> {readingMinutes(featured)} min read</p><h2><Link href={articlePath(featured.slug)}>{featured.title}</Link></h2><p>{featured.excerpt}</p><Link className="bf-s-primary" href={articlePath(featured.slug)}>Read the feature <span aria-hidden="true">↗</span></Link></div>
 </article>
 </div></section>
 <BlogDirectory/>
 <section className="journal-section journal-cta" aria-labelledby="journal-cta-title"><div><p className="journal-kicker">Continue the conversation</p><h2 id="journal-cta-title">Good ideas deserve discussion.</h2><p>Have a technology challenge, a question or a perspective to share?</p></div><div className="journal-actions"><Link href="/contact/contact-us" className="bf-s-primary">Get in touch <span aria-hidden="true">↗</span></Link><Link href="/resources" className="journal-link">Explore resources ↗</Link></div></section>
 <nav className="journal-section journal-bottom" aria-label="Resource page navigation"><Link href="/resources" className="journal-link">← Resources overview</Link><Link href="/resources/case-studies" className="journal-link">Next · Case Studies →</Link></nav>
 </div>}
