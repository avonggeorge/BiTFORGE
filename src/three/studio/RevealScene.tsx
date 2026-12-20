'use client';

import { useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef, type MutableRefObject } from 'react';
import * as T from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import type { Progress } from '@/experiences/home/HomeCanvas';
import {
  REVEAL_START, REVEAL_END, revealCapabilities, revealDeck, revealCore,
  revealModule, revealConnections, revealEnergize,
} from './revealChoreography';

export type RevealFocus = MutableRefObject<number | null>;
type Props = {progress: Progress; mobile: boolean; focus: RevealFocus};
type Vec3 = [number,number,number];
type Part = {position:Vec3;size:Vec3;angle?:number};
type Palette = {metal:T.MeshStandardMaterial;dark:T.MeshStandardMaterial;accent:T.MeshStandardMaterial;light:T.MeshBasicMaterial;trace:T.MeshBasicMaterial;glass:T.MeshPhysicalMaterial};
type NodePose = {position:T.Vector3; highlight:number};
const TAU=Math.PI*2;
const clamp=T.MathUtils.clamp;
const active=(p:number)=>p>=REVEAL_START&&p<=REVEAL_END;
// A distinct depth for every satellite; the centre stays unobstructed.
const layout: {position:Vec3;rotation:Vec3;scale:number}[]=[
  {position:[-1.95,1.72,.12],rotation:[.15,-.30,-.13],scale:1.02},
  {position:[-2.65,.02,.05],rotation:[.11,.35,.08],scale:1.00},
  {position:[-1.87,-1.69,.10],rotation:[.08,-.16,-.18],scale:1.06},
  {position:[1.92,1.72,-.04],rotation:[.15,-.32,.12],scale:1.03},
  {position:[2.63,.02,.25],rotation:[.03,-.20,-.08],scale:1.02},
  {position:[1.94,-1.72,.06],rotation:[.12,.18,.05],scale:1.05},
];

function makePalette(hex:string):Palette{
  const c=new T.Color(hex);
  return {
    metal:new T.MeshStandardMaterial({color:'#8195b0',metalness:.72,roughness:.31,envMapIntensity:.7}),
    dark:new T.MeshStandardMaterial({color:'#102135',metalness:.65,roughness:.43}),
    accent:new T.MeshStandardMaterial({color:c.clone().multiplyScalar(.52),metalness:.52,roughness:.29,emissive:c,emissiveIntensity:.13}),
    light:new T.MeshBasicMaterial({color:c.clone().multiplyScalar(2.05),toneMapped:false}),
    trace:new T.MeshBasicMaterial({color:c.clone().multiplyScalar(.70),toneMapped:false}),
    glass:new T.MeshPhysicalMaterial({color:c.clone().multiplyScalar(.22),emissive:c,emissiveIntensity:.07,metalness:.18,roughness:.17,clearcoat:1,transparent:true,opacity:.30,depthWrite:false,side:T.DoubleSide}),
  };
}

function Block({size,position=[0,0,0],radius=.035,material,rotation}:{size:Vec3;position?:Vec3;radius?:number;material:T.Material;rotation?:Vec3}){
  const [x,y,z]=size;
  const geometry=useMemo(()=>new RoundedBoxGeometry(x,y,z,2,Math.min(radius,x/2,y/2,z/2)),[x,y,z,radius]);
  useEffect(()=>()=>geometry.dispose(),[geometry]);
  return <mesh geometry={geometry} material={material} position={position} rotation={rotation}/>;
}
function Batch({items,material}:{items:Part[];material:T.Material}){
  const mesh=useRef<T.InstancedMesh>(null);
  const dummy=useMemo(()=>new T.Object3D(),[]);
  useEffect(()=>{
    if(!mesh.current)return;
    for(let i=0;i<items.length;i++){
      const a=items[i];dummy.position.set(...a.position);dummy.scale.set(...a.size);dummy.rotation.set(0,0,a.angle??0);
      dummy.updateMatrix();mesh.current.setMatrixAt(i,dummy.matrix);
    }
    mesh.current.instanceMatrix.needsUpdate=true;
  },[dummy,items]);
  return <instancedMesh ref={mesh} args={[undefined,material,items.length]} frustumCulled={false}><boxGeometry/></instancedMesh>;
}
function Wire({points,material,radius=.010}:{points:Vec3[];material:T.Material;radius?:number}){
  const geometry=useMemo(()=>{
    const path=new T.CurvePath<T.Vector3>();
    for(let i=1;i<points.length;i++)path.add(new T.LineCurve3(new T.Vector3(...points[i-1]),new T.Vector3(...points[i])));
    return new T.TubeGeometry(path,Math.max(8,(points.length-1)*5),radius,5,false);
  },[points,radius]);
  useEffect(()=>()=>geometry.dispose(),[geometry]);
  return <mesh geometry={geometry} material={material}/>;
}
function Frame({w,h,z,material,bevel=.07}:{w:number;h:number;z:number;material:T.Material;bevel?:number}){
  const p=useMemo<Vec3[]>(()=>{const x=w/2,y=h/2,b=bevel;return [[-x+b,-y,z],[x-b,-y,z],[x,-y+b,z],[x,y-b,z],[x-b,y,z],[-x+b,y,z],[-x,y-b,z],[-x,-y+b,z],[-x+b,-y,z]]},[w,h,z,bevel]);
  return <Wire points={p} material={material} radius={.011}/>;
}

/** Screen-aligned soft light, not an opaque backing plate. */
function Halo({color,size=2,strength=.25,position=[0,0,-.2]}:{color:string;size?:number;strength?:number;position?:Vec3}){
  const uniforms=useMemo(()=>({tint:{value:new T.Color(color)},strength:{value:strength}}),[color,strength]);
  return <mesh position={position} renderOrder={-2}>
    <planeGeometry args={[size,size]}/>
    <shaderMaterial uniforms={uniforms} vertexShader={`varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`} fragmentShader={`varying vec2 vUv;uniform vec3 tint;uniform float strength;void main(){float r=length(vUv-.5)*2.;float a=exp(-r*r*5.)*(1.-smoothstep(.72,1.,r));gl_FragColor=vec4(tint*1.3,a*strength);}`} transparent depthWrite={false} blending={T.AdditiveBlending} toneMapped={false}/>
  </mesh>;
}

function Network({m}:{m:Palette}){
  const data=useMemo(()=>{
    const ports:Part[]=[],pins:Part[]=[],leds:Part[]=[],vents:Part[]=[];
    for(let row=0;row<2;row++){
      const y=.14-row*.34,z=.19+row*.08;
      for(let i=0;i<6;i++){
        const x=(i-2.5)*.154;
        ports.push({position:[x,y,z+.14],size:[.125,.117,.024]});
        leds.push({position:[x,y+.089,z+.16],size:[.057,.012,.009]});
        for(let j=0;j<4;j++)pins.push({position:[x+(j-1.5)*.019,y+.027,z+.159],size:[.010,.032,.009]});
      }
      for(let i=0;i<5;i++)vents.push({position:[.53,y+(i-2)*.03,z+.146],size:[.075,.011,.01]});
    }
    return {ports,pins,leds,vents};
  },[]);
  const gold=useMemo(()=>new T.MeshStandardMaterial({color:'#d6b678',metalness:.75,roughness:.29}),[]);
  useEffect(()=>()=>gold.dispose(),[gold]);
  return <group>
    {[0,1].map(i=><group key={i} position={[0,.14-i*.34,.19+i*.08]}>
      <Block size={[1.38,.28,.54]} radius={.039} material={m.dark} position={[0,0,-.12]}/>
      <Block size={[1.35,.043,.54]} radius={.013} material={m.metal} position={[0,.126,-.12]}/>
      <Block size={[1.32,.22,.044]} radius={.018} material={m.accent} position={[0,0,.14]}/>
      <Block size={[1.25,.18,.035]} radius={.012} material={m.dark} position={[0,0,.162]}/>
      <Block size={[1.31,.016,.025]} radius={.006} material={m.light} position={[0,-.125,.156]}/>
      {[-.63,.63].map(x=><Block key={x} size={[.045,.20,.45]} position={[x,0,-.09]} material={m.metal} radius={.012}/>)}
    </group>)}
    <Batch items={data.ports.map(p=>({...p,position:[p.position[0],p.position[1],p.position[2]+.05]}))} material={m.accent}/>
    <Batch items={data.ports.map(p=>({...p,position:[p.position[0],p.position[1],p.position[2]+.065],size:[.103,.096,.012]}))} material={m.dark}/>
    <Batch items={data.pins.map(p=>({...p,position:[p.position[0],p.position[1],p.position[2]+.07]}))} material={gold}/>
    <Batch items={data.leds.map(p=>({...p,position:[p.position[0],p.position[1],p.position[2]+.07]}))} material={m.light}/>
    <Batch items={data.vents.map(p=>({...p,position:[p.position[0],p.position[1],p.position[2]+.07]}))} material={m.trace}/>
    <Wire points={[[.59,.37,-.08],[.83,.50,-.13],[.83,.67,-.20]]} radius={.014} material={m.trace}/>
    <mesh position={[.83,.67,-.20]} material={m.light}><sphereGeometry args={[.05,10,8]}/></mesh>
    <Wire points={[[.31,.37,-.16],[.40,.61,-.26],[.64,.70,-.30]]} material={m.trace}/>
    <mesh position={[.64,.70,-.30]} material={m.light}><sphereGeometry args={[.03,10,8]}/></mesh>
  </group>;
}

function Software({m,progress}:{m:Palette;progress:Progress}){
  const slabs=useRef<T.Group>(null);
  const lines=useMemo<Part[]>(()=>Array.from({length:15},(_,i)=>{
    const row=Math.floor(i/3),col=i%3,w=[.15,.23,.12,.19,.27][(i+row)%5];
    return {position:[-.29+col*.20+Math.sin(row*1.5)*.055,.21-row*.106,.298],size:[w,.024,.011]};
  }),[]);
  useFrame(({clock})=>{if(slabs.current&&active(progress.current*5)){slabs.current.rotation.y=.16+Math.sin(clock.elapsedTime*.40)*.09;slabs.current.position.z=.06*Math.sin(clock.elapsedTime*.7);}});
  return <group ref={slabs}>
    <group position={[-.17,.14,-.31]} rotation={[0,.13,.07]}>
      <Block size={[1.00,.73,.055]} material={m.glass} radius={.04}/>
      <Frame w={1.0} h={.73} z={.032} material={m.trace}/>
    </group>
    <group position={[.17,-.10,-.13]} rotation={[0,-.18,-.09]}>
      <Block size={[1.18,.75,.055]} material={m.glass}/>
      <Frame w={1.18} h={.75} z={.035} material={m.trace}/>
      <Block size={[.67,.027,.01]} position={[.02,-.265,.055]} material={m.trace}/>
    </group>
    <Block size={[1.22,.90,.12]} position={[0,0,.16]} radius={.06} material={m.dark}/>
    <Block size={[1.16,.83,.049]} position={[0,0,.235]} radius={.04} material={m.glass}/>
    <Frame w={1.15} h={.83} z={.29} material={m.light}/>
    <Block size={[1.02,.035,.013]} position={[0,.31,.297]} material={m.trace}/>
    <Batch items={lines.filter((_,i)=>i%3!==2)} material={m.light}/>
    <Batch items={lines.filter((_,i)=>i%3===2)} material={m.trace}/>
    {[-.46,-.40,-.34].map(x=><mesh key={x} position={[x,.354,.305]} material={m.light}><sphereGeometry args={[.015,8,6]}/></mesh>)}
    <Wire points={[[.38,-.28,.311],[.46,-.19,.311],[.38,-.10,.311]]} radius={.016} material={m.light}/>
    <Wire points={[[-.39,-.28,.311],[-.47,-.19,.311],[-.39,-.10,.311]]} radius={.016} material={m.light}/>
  </group>;
}
function Cloud({m}:{m:Palette}){
  const vents=useMemo<Part[]>(()=>Array.from({length:24},(_,i)=>({position:[-.30+(i%8)*.056,(Math.floor(i/8)-1)*.29,.364+Math.floor(i/8)*.05],size:[.032,.077,.012]})),[]);
  const status=useMemo<Part[]>(()=>Array.from({length:9},(_,i)=>({position:[.30+(i%3)*.071,(Math.floor(i/3)-1)*.29,.38+Math.floor(i/3)*.05],size:[.027,.033,.014]})),[]);
  return <group>
    {[-.29,0,.29].map((y,i)=><group key={i} position={[0,y,.05+i*.05]}>
      <Block size={[1.22,.24,.75]} radius={.045} material={m.metal}/>
      <Block size={[1.15,.19,.084]} position={[0,0,.38]} material={m.dark} radius={.027}/>
      <Block size={[.99,.151,.022]} position={[0,0,.431]} material={m.accent} radius={.020}/>
      <Block size={[.85,.019,.014]} position={[0,-.079,.445]} material={m.light} radius={.006}/>
      {[-.56,.56].map(x=><Block key={x} size={[.053,.21,.09]} position={[x,0,.41]} material={m.metal}/>)}
      {[-.45,.45].map(x=><mesh key={x} position={[x,.081,.452]} material={m.metal}><cylinderGeometry args={[.022,.022,.013,8]}/></mesh>)}
    </group>)}
    <Batch items={vents.map(p=>({...p,position:[p.position[0],p.position[1],p.position[2]+.16]}))} material={m.dark}/>
    <Batch items={status.map(p=>({...p,position:[p.position[0],p.position[1],p.position[2]+.16]}))} material={m.light}/>
    <Block size={[1.11,.035,.66]} position={[0,.45,.16]} material={m.accent}/>
    <Block size={[1.11,.035,.66]} position={[0,-.45,.08]} material={m.accent}/>
  </group>;
}

function gearGeometry(teeth:number,r:number,depth:number){
  const outline=new T.Shape();
  for(let i=0;i<teeth*4;i++){
    const a=i*TAU/(teeth*4),rr=i%4===0||i%4===3?r*.82:r;
    const x=Math.cos(a)*rr,y=Math.sin(a)*rr;
    if(i===0)outline.moveTo(x,y);else outline.lineTo(x,y);
  }
  outline.closePath();
  const hole=new T.Path();hole.absarc(0,0,r*.36,0,TAU,true);outline.holes.push(hole);
  return new T.ExtrudeGeometry(outline,{depth,bevelEnabled:true,bevelThickness:.014,bevelSize:.012,bevelSegments:2,steps:1,curveSegments:18});
}
function Gear({m,r,teeth,position,progress,rate}:{m:Palette;r:number;teeth:number;position:Vec3;progress:Progress;rate:number}){
  const ref=useRef<T.Group>(null);
  const geo=useMemo(()=>gearGeometry(teeth,r,.105),[teeth,r]);
  const spokes=useMemo<Part[]>(()=>Array.from({length:5},(_,i)=>({position:[Math.cos(i*TAU/5)*r*.54,Math.sin(i*TAU/5)*r*.54,.12],size:[r*.30,.034,.024],angle:i*TAU/5})),[r]);
  useEffect(()=>()=>geo.dispose(),[geo]);
  useFrame(({clock})=>{if(ref.current&&active(progress.current*5))ref.current.rotation.z=clock.elapsedTime*rate+.11;});
  return <group position={position}>
    <mesh position={[0,0,-.04]} rotation={[Math.PI/2,0,0]} material={m.dark}><cylinderGeometry args={[r*.74,r*.74,.19,24]}/></mesh>
    <group ref={ref}>
      <mesh geometry={geo} material={m.accent}/>
      <mesh position={[0,0,.131]} material={m.light}><torusGeometry args={[r*.69,.013,7,40]}/></mesh>
      <mesh position={[0,0,.135]} material={m.metal}><torusGeometry args={[r*.38,.035,8,32]}/></mesh>
      <Batch items={spokes} material={m.metal}/>
    </group>
    <mesh position={[0,0,.15]} rotation={[Math.PI/2,0,0]} material={m.metal}><cylinderGeometry args={[r*.23,r*.23,.11,12]}/></mesh>
    <mesh position={[0,0,.215]} material={m.light}><torusGeometry args={[r*.21,.011,7,24]}/></mesh>
  </group>;
}
function Automation({m,progress}:{m:Palette;progress:Progress}){
  return <group rotation={[.06,-.10,0]}>
    <Wire points={[[-.36,.14,-.12],[-.26,.14,-.26],[.29,-.25,-.21],[.29,-.25,.02]]} radius={.076} material={m.dark}/>
    <Gear m={m} r={.41} teeth={14} position={[-.30,.13,.10]} progress={progress} rate={.36}/>
    <Gear m={m} r={.285} teeth={10} position={[.36,-.10,.17]} progress={progress} rate={-.504}/>
    <Gear m={m} r={.21} teeth={8} position={[.22,.42,-.05]} progress={progress} rate={-.63}/>
    <mesh material={m.trace} position={[-.30,.13,-.08]}><torusGeometry args={[.54,.009,5,64,Math.PI*1.55]}/></mesh>
  </group>;
}
function shieldGeometry(scale:number,depth:number){
  const s=new T.Shape();
  s.moveTo(0,.61*scale);s.lineTo(.49*scale,.37*scale);s.lineTo(.43*scale,-.15*scale);
  s.quadraticCurveTo(.30*scale,-.47*scale,0,-.65*scale);s.quadraticCurveTo(-.30*scale,-.47*scale,-.43*scale,-.15*scale);
  s.lineTo(-.49*scale,.37*scale);s.closePath();
  return new T.ExtrudeGeometry(s,{depth,bevelEnabled:true,bevelThickness:.023,bevelSize:.020,bevelSegments:2,curveSegments:10,steps:1});
}
function Security({m,progress}:{m:Palette;progress:Progress}){
  const shapes=useMemo(()=>[shieldGeometry(1,.10),shieldGeometry(.87,.07),shieldGeometry(.72,.055)],[]);
  const field=useRef<T.Group>(null);
  useEffect(()=>()=>shapes.forEach(g=>g.dispose()),[shapes]);
  useFrame(({clock})=>{if(field.current&&active(progress.current*5))field.current.rotation.z=clock.elapsedTime*.14;});
  return <group>
    <group ref={field} position={[0,0,-.19]}>
      {[.70,.83].map((r,i)=><mesh key={r} material={m.trace} rotation={[0,0,i*1.8]}><torusGeometry args={[r,.011,5,6,Math.PI*1.65]}/></mesh>)}
      <mesh material={m.trace} rotation={[.15,.1,0]}><torusGeometry args={[.86,.009,6,72,Math.PI*.8]}/></mesh>
    </group>
    <mesh geometry={shapes[0]} material={m.metal} position={[0,0,-.04]}/>
    <mesh geometry={shapes[0]} material={m.light} position={[0,0,.05]} scale={[.97,.97,.22]}/>
    <mesh geometry={shapes[1]} material={m.dark} position={[0,0,.12]}/>
    <mesh geometry={shapes[2]} material={m.accent} position={[0,0,.207]}/>
    <mesh geometry={shapes[2]} material={m.dark} position={[0,0,.25]} scale={[.89,.89,.5]}/>
    <mesh position={[0,.15,.32]} material={m.light}><torusGeometry args={[.165,.039,8,36,Math.PI]}/></mesh>
    <Block size={[.36,.28,.12]} position={[0,-.067,.34]} material={m.metal} radius={.06}/>
    <Block size={[.31,.23,.025]} position={[0,-.067,.414]} material={m.accent} radius={.036}/>
    <mesh position={[0,-.04,.433]} material={m.dark}><sphereGeometry args={[.047,12,8]}/></mesh>
    <Block size={[.036,.095,.015]} position={[0,-.087,.445]} material={m.dark} radius={.007}/>
  </group>;
}

function AI({m,progress,mobile}:{m:Palette;progress:Progress;mobile:boolean}){
  const root=useRef<T.Group>(null);
  const nodes=useRef<T.InstancedMesh>(null);
  const data=useMemo(()=>{
    const count=mobile?17:25, points:T.Vector3[]=[];
    for(let i=0;i<count;i++){
      const y=1-2*(i+.5)/count,k=Math.sqrt(1-y*y),a=i*2.399963;
      points.push(new T.Vector3(Math.cos(a)*k*.57,y*.61,Math.sin(a)*k*.53));
    }
    const coords:number[]=[];
    for(let i=0;i<count;i++){
      const sorted=points.map((p,j)=>({j,dist:p.distanceToSquared(points[i])})).filter(a=>a.j!==i).sort((a,b)=>a.dist-b.dist);
      sorted.slice(0,4).forEach(({j})=>{if(i<j)coords.push(...points[i].toArray(),...points[j].toArray());});
      if(i%4===0)coords.push(0,0,0,...points[i].toArray());
    }
    const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(coords,3));return {points,geo};
  },[mobile]);
  useEffect(()=>{
    const dummy=new T.Object3D();
    data.points.forEach((p,i)=>{dummy.position.copy(p);dummy.scale.setScalar(i%5===0?.092:.052);dummy.updateMatrix();nodes.current?.setMatrixAt(i,dummy.matrix);});
    if(nodes.current)nodes.current.instanceMatrix.needsUpdate=true;
  },[data]);
  useEffect(()=>()=>data.geo.dispose(),[data]);
  useFrame(({clock})=>{if(root.current&&active(progress.current*5)){root.current.rotation.y=clock.elapsedTime*.36;root.current.rotation.x=.26+Math.sin(clock.elapsedTime*.43)*.12;}});
  return <group ref={root}>
    <mesh material={m.glass}><icosahedronGeometry args={[.62,1]}/></mesh>
    <lineSegments geometry={data.geo}><lineBasicMaterial color="#e9a4ff" transparent opacity={.74} blending={T.AdditiveBlending} depthWrite={false} toneMapped={false}/></lineSegments>
    <instancedMesh ref={nodes} args={[undefined,m.light,data.points.length]} frustumCulled={false}><icosahedronGeometry args={[1,1]}/></instancedMesh>
    <mesh material={m.accent}><icosahedronGeometry args={[.21,1]}/></mesh>
    <mesh material={m.light}><octahedronGeometry args={[.13]}/></mesh>
    <mesh rotation={[.4,.3,0]} material={m.trace}><torusGeometry args={[.72,.011,5,64,Math.PI*1.5]}/></mesh>
  </group>;
}

function Satellite({index,m,progress,focus,poses,mobile}:{index:number;m:Palette;progress:Progress;focus:RevealFocus;poses:NodePose[];mobile:boolean}){
  const group=useRef<T.Group>(null);
  const cfg=layout[index],cap=revealCapabilities[index];
  const color=useMemo(()=>new T.Color(cap.color),[cap.color]);
  const target=useMemo(()=>new T.Vector3(...cfg.position),[cfg]);
  useFrame(({clock},dt)=>{
    const p=progress.current*5;if(!group.current||!active(p))return;
    const a=revealModule(p,index),e=revealEnergize(p),t=clock.elapsedTime;
    const pose=poses[index];
    pose.highlight=T.MathUtils.damp(pose.highlight,focus.current===index?1:0,8,dt);
    const h=pose.highlight,spread=1+(1-a)*.33;
    group.current.visible=a>.005;
    pose.position.copy(target).multiplyScalar(spread);
    pose.position.y+=Math.sin(t*.85+index*1.7)*.071*a;
    pose.position.z+=.62*(1-a)+.39*h+.06*Math.cos(t*.64+index);
    group.current.position.copy(pose.position);
    group.current.rotation.set(cfg.rotation[0]+(1-a)*.44+Math.sin(t*.51+index)*.055,cfg.rotation[1]+(1-a)*Math.sign(cfg.position[0])*.48+Math.sin(t*.42+index)*.08,cfg.rotation[2]+(1-a)*.4);
    group.current.scale.setScalar(Math.max(.015,a)*cfg.scale*(1+h*.085));
    m.light.color.copy(color).multiplyScalar(.45+e*1.35+h*1.45+.12*Math.sin(t*2.2+index));
    m.trace.color.copy(color).multiplyScalar(.48+e*.22+h*.85);
    m.accent.emissiveIntensity=.10+e*.20+h*.40;
    m.glass.opacity=.25+h*.10;
  },-2);
  return <group ref={group} visible={false}>
    <Halo color={cap.color} size={2.5} strength={.23} position={[0,0,-.53]}/>
    <mesh position={[0,0,-.46]} rotation={[.12,.20,index*.86]} material={m.trace}><torusGeometry args={[.81,.008,5,60,Math.PI*.81]}/></mesh>
    {cap.kind==='network'?<Network m={m}/>:cap.kind==='software'?<Software m={m} progress={progress}/>:cap.kind==='automation'?<Automation m={m} progress={progress}/>:cap.kind==='cloud'?<Cloud m={m}/>:cap.kind==='security'?<Security m={m} progress={progress}/>:<AI m={m} progress={progress} mobile={mobile}/>}
  </group>;
}

/** A faceted core with procedural, flowing energy veins, distinct from Genesis's plasma sphere. */
const crystalVertex=`varying vec3 p;varying vec3 n;varying vec3 v;void main(){p=position;n=normalize(normalMatrix*normal);vec4 mv=modelViewMatrix*vec4(position,1.);v=normalize(-mv.xyz);gl_Position=projectionMatrix*mv;}`;
const crystalFragment=`varying vec3 p;varying vec3 n;varying vec3 v;uniform float time;uniform float power;
float hash(vec3 x){return fract(sin(dot(x,vec3(127.1,311.7,74.7)))*43758.5453);}
float noise(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(hash(i),hash(i+vec3(1,0,0)),f.x),mix(hash(i+vec3(0,1,0)),hash(i+vec3(1,1,0)),f.x),f.y),mix(mix(hash(i+vec3(0,0,1)),hash(i+vec3(1,0,1)),f.x),mix(hash(i+vec3(0,1,1)),hash(i+vec3(1,1,1)),f.x),f.y),f.z);}
void main(){vec3 q=p*4.5+vec3(time*.09,-time*.32,time*.11);float w=noise(q);float z=noise(q*2.1+w*1.9);float vein=exp(-abs(z-.52)*27.);float band=.5+.5*sin(p.y*17.+w*5.-time*2.);float rim=pow(1.-abs(dot(normalize(n),normalize(v))),2.5);
vec3 c=mix(vec3(.012,.13,.40),vec3(.10,.83,1.55),smoothstep(.20,.80,z));c=mix(c,vec3(.40,.12,1.05),smoothstep(.6,.9,w)*.55);c+=vein*vec3(.85,1.75,2.50)+rim*vec3(.25,1.04,1.30);c+=band*band*.14;gl_FragColor=vec4(c*(.35+power*1.15),1.);}`;
function Reactor({progress,m,mobile,focus}:{progress:Progress;m:Palette;mobile:boolean;focus:RevealFocus}){
  const root=useRef<T.Group>(null),crystal=useRef<T.Group>(null),gimbal=useRef<T.Group>(null),outer=useRef<T.Group>(null);
  const energy=useMemo(()=>({time:{value:0},power:{value:0}}),[]);
  const shell=useMemo(()=>new T.MeshPhysicalMaterial({color:'#175fbb',emissive:'#1674ff',emissiveIntensity:.15,metalness:.24,roughness:.16,clearcoat:1,transparent:true,opacity:.22,depthWrite:false,side:T.DoubleSide}),[]);
  const ticks=useMemo<Part[]>(()=>Array.from({length:mobile?32:64},(_,i)=>{
    const a=i*TAU/(mobile?32:64),r=1.25;return {position:[Math.cos(a)*r,Math.sin(a)*r,-.18],size:[i%8===0?.13:.065,.021,.056],angle:a};
  }),[mobile]);
  const spokes=useMemo<Part[]>(()=>Array.from({length:8},(_,i)=>{const a=i*TAU/8,r=.99;return{position:[Math.cos(a)*r,Math.sin(a)*r,.02],size:[.19,.085,.10],angle:a};}),[]);
  useEffect(()=>()=>shell.dispose(),[shell]);
  useFrame(({clock})=>{
    const p=progress.current*5;if(!root.current||!active(p))return;
    const a=revealCore(p),e=revealEnergize(p),t=clock.elapsedTime;
    root.current.visible=a>.002;
    root.current.scale.setScalar(Math.max(.015,a));
    energy.time.value=t;energy.power.value=.54+e*.46+(focus.current!==null?.12:0);
    if(crystal.current){crystal.current.rotation.set(t*.19,t*.28,.18+t*.12);crystal.current.position.z=.10+Math.sin(t*.64)*.04;}
    if(gimbal.current)gimbal.current.rotation.set(.48+t*.13,.20+t*.095,t*.22);
    if(outer.current)outer.current.rotation.z=-t*.12;
  });
  return <group ref={root} visible={false}>
    <Halo color="#168dff" size={4.1} strength={.55} position={[0,0,-.65]}/>
    <group ref={outer}>
      <mesh material={m.dark} position={[0,0,-.24]}><torusGeometry args={[1.13,.084,10,108]}/></mesh>
      <mesh material={m.metal} position={[0,0,-.19]}><torusGeometry args={[1.18,.035,8,108]}/></mesh>
      <mesh material={m.trace} position={[0,0,-.11]}><torusGeometry args={[1.20,.011,6,108]}/></mesh>
      <Batch items={ticks} material={m.trace}/>
      <Batch items={spokes} material={m.metal}/>
      {[0,1,2,3,4,5].map(i=><group key={i} rotation={[0,0,i*TAU/6]}>
        <mesh material={m.accent} position={[0,0,-.10]}><torusGeometry args={[1.27,.042,8,25,.46]}/></mesh>
        <mesh material={m.light} position={[0,0,-.058]}><torusGeometry args={[1.27,.015,7,24,.26]}/></mesh>
      </group>)}
    </group>
    <group ref={gimbal}>
      <mesh material={m.metal}><torusGeometry args={[.90,.055,9,100]}/></mesh>
      <mesh material={m.light} rotation={[0,0,.7]}><torusGeometry args={[.93,.014,6,60,Math.PI*1.2]}/></mesh>
      <mesh material={m.trace} rotation={[Math.PI*.5,.20,0]}><torusGeometry args={[.98,.016,6,96]}/></mesh>
    </group>
    <mesh material={m.trace} rotation={[.6,.3,0]}><torusGeometry args={[1.04,.014,6,96]}/></mesh>
    <group ref={crystal}>
      <mesh><icosahedronGeometry args={[.69,0]}/><shaderMaterial vertexShader={crystalVertex} fragmentShader={crystalFragment} uniforms={energy} toneMapped={false}/></mesh>
      <mesh material={shell}><octahedronGeometry args={[.82,0]}/></mesh>
      <mesh><icosahedronGeometry args={[.696,0]}/><meshBasicMaterial color="#a8f5ff" wireframe transparent opacity={.39} toneMapped={false}/></mesh>
      <mesh rotation={[.10,.22,.5]}><octahedronGeometry args={[.838,0]}/><meshBasicMaterial color="#53b9ff" wireframe transparent opacity={.30} toneMapped={false}/></mesh>
    </group>
    <mesh material={m.light} rotation={[.18,-.07,.18]}><torusGeometry args={[.81,.009,7,72,Math.PI*.65]}/></mesh>
  </group>;
}

/** Open orbital framework, thin and deliberately incomplete; no shared motherboard. */
function OrbitFrame({progress,m,mobile}:{progress:Progress;m:Palette;mobile:boolean}){
  const group=useRef<T.Group>(null),dial=useRef<T.Group>(null);
  const marks=useMemo<Part[]>(()=>Array.from({length:mobile?30:72},(_,i)=>{
    const n=mobile?30:72,a=i*TAU/n,r=2.08;
    return{position:[Math.cos(a)*r,Math.sin(a)*r,-.62],size:[i%6===0?.075:.033,.010,.015],angle:a};
  }),[mobile]);
  useFrame(({clock})=>{if(!group.current||!active(progress.current*5))return;const a=revealDeck(progress.current*5);group.current.scale.setScalar(Math.max(.01,a));if(dial.current)dial.current.rotation.z=clock.elapsedTime*.045;});
  return <group ref={group}>
    <group ref={dial}>
      <mesh position={[0,0,-.65]} material={m.trace}><torusGeometry args={[2.04,.009,5,110,Math.PI*1.62]}/></mesh>
      <Batch items={marks} material={m.trace}/>
      <mesh material={m.metal} position={[0,0,-.66]} rotation={[0,0,2.1]}><torusGeometry args={[2.17,.025,6,96,Math.PI*.38]}/></mesh>
      <mesh material={m.trace} position={[0,0,-.60]} rotation={[0,0,-.9]}><torusGeometry args={[2.17,.014,6,96,Math.PI*.48]}/></mesh>
    </group>
    <mesh position={[0,0,-.78]} rotation={[.47,-.21,.25]} material={m.dark}><torusGeometry args={[2.74,.035,7,128,Math.PI*1.4]}/></mesh>
    <mesh position={[0,0,-.75]} rotation={[.46,-.21,.25]} material={m.trace}><torusGeometry args={[2.76,.009,6,128,Math.PI*1.4]}/></mesh>
    <mesh position={[0,0,-.82]} rotation={[-.37,.39,-.86]} material={m.trace}><torusGeometry args={[2.95,.008,5,128,Math.PI*.72]}/></mesh>
  </group>;
}

/** Three volumetric light strands per module, rebuilt in persistent buffers.
 * The current endpoint follows its satellite's live local transform.
 * No per-frame geometry, material or vector allocation.
 */
function Flow({index,progress,poses,mobile}:{index:number;progress:Progress;poses:NodePose[];mobile:boolean}){
  const cap=revealCapabilities[index],n=mobile?28:44;
  const data=useMemo(()=>{
    const positions=new Float32Array(3*(n+1)*2*3),colors=new Float32Array(positions.length),indices:number[]=[];
    for(let lane=0;lane<3;lane++)for(let j=0;j<n;j++){
      const k=(lane*(n+1)+j)*2;indices.push(k,k+1,k+2,k+1,k+3,k+2);
    }
    const geo=new T.BufferGeometry();
    geo.setAttribute('position',new T.BufferAttribute(positions,3).setUsage(T.DynamicDrawUsage));
    geo.setAttribute('color',new T.BufferAttribute(colors,3).setUsage(T.DynamicDrawUsage));geo.setIndex(indices);
    return{geo,positions,colors};
  },[n]);
  const mesh=useRef<T.Mesh>(null),packets=useRef<T.InstancedMesh>(null);
  const color=useMemo(()=>new T.Color(cap.color),[cap.color]);
  const dummy=useMemo(()=>new T.Object3D(),[]);
  const point=useMemo(()=>new T.Vector3(),[]);
  const packetCount=mobile?2:4;
  const direction=useMemo(()=>new T.Vector3(),[]);
  const start=useMemo(()=>new T.Vector3(),[]);
  const end=useMemo(()=>new T.Vector3(),[]);
  const tangent=useMemo(()=>new T.Vector3(),[]);
  const side=useMemo(()=>new T.Vector3(),[]);
  const delta=useMemo(()=>new T.Vector3(),[]);
  useEffect(()=>()=>data.geo.dispose(),[data]);
  useFrame(({clock})=>{
    const p=progress.current*5;if(!active(p))return;
    const amount=revealConnections(p,index),energy=revealEnergize(p),h=poses[index].highlight,t=clock.elapsedTime+index*.64;
    if(mesh.current)mesh.current.visible=amount>.002;
    if(packets.current)packets.current.visible=amount>.05;
    direction.copy(poses[index].position);direction.z=0;direction.normalize();
    side.set(-direction.y,direction.x,0);
    start.copy(direction).multiplyScalar(.88);start.z=.17;
    end.copy(poses[index].position).addScaledVector(direction,-.27);end.z+=.12;
    delta.subVectors(end,start);
    const sample=(u:number,lane:number,out:T.Vector3)=>{
      const arc=Math.sin(Math.PI*u),wave=.23*arc+lane*.105*arc+Math.sin(u*12-t*2.6+lane)*.04*arc;
      out.copy(start).addScaledVector(delta,u).addScaledVector(side,wave);out.z+=.12*arc+lane*.055*arc;
      return out;
    };
    for(let lane=0;lane<3;lane++){
      const l=lane-1,baseWidth=l===0?.022:.011;
      for(let j=0;j<=n;j++){
        const raw=j/n,u=Math.min(raw,amount);
        sample(u,l,point);
        const flow=Math.pow(Math.max(0,Math.cos((u-t*.35-l*.12)*TAU*3)),14);
        const head=Math.max(.20,Math.min(1,(amount-raw)*24));
        const power=(l===0?1.30:.66)*(1+h*1.55)*(.55+energy*.45+flow*1.45)*head;
        const width=baseWidth*(1+h*.42)*(1+.22*flow);
        // A locally perpendicular ribbon, in the scene's XY plane.
        tangent.copy(delta).addScaledVector(side,.23*Math.PI*Math.cos(u*Math.PI));
        const len=Math.hypot(tangent.x,tangent.y)||1;
        const sx=-tangent.y/len*width,sy=tangent.x/len*width;
        for(let k=0;k<2;k++){
          const ix=((lane*(n+1)+j)*2+k)*3,sign=k===0?-1:1;
          data.positions[ix]=point.x+sx*sign;data.positions[ix+1]=point.y+sy*sign;data.positions[ix+2]=point.z;
          data.colors[ix]=color.r*power;data.colors[ix+1]=color.g*power;data.colors[ix+2]=color.b*power;
        }
      }
    }
    data.geo.attributes.position.needsUpdate=true;data.geo.attributes.color.needsUpdate=true;
    if(packets.current){
      for(let j=0;j<packetCount;j++){
        const u=(t*.36+j/packetCount)%1;
        sample(u,0,point);dummy.position.copy(point);dummy.position.z+=.04;
        const scale=u<=amount ? (.035+h*.026)*(1+.25*Math.sin(u*Math.PI)):0;
        dummy.scale.setScalar(scale);dummy.rotation.set(0,0,0);dummy.updateMatrix();packets.current.setMatrixAt(j,dummy.matrix);
      }
      packets.current.instanceMatrix.needsUpdate=true;
    }
  },-1);
  return <>
    <mesh ref={mesh} geometry={data.geo} frustumCulled={false} renderOrder={2} visible={false}>
      <meshBasicMaterial vertexColors transparent opacity={.88} side={T.DoubleSide} blending={T.AdditiveBlending} depthWrite={false} toneMapped={false}/>
    </mesh>
    <instancedMesh ref={packets} args={[undefined,undefined,packetCount]} frustumCulled={false} visible={false}>
      <sphereGeometry args={[1,10,8]}/><meshBasicMaterial color={color.clone().multiplyScalar(2.4)} toneMapped={false}/>
    </instancedMesh>
  </>;
}

function Stars({mobile,progress,pointer}:{mobile:boolean;progress:Progress;pointer:MutableRefObject<T.Vector2>}){
  const count=mobile?220:620;
  const gl=useThree(s=>s.gl);
  const geo=useMemo(()=>{
    const positions=new Float32Array(count*3),sizes=new Float32Array(count),tints=new Float32Array(count*3),color=new T.Color();
    let seed=947;const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
    for(let i=0;i<count;i++){
      const a=rand()*TAU,r=.7+Math.sqrt(rand())*4.65;
      positions[i*3]=Math.cos(a)*r*1.18;positions[i*3+1]=Math.sin(a)*r*.84;positions[i*3+2]=-1.0-rand()*3.6;
      sizes[i]=.85+rand()**3*2.9;color.set(i%10===0?'#d7a4ff':i%13===0?'#ffd2a4':i%3===0?'#b5eaff':'#4b99cc');color.toArray(tints,i*3);
    }
    const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(positions,3));g.setAttribute('size',new T.BufferAttribute(sizes,1));g.setAttribute('tint',new T.BufferAttribute(tints,3));return g;
  },[count]);
  const uniforms=useMemo(()=>({time:{value:0},pixelRatio:{value:1},pointer:{value:new T.Vector2(99,99)},fade:{value:0}}),[]);
  useEffect(()=>()=>geo.dispose(),[geo]);
  useFrame(({clock})=>{if(!active(progress.current*5))return;uniforms.time.value=clock.elapsedTime;uniforms.pixelRatio.value=gl.getPixelRatio();uniforms.pointer.value.set(pointer.current.x*4.2,pointer.current.y*3.2);uniforms.fade.value=revealDeck(progress.current*5);});
  return <points geometry={geo} frustumCulled={false}><shaderMaterial uniforms={uniforms} vertexShader={`attribute float size;attribute vec3 tint;uniform float time;uniform float pixelRatio;uniform vec2 pointer;uniform float fade;varying vec3 vTint;varying float vAlpha;void main(){vec3 p=position;p.xy+=vec2(sin(time*.22+p.y),cos(time*.18+p.x))*.09;vec2 delta=p.xy-pointer;p.xy+=delta*.26*exp(-dot(delta,delta)*.62);vec4 mv=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;gl_PointSize=clamp(size*pixelRatio*17./max(1.,-mv.z),1.,5.);vTint=tint;vAlpha=(.31+.28*(.5+.5*sin(time*1.1+p.x*2.6+p.y)))*fade;}`} fragmentShader={`varying vec3 vTint;varying float vAlpha;void main(){float r=length(gl_PointCoord-.5);float a=exp(-r*r*16.)*(1.-smoothstep(.35,.5,r));gl_FragColor=vec4(vTint*1.3,a*vAlpha);}`} transparent depthWrite={false} blending={T.AdditiveBlending} toneMapped={false}/></points>;
}

export default function RevealScene({progress,mobile,focus}:Props){
  const nexus=useRef<T.Group>(null);
  const viewport=useThree(s=>s.viewport);
  const fit=mobile?Math.min(.98,viewport.width*.94/(6.9*.87)):Math.min(1.18,viewport.width*.48/7.25,viewport.height*.87/4.8);
  const pointer=useRef(new T.Vector2());
  const poses=useMemo(()=>layout.map(o=>({position:new T.Vector3(...o.position),highlight:0})),[]);
  const materials=useMemo(()=>revealCapabilities.map(cap=>makePalette(cap.color)),[]);
  const core=useMemo(()=>makePalette('#63caff'),[]);
  const orbit=useMemo(()=>makePalette('#468abe'),[]);
  useEffect(()=>()=>[...materials,core,orbit].forEach(m=>Object.values(m).forEach(mat=>mat.dispose())),[materials,core,orbit]);
  useEffect(()=>{
    if(mobile)return;
    const move=(e:PointerEvent)=>{
      if(!active(progress.current*5)||e.pointerType==='touch')return;
      pointer.current.set(clamp((e.clientX-window.innerWidth*.70)/(window.innerWidth*.33),-1,1),clamp((window.innerHeight*.54-e.clientY)/(window.innerHeight*.48),-1,1));
    };
    const reset=()=>pointer.current.set(0,0);
    window.addEventListener('pointermove',move);document.addEventListener('pointerleave',reset);
    return()=>{window.removeEventListener('pointermove',move);document.removeEventListener('pointerleave',reset);reset();};
  },[progress,mobile]);
  useFrame(({clock},dt)=>{
    if(!nexus.current||!active(progress.current*5))return;
    const t=clock.elapsedTime,a=revealDeck(progress.current*5),x=mobile?0:pointer.current.x,y=mobile?0:pointer.current.y;
    nexus.current.rotation.x=T.MathUtils.damp(nexus.current.rotation.x,.065+(1-a)*.26-y*.09+Math.sin(t*.36)*.022,5,dt);
    nexus.current.rotation.y=T.MathUtils.damp(nexus.current.rotation.y,-.10+(1-a)*.35+x*.13+Math.sin(t*.27)*.035,5,dt);
    nexus.current.rotation.z=T.MathUtils.damp(nexus.current.rotation.z,-.055+(1-a)*.12,5,dt);
    nexus.current.position.y=.045*Math.sin(t*.6);
  });
  // The Canvas itself remains shared with the approved chapters.
  return <group>
    <Stars mobile={mobile} progress={progress} pointer={pointer}/>
    <group ref={nexus} rotation={[.065,-.10,-.055]} scale={fit}>
      <pointLight color="#90dcff" intensity={18} distance={7} position={[0,1.0,3.8]}/>
      <pointLight color="#8e76ff" intensity={13} distance={6} position={[-3,-1,2.6]}/>
      <pointLight color="#49e6c4" intensity={8} distance={6} position={[2.8,-2,2.6]}/>
      <OrbitFrame progress={progress} m={orbit} mobile={mobile}/>
      <Reactor progress={progress} m={core} mobile={mobile} focus={focus}/>
      {materials.map((m,index)=><Satellite key={index} index={index} m={m} progress={progress} focus={focus} poses={poses} mobile={mobile}/>)}
      {layout.map((_,index)=><Flow key={index} index={index} progress={progress} poses={poses} mobile={mobile}/>)}
    </group>
  </group>;
}
