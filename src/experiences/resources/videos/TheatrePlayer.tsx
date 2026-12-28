"use client";
import {useRef,useState} from "react";
import {filmAsset,timecode,type Film} from "./films";

export default function TheatrePlayer({film,chapters=false}:{film:Film;chapters?:boolean}){
 const ref=useRef<HTMLVideoElement>(null);
 const pending=useRef<number|null>(null);
 const [current,setCurrent]=useState(0),[failed,setFailed]=useState(false),[notice,setNotice]=useState("");
 function seek(seconds:number){
  const video=ref.current;
  if(!video)return;
  setNotice("");
  if(video.readyState>=1){video.currentTime=seconds;setCurrent(seconds);}
  else {pending.current=seconds;video.preload="metadata";if(video.networkState!==2)video.load();}
 }
 return <div className="dt-player">
  <div className="dt-screen">
   <video ref={ref} controls playsInline preload="none" poster={filmAsset(film.slug,"webp")} aria-label={film.title+" — silent animated explainer"}
     onLoadedMetadata={()=>{if(ref.current&&pending.current!==null){ref.current.currentTime=pending.current;setCurrent(pending.current);pending.current=null;}}}
     onTimeUpdate={()=>setCurrent(ref.current?.currentTime??0)} onError={()=>{setFailed(true);setNotice("Playback is unavailable in this browser. Download the film or read the transcript.");}}
     onCanPlay={()=>{setFailed(false);setNotice("");}}>
    <source src={filmAsset(film.slug,"mp4")} type="video/mp4"/>
    Your browser does not support embedded video. Use the download link below.
   </video>
  </div>
  <div className="dt-player-meta"><span><i/> Silent motion explainer · {timecode(film.duration)}</span><a href={filmAsset(film.slug,"mp4")} download>Download MP4 ↓</a></div>
  {failed&&<p className="dt-playback-error" role="status">{notice}</p>}
  {chapters&&<div className="dt-chapters"><h2>Chapters</h2><div className="dt-chapter-list">{film.chapters.map((ch,i)=><button type="button" key={ch.title} aria-current={Math.min(3,Math.floor(current/6))===i?"true":undefined} onClick={()=>seek(i*6)}><span>{timecode(i*6)}</span><strong>{ch.title}</strong><span aria-hidden="true">↗</span></button>)}</div></div>}
 </div>;
}
