import Image from "next/image";
import Link from "next/link";
import StoryChapters from "@/experiences/company/story/StoryChapters";
import "@/experiences/services/services.css";
import "@/experiences/company/story/story.css";
export const metadata={title:"Our Story",description:"The story behind BiTFORGE: a journey from network engineering and IT operations to software engineering, united by a belief in building technology bit by bit."};
export default function OurStory(){return <div className="bf-services bf-story">
 <section className="story-hero" aria-labelledby="story-title">
  <div className="story-hero-art"><Image src="/company/story.webp" alt="" width={1536} height={1024} priority unoptimized/></div>
  <div className="story-hero-inner"><div className="story-hero-copy">
   <nav className="bf-s-crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><Link href="/company">Company</Link><span aria-hidden="true">/</span><span aria-current="page">Our story</span></nav>
   <p className="story-label">Our story</p>
   <h1 id="story-title">Every bit <em>has a beginning.</em></h1>
   <p>From connecting systems to creating them, BiTFORGE is shaped by a belief that meaningful technology is built with curiosity, precision and purpose.</p>
   <div className="story-actions"><a className="bf-s-primary" href="#journey">Explore the journey <span aria-hidden="true">↓</span></a><Link className="story-link" href="/company/about">About BiTFORGE ↗</Link></div>
  </div><p className="story-hero-caption">The art of building, bit by bit. Concept illustration.</p></div>
 </section>
 <section className="story-section story-opening" aria-labelledby="story-opening-title"><p className="story-label">The original idea</p><div><h2 id="story-opening-title">Technology is never just technology.</h2><p>Behind every connection is a person. Behind every application is a problem worth solving. Behind every dependable system is the patience to make many small decisions well. BiTFORGE’s identity is built around that understanding.</p></div></section>
 <StoryChapters/>
 <section className="story-section story-name" aria-labelledby="story-name-title"><div className="story-name-copy"><p className="story-label">Behind the name</p><h2 id="story-name-title">Small pieces. <em>Extraordinary possibilities.</em></h2><p>BIT represents the fundamental unit of digital information. FORGE represents the deliberate craft of shaping something useful from raw materials. Together, they express an engineering mindset: meaningful progress comes through thoughtful, incremental work.</p></div>
  <div className="story-name-visual"><div><h3>BiT<span>FORGE</span></h3><p>We build technology, bit by bit.</p></div><div className="story-name-meaning"><article><h4>BIT</h4><p>Digital foundations. Ideas. Precision.</p></article><article><h4>FORGE</h4><p>Craft. Iteration. Transformation.</p></article></div></div>
 </section>
 <section className="story-section story-future" aria-labelledby="story-future-title"><div><p className="story-label">The next chapter · 2036</p><h2 id="story-future-title">The story is still being written.</h2></div><div><p>Rooted in Nigeria, BiTFORGE looks toward a future in which intelligent software, resilient infrastructure and responsible automation can expand opportunities for people and organizations. The ambition is to grow through meaningful engineering, learning and collaboration — one solution at a time.</p><div className="story-actions"><Link className="bf-s-primary" href="/company/mission-vision">Our mission & vision <span aria-hidden="true">↗</span></Link><Link className="story-link" href="/contact/contact-us">Start a conversation ↗</Link></div></div></section>
 <nav className="story-section story-bottom" aria-label="Company page navigation"><Link className="story-link" href="/company/about">← About BiTFORGE</Link><Link className="story-link" href="/company/mission-vision">Next · Mission & vision →</Link></nav>
 </div>;}
