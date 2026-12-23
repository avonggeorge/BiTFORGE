"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

// Waypoints are in source pixels. The overlay shares the illustration's 3:2 frame.
const circuits = [
  [[90,426],[145,447],[145,482],[258,552],[298,552],[350,581],[383,581]],
  [[146,699],[236,699],[300,665],[300,644],[344,619],[378,619]],
  [[180,821],[234,821],[288,789],[288,772],[365,729]],
  [[1441,593],[1408,593],[1370,615],[1256,615],[1168,665],[1120,665]],
  [[1366,839],[1266,780],[1266,758],[1212,729],[1212,697],[1140,656]],
  [[1309,314],[1237,352],[1237,421],[1145,478],[1145,496],[1120,513]],
];
const fibres = [
  [[543,487],[577,523],[598,555],[624,602],[650,639],[689,684],[735,722],[786,754],[866,790],[992,835],[1130,870],[1330,920],[1536,954]],
  [[689,473],[740,532],[765,579],[789,609],[833,654],[874,690],[920,717],[1005,752],[1105,779],[1230,801],[1370,819],[1536,827]],
  [[552,647],[604,706],[650,752],[705,784],[782,823],[887,856],[995,884],[1172,916],[1360,944],[1536,961]],
];

const codeTraces = [
  [[769,340],[797,372],[854,381],[910,438],[969,448]],
  [[777,388],[845,398],[897,455],[951,464]],
  [[312,633],[312,660],[347,700],[390,708],[451,777]],
  [[553,469],[475,515],[387,564],[386,601],[459,646],[522,690]],
  [[747,492],[815,540],[895,598],[891,646],[810,687],[717,730]],
  [[727,898],[816,882],[915,845],[1050,846],[1134,831]],
];

type ArtProps = {network:boolean; software?:never} | {software:true; network?:never};

export default function SignalArt({network,software}:ArtProps){
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(()=>{
    const canvas=ref.current;
    const ctx=canvas?.getContext("2d");
    if(!canvas || !ctx) return;
    const motion=matchMedia("(prefers-reduced-motion: reduce)");
    const traces=software?codeTraces:network?fibres:circuits;
    let frame:number|null=null;
    let start:number|undefined;
    let last=-Infinity;
    let pointer:number[]|null=null;

    function paint(time:number){
      frame=null;
      if(!canvas || !ctx) return;
      // A frame timestamp can precede performance.now() at the triggering event.
      // Use the first frame as the origin on every replay.
      start ??= time;
      const age=Math.max(0,time-start);
      if(age>4600 || motion.matches){
        ctx.clearRect(0,0,1536,1024);
        return;
      }
      frame=requestAnimationFrame(paint);
      if(time-last<32) return;
      last=time;
      ctx.clearRect(0,0,1536,1024);
      ctx.globalAlpha=Math.min(1,age/320,(4600-age)/600);
      ctx.globalCompositeOperation="lighter";
      traces.forEach((line,i)=>{
        const t=((age/2300+i*.31)%1)*(line.length-1);
        const segment=Math.floor(t);
        const [x,y]=line[segment];
        const [u,v]=line[segment+1];
        const px=x+(u-x)*(t-segment), py=y+(v-y)*(t-segment);
        const light=ctx.createRadialGradient(px,py,0,px,py,network?21:14);
        light.addColorStop(0,"#eeffff");
        light.addColorStop(.2,network?"#56faff":software?"#ca96ff":"#78afff");
        light.addColorStop(1,"#125eff00");
        ctx.fillStyle=light;
        ctx.fillRect(px-22,py-22,44,44);
      });
      if(pointer){
        const [x,y]=pointer;
        const halo=ctx.createRadialGradient(x,y,0,x,y,194);
        halo.addColorStop(0,software?"#b68aff38":"#4bdfff26");
        halo.addColorStop(1,"#386eff00");
        ctx.fillStyle=halo;
        ctx.fillRect(x-194,y-194,388,388);
      }
    }
    function stop(){
      if(frame!==null) cancelAnimationFrame(frame);
      frame=null;
    }
    function play(){
      stop();
      if(motion.matches){ctx?.clearRect(0,0,1536,1024);return;}
      start=undefined;
      last=-Infinity;
      frame=requestAnimationFrame(paint);
    }
    function move(e:PointerEvent){
      if(!canvas || motion.matches) return;
      pointer=[1536*e.offsetX/canvas.clientWidth,1024*e.offsetY/canvas.clientHeight];
      if(frame===null) play();
    }
    function leave(){pointer=null;}
    const observer=new IntersectionObserver(([entry])=>{
      if(entry.isIntersecting) play();
      else stop();
    });
    observer.observe(canvas);
    canvas.addEventListener("pointermove",move);
    canvas.addEventListener("pointerdown",play);
    canvas.addEventListener("pointerleave",leave);
    motion.addEventListener("change",play);
    return ()=>{
      observer.disconnect();
      stop();
      canvas.removeEventListener("pointermove",move);
      canvas.removeEventListener("pointerdown",play);
      canvas.removeEventListener("pointerleave",leave);
      motion.removeEventListener("change",play);
    };
  },[network,software]);

  return <div className="bf-s-art" aria-hidden="true">
    <Image priority unoptimized width={1536} height={1024} alt=""
      src={software?"/services/software.webp":network?"/services/network.webp":"/services/core.webp"}/>
    <canvas ref={ref} width={1536} height={1024}/>
  </div>;
}
