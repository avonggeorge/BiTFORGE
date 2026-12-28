"use client";
import {useEffect,useRef,useState} from "react";
import {arcPoint,direction,focus,origin,projection,type Region,type Vector} from "./presence";

type LandPoint={v:Vector;highlight:boolean};
const start=direction(origin.lat,origin.lon);
const tau=Math.PI*2;
const grid:Vector[][]=[];
for(let lat=-60;lat<=60;lat+=30)grid.push(Array.from({length:121},(_,i)=>direction(lat,-180+i*3)));
for(let lon=-180;lon<180;lon+=30)grid.push(Array.from({length:61},(_,i)=>direction(-90+i*3,lon)));
const stars=Array.from({length:125},(_,i)=>({x:((i*137.507764)%100)/100,y:((i*71.173)%100)/100,r:i%11===0?1.4:.65,a:.2+(i%7)*.07}));

export default function PresenceGlobe({region,paused}:{region:Region;paused:boolean}){
 const ref=useRef<HTMLCanvasElement>(null);
 const current=useRef({region,paused});current.current={region,paused};
 const [ready,setReady]=useState(false);
 useEffect(()=>{
  const canvas=ref.current;if(!canvas)return;
  const ctx=canvas.getContext("2d");if(!ctx)return;
  let alive=true,visible=true,frame=0,last=0,elapsed=0,width=0,height=0,dpr=1;
  let points:LandPoint[]=[];let loaded=false;
  let camera=focus(current.current.region);
  const motion=window.matchMedia("(prefers-reduced-motion: reduce)");
  let previousRegion:Region|undefined,route:Vector[]=[];let dirty=true,wasStill=false;
  const resize=()=>{dirty=true;const rect=canvas.getBoundingClientRect();width=rect.width;height=rect.height;dpr=Math.min(window.devicePixelRatio||1,1.6);canvas.width=Math.max(1,Math.round(width*dpr));canvas.height=Math.max(1,Math.round(height*dpr));};
  const observer=new ResizeObserver(resize);observer.observe(canvas);resize();
  const visibility=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;});visibility.observe(canvas);
  const image=new Image();
  image.onload=()=>{
   if(!alive)return;
   try{
    const surface=document.createElement("canvas");surface.width=720;surface.height=360;
    const c=surface.getContext("2d",{willReadFrequently:true});if(!c)return;
    c.drawImage(image,0,0,720,360);const {data}=c.getImageData(0,0,720,360);
    for(let lat=-87.5;lat<=87.5;lat+=1.6){
     const count=Math.max(6,Math.round(225*Math.cos(lat*Math.PI/180)));
     for(let i=0;i<count;i++){
      const lon=-180+(i+.5)*360/count;
      const x=Math.min(719,Math.floor((lon+180)*2)),y=Math.min(359,Math.floor((90-lat)*2)),k=(y*720+x)*4;
      if(data[k]>110)points.push({v:direction(lat,lon),highlight:data[k+1]>100});
     }
    }
    loaded=true;
   }catch{/* Keep static fallback if image data cannot be read. */}
  };
  image.src="/models/ecosystem/earth-mask.png";
  function draw(now:number){
   if(!alive)return;frame=requestAnimationFrame(draw);
   if(!visible||document.hidden||!loaded||!width||!height){last=now;return;}
   if(now-last<32)return;
   const dt=Math.min(80,now-last);last=now;
   const {region:r,paused:p}=current.current;const still=p||motion.matches;
   if(still&&wasStill&&!dirty&&previousRegion===r)return;
   dirty=false;wasStill=still;
   if(!still)elapsed+=dt/1000;
   if(previousRegion!==r){previousRegion=r;route=r.id==="africa"?[]:Array.from({length:81},(_,i)=>arcPoint(start,direction(r.lat,r.lon),i/80));}
   const aim=focus(r),diff=Math.atan2(Math.sin(aim.lon-camera.lon),Math.cos(aim.lon-camera.lon));
   const a=still?1:1-Math.exp(-dt/230);
   camera={lon:camera.lon+diff*a,lat:camera.lat+(aim.lat-camera.lat)*a};
   const g=ctx!;g.setTransform(dpr,0,0,dpr,0,0);g.clearRect(0,0,width,height);
   const cx=width*.5,cy=height*.49,R=Math.min(width,height)*.365;
   const project=(v:Vector)=>projection(v,camera.lon,camera.lat);
   const screen=(v:Vector,scale=1):[number,number]=>[cx+v[0]*R*scale,cy-v[1]*R*scale];
   const glow=g.createRadialGradient(cx,cy,R*.59,cx,cy,R*1.4);glow.addColorStop(0,"#11274700");glow.addColorStop(.53,"#204b775c");glow.addColorStop(1,"#0a152500");g.fillStyle=glow;g.fillRect(0,0,width,height);
   for(const s of stars){g.globalAlpha=s.a;g.fillStyle="#a7d9ff";g.beginPath();g.arc(s.x*width,s.y*height,s.r,0,tau);g.fill();}g.globalAlpha=1;
   g.strokeStyle="#547c9a48";g.lineWidth=1;g.beginPath();g.ellipse(cx,cy,R*1.32,R*.53,-.42,0,tau);g.stroke();
   g.beginPath();g.arc(cx,cy,R*1.12,-.2,Math.PI*1.63);g.stroke();
   for(let i=0;i<72;i++){const t=i*tau/72;g.beginPath();g.moveTo(cx+Math.cos(t)*R*1.12,cy+Math.sin(t)*R*1.12);g.lineTo(cx+Math.cos(t)*R*(i%6===0?1.155:1.135),cy+Math.sin(t)*R*(i%6===0?1.155:1.135));g.stroke();}
   const ocean=g.createRadialGradient(cx-R*.3,cy-R*.3,R*.05,cx,cy,R);ocean.addColorStop(0,"#173c58");ocean.addColorStop(.75,"#0b2439");ocean.addColorStop(1,"#091a31");g.fillStyle=ocean;g.shadowColor="#53caff88";g.shadowBlur=18;g.beginPath();g.arc(cx,cy,R,0,tau);g.fill();g.shadowBlur=0;g.strokeStyle="#6bdcff9e";g.stroke();
   function line(vectors:Vector[],color:string,raised=false){g.beginPath();let pen=false;vectors.forEach((v,i)=>{const q=project(v);const scale=raised?1+.20*Math.sin(Math.PI*i/(vectors.length-1)):1;if(q[2]<0){pen=false;return;}const [x,y]=screen(q,scale);if(pen)g.lineTo(x,y);else g.moveTo(x,y);pen=true;});g.strokeStyle=color;g.stroke();}
   g.lineWidth=.65;for(const l of grid)line(l,"#4c9fc229");
   for(const point of points){const q=project(point.v);if(q[2]<.015)continue;const [x,y]=screen(q);const s=Math.max(.9,R*.0095)*(.55+.45*q[2]);g.globalAlpha=.2+.72*q[2];g.fillStyle=point.highlight?"#f7d88d":"#6bd9d2";g.fillRect(x-s/2,y-s/2,s,s);}
   g.globalAlpha=1;
   if(route.length){g.lineWidth=1.7;g.shadowBlur=9;g.shadowColor=r.color;line(route,r.color,true);g.shadowBlur=0;
    const t=still?.55:(elapsed*.28)%1,q=project(arcPoint(start,direction(r.lat,r.lon),t));if(q[2]>0){const [x,y]=screen(q,1+.2*Math.sin(Math.PI*t));g.fillStyle="#f5ffff";g.shadowColor=r.color;g.shadowBlur=12;g.beginPath();g.arc(x,y,3,0,tau);g.fill();g.shadowBlur=0;}
   }
   function marker(v:Vector,color:string,label:string){const q=project(v);if(q[2]<.08)return;const [x,y]=screen(q);g.strokeStyle=color;g.fillStyle=color;g.lineWidth=1.35;g.shadowColor=color;g.shadowBlur=10;g.beginPath();g.arc(x,y,4,0,tau);g.fill();g.shadowBlur=0;g.globalAlpha=.55;g.beginPath();g.arc(x,y,9+(still?0:2*Math.sin(elapsed*2)),0,tau);g.stroke();g.globalAlpha=1;
    g.font="600 "+Math.max(11,Math.min(15,width*.022))+"px system-ui";const tw=g.measureText(label).width;const lx=Math.min(width-tw-12,Math.max(8,x+12)),ly=Math.max(20,y-16);g.fillStyle="#081525e8";g.fillRect(lx-5,ly-14,tw+10,21);g.fillStyle="#f1f7ff";g.fillText(label,lx,ly);}
   marker(start,"#ffe0a0","Abuja");
   if(r.id!=="africa")marker(direction(r.lat,r.lon),r.color,r.city.split(",")[0]);
   if(!canvas!.dataset.ready){canvas!.dataset.ready="true";setReady(true);}
  }
  frame=requestAnimationFrame(draw);
  return()=>{alive=false;cancelAnimationFrame(frame);observer.disconnect();visibility.disconnect();image.onload=null;};
 },[]);
 return <div className="presence-visual" data-enhanced={ready}><img className="presence-fallback" src="/models/ecosystem/earth-static.png" alt="" aria-hidden="true"/><canvas aria-hidden="true" ref={ref}/></div>;
}
