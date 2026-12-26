"use client";
import {useEffect,useState,type CSSProperties} from "react";
import Link from "next/link";
import {chapters} from "./story";
export default function StoryChapters(){
 const [active,setActive]=useState<string>(chapters[0].id);
 useEffect(()=>{
  let frame=0;
  const update=()=>{
   frame=0;
   const line=Math.min(window.innerHeight*.42,320);
   let selected:string=chapters[0].id;
   for(const chapter of chapters){
    const element=document.getElementById(chapter.id);
    if(element&&element.getBoundingClientRect().top<=line)selected=chapter.id;
   }
   setActive(selected);
  };
  const schedule=()=>{if(!frame)frame=requestAnimationFrame(update);};
  update();
  window.addEventListener("scroll",schedule,{passive:true});
  window.addEventListener("resize",schedule);
  return()=>{window.removeEventListener("scroll",schedule);window.removeEventListener("resize",schedule);if(frame)cancelAnimationFrame(frame);};
 },[]);
 return <section className="story-section story-journey" id="journey" aria-labelledby="story-journey-title">
  <div className="story-journey-intro"><p className="story-label">The journey</p><h2 id="story-journey-title">Experience became philosophy.</h2><p>Three engineering perspectives shaped a single idea: technology should be connected, useful and dependable.</p></div>
  <div className="story-track">
   <nav className="story-index" aria-label="Story chapters">
    {chapters.map(chapter=><a key={chapter.id} href={"#"+chapter.id} aria-current={active===chapter.id?"location":undefined} style={{"--chapter-color":chapter.color} as CSSProperties}><span className="story-index-dot" aria-hidden="true"/>{chapter.label}</a>)}
   </nav>
   <div className="story-chapters">
    {chapters.map(chapter=><article className="story-chapter" key={chapter.id} id={chapter.id} style={{"--chapter-color":chapter.color} as CSSProperties} aria-labelledby={chapter.id+"-title"}><p className="story-label">{chapter.label}</p><h3 id={chapter.id+"-title"}>{chapter.title}</h3><p>{chapter.description}</p><blockquote>{chapter.insight}</blockquote><Link className="story-link" href={chapter.link}>{chapter.linkLabel} <span aria-hidden="true">↗</span></Link></article>)}
   </div>
  </div>
 </section>;
}
