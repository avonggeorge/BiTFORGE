'use client';

import { useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import type { MutableRefObject, ReactNode } from 'react';
import * as T from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import type { Progress } from '@/experiences/home/HomeCanvas';
import {
  REVEAL_START, REVEAL_END, revealCapabilities, revealDeck, revealCore,
  revealModule, revealConnections, revealEnergize,
} from './revealChoreography';

export type RevealFocus = MutableRefObject<number | null>;
type Props = { progress: Progress; mobile: boolean; focus: RevealFocus };
type V3 = [number, number, number];
type Palette = {
  base: T.MeshStandardMaterial; inset: T.MeshStandardMaterial;
  metal: T.MeshStandardMaterial; tone: T.MeshStandardMaterial;
  glow: T.MeshBasicMaterial; subdued: T.MeshBasicMaterial;
};
const lerp = T.MathUtils.lerp;
const tau = Math.PI * 2;

function makePalette(hex: string): Palette {
  const c = new T.Color(hex);
  return {
    base: new T.MeshStandardMaterial({ color: '#122337', metalness: .51, roughness: .36 }),
    inset: new T.MeshStandardMaterial({ color: '#05101e', metalness: .25, roughness: .54 }),
    metal: new T.MeshStandardMaterial({ color: '#7d90a9', metalness: .6, roughness: .31 }),
    tone: new T.MeshStandardMaterial({ color: c.clone().multiplyScalar(.23), emissive: c, emissiveIntensity: .14, metalness:.43,roughness:.31 }),
    glow: new T.MeshBasicMaterial({ color:c.clone().multiplyScalar(1.65), toneMapped:false }),
    subdued: new T.MeshBasicMaterial({color:c.clone().multiplyScalar(.48),toneMapped:false}),
  };
}

/** Rounded machined hardware, with geometry allocated once and disposed on unmount. */
function Block({ size, position=[0,0,0], radius=.035, material, rotation, children }:
  {size:V3;position?:V3;radius?:number;material:T.Material;rotation?:V3;children?:ReactNode}) {
  const [w,h,d]=size;
  const geometry=useMemo(()=>new RoundedBoxGeometry(w,h,d,2,Math.min(radius,w/2,h/2,d/2)),[w,h,d,radius]);
  useEffect(()=>()=>geometry.dispose(),[geometry]);
  return <mesh geometry={geometry} material={material} position={position} rotation={rotation}>{children}</mesh>;
}

/** Batch repeating ports, contacts and tracks inside a module. */
function InstancedBlocks({items,material}:{items:{position:V3;size:V3;angle?:number}[];material:T.Material}){
  const mesh=useRef<T.InstancedMesh>(null);
  const matrix=useMemo(()=>new T.Object3D(),[]);
  useEffect(()=>{
    if(!mesh.current)return;
    items.forEach((item,i)=>{
      matrix.position.set(...item.position);matrix.scale.set(...item.size);matrix.rotation.set(0,0,item.angle??0);
      matrix.updateMatrix();mesh.current!.setMatrixAt(i,matrix.matrix);
    });
    mesh.current.instanceMatrix.needsUpdate=true;
  },[items,matrix]);
  return <instancedMesh ref={mesh} args={[undefined,material,items.length]} frustumCulled={false}><boxGeometry/></instancedMesh>;
}

function Wire({points,radius=.012,material}:{points:V3[];radius?:number;material:T.Material}){
  const geometry=useMemo(()=>{
    const p=new T.CurvePath<T.Vector3>();
    for(let i=0;i<points.length-1;i++)p.add(new T.LineCurve3(new T.Vector3(...points[i]),new T.Vector3(...points[i+1])));
    return new T.TubeGeometry(p,Math.max(12,(points.length-1)*6),radius,5,false);
  },[points,radius]);
  useEffect(()=>()=>geometry.dispose(),[geometry]);
  return <mesh geometry={geometry} material={material}/>;
}
function Outline({width,height,cut=.12,z,material}:{width:number;height:number;cut?:number;z:number;material:T.Material}){
  const p=useMemo<V3[]>(()=>{
    const x=width/2,y=height/2;
    return [[-x+cut,-y,z],[x-cut,-y,z],[x,-y+cut,z],[x,y-cut,z],[x-cut,y,z],[-x+cut,y,z],[-x,y-cut,z],[-x,-y+cut,z],[-x+cut,-y,z]];
  },[width,height,cut,z]);
  return <Wire points={p} radius={.012} material={material}/>;
}

function Network({m}:{m:Palette}){
  const ports=useMemo(()=>Array.from({length:8},(_,i)=>({position:[(i%4-1.5)*.195,(i<4?.12:-.12),.258] as V3,size:[.155,.145,.026] as V3})),[]);
  const leds=useMemo(()=>Array.from({length:8},(_,i)=>({position:[(i%4-1.5)*.195,(i<4?.222:-.022),.282] as V3,size:[.066,.018,.012] as V3})),[]);
  return <>
    <Block size={[.91,.65,.22]} position={[0,0,.13]} radius={.055} material={m.metal}/>
    <Block size={[.83,.56,.10]} position={[0,0,.224]} material={m.base}/>
    <InstancedBlocks items={ports.map(p=>({...p,size:[.175,.166,.02]}))} material={m.tone}/>
    <InstancedBlocks items={ports} material={m.inset}/>
    <InstancedBlocks items={leds} material={m.glow}/>
    <Block size={[.75,.025,.015]} position={[0,-.258,.285]} material={m.glow}/>
  </>;
}
function Software({m}:{m:Palette}){
  const strips=useMemo(()=>[
    {position:[.04,.025,.339] as V3,size:[.27,.035,.013] as V3},
    {position:[.105,-.062,.339] as V3,size:[.39,.032,.013] as V3},
    {position:[.025,-.147,.339] as V3,size:[.23,.028,.013] as V3},
    {position:[.10,-.23,.339] as V3,size:[.36,.028,.013] as V3},
  ],[]);
  const left=useMemo<V3[]>(()=> [[-.16,.11,.343],[-.29,-.018,.343],[-.16,-.145,.343]],[]);
  const right=useMemo<V3[]>(()=> [[.22,.11,.343],[.35,-.018,.343],[.22,-.145,.343]],[]);
  return <>
    <Block size={[.92,.72,.16]} position={[0,0,.12]} radius={.06} material={m.metal}/>
    <Block size={[.83,.64,.14]} position={[0,0,.23]} radius={.044} material={m.tone}/>
    <Block size={[.76,.56,.035]} position={[0,0,.315]} material={m.inset}/>
    <Block size={[.72,.035,.013]} position={[0,.225,.339]} material={m.subdued}/>
    {[-.30,-.239,-.178].map((x,i)=><mesh key={i} position={[x,.225,.354]} material={m.glow}><sphereGeometry args={[.016,8,6]}/></mesh>)}
    <Wire points={left} radius={.023} material={m.glow}/>
    <Wire points={right} radius={.023} material={m.glow}/>
    <InstancedBlocks items={strips.map(s=>({...s,position:[s.position[0]*.4,s.position[1]-.02,s.position[2]]}))} material={m.subdued}/>
  </>;
}
function Cloud({m}:{m:Palette}){
  return <>{[0,1,2].map(i=><group key={i} position={[0,(i-1)*.197,.11+i*.069]}>
    <Block size={[.91,.194,.22]} radius={.035} material={m.metal}/>
    <Block size={[.82,.136,.07]} position={[0,0,.108]} material={m.base}/>
    <Block size={[.47,.032,.012]} position={[-.083,0,.15]} material={m.glow}/>
    <Block size={[.065,.046,.012]} position={[.271,0,.158]} material={m.glow}/>
    <Block size={[.57,.015,.012]} position={[-.04,-.055,.151]} material={m.subdued}/>
  </group>)}</>;
}
function shieldGeometry(scale:number,depth:number){
  const s=new T.Shape();
  s.moveTo(0,.39*scale);s.lineTo(.33*scale,.23*scale);
  s.lineTo(.30*scale,-.10*scale);s.quadraticCurveTo(.21*scale,-.31*scale,0,-.43*scale);
  s.quadraticCurveTo(-.21*scale,-.31*scale,-.30*scale,-.10*scale);
  s.lineTo(-.33*scale,.23*scale);s.closePath();
  return new T.ExtrudeGeometry(s,{depth,bevelEnabled:true,bevelThickness:.018,bevelSize:.018,bevelSegments:2,curveSegments:7,steps:1});
}
function Security({m}:{m:Palette}){
  const outer=useMemo(()=>shieldGeometry(1,.13),[]);
  const inner=useMemo(()=>shieldGeometry(.78,.048),[]);
  useEffect(()=>()=>{outer.dispose();inner.dispose()},[outer,inner]);
  return <>
    <mesh geometry={outer} material={m.glow} position={[0,0,.09]}/>
    <mesh geometry={inner} material={m.tone} position={[0,0,.236]}/>
    <mesh geometry={inner} material={m.inset} position={[0,0,.261]} scale={[.88,.88,.7]}/>
    <mesh position={[0,.083,.333]} material={m.glow}><torusGeometry args={[.103,.026,8,24,Math.PI]}/></mesh>
    <Block size={[.235,.177,.08]} radius={.032} position={[0,-.065,.34]} material={m.metal}/>
    <Block size={[.035,.075,.014]} radius={.006} position={[0,-.058,.388]} material={m.inset}/>
  </>;
}
function gearGeometry(teeth:number,r:number,depth:number){
  const shape=new T.Shape();
  for(let i=0;i<teeth*4;i++){
    const a=i*tau/(teeth*4),rr=i%4===0||i%4===3?r*.81:r;
    const x=Math.cos(a)*rr,y=Math.sin(a)*rr;
    if(i===0)shape.moveTo(x,y);else shape.lineTo(x,y);
  }
  shape.closePath();
  const hole=new T.Path();hole.absarc(0,0,r*.37,0,tau,true);shape.holes.push(hole);
  return new T.ExtrudeGeometry(shape,{depth,bevelEnabled:true,bevelThickness:.012,bevelSize:.009,bevelSegments:1,steps:1,curveSegments:12});
}
function Automation({m,progress}:{m:Palette;progress:Progress}){
  const g1=useMemo(()=>gearGeometry(11,.30,.10),[]);
  const g2=useMemo(()=>gearGeometry(8,.22,.083),[]);
  const first=useRef<T.Mesh>(null),second=useRef<T.Mesh>(null);
  useEffect(()=>()=>{g1.dispose();g2.dispose()},[g1,g2]);
  useFrame(({clock})=>{
    const p=progress.current*5;if(p<REVEAL_START||p>REVEAL_END)return;
    if(first.current)first.current.rotation.z=clock.elapsedTime*.37;
    if(second.current)second.current.rotation.z=-clock.elapsedTime*.37*11/8+.20;
  });
  return <>
    <mesh geometry={g1} material={m.tone} ref={first} position={[-.178,.095,.12]}/>
    <mesh geometry={g2} material={m.metal} ref={second} position={[.225,-.181,.164]}/>
    {[[-.178,.095,.242,.17],[.225,-.181,.265,.118]].map(([x,y,z,r],i)=><mesh key={i} position={[x,y,z]} material={m.glow}><torusGeometry args={[r,.018,6,24]}/></mesh>)}
    <Block size={[.30,.045,.02]} position={[-.05,-.36,.19]} material={m.subdued}/>
  </>;
}
function AI({m}:{m:Palette}){
  const points=useMemo<V3[]>(()=>[[-.32,.19,.17],[-.31,-.21,.24],[0,.35,.28],[.33,.18,.19],[.32,-.22,.29],[0,-.35,.18],[0,0,.43]],[]);
  const edges=useMemo(()=>[[0,2],[2,3],[3,4],[4,5],[5,1],[1,0],[0,6],[1,6],[2,6],[3,6],[4,6],[5,6],[1,3],[0,4]].map(([a,b])=>[points[a],points[b]]),[points]);
  return <>
    {edges.map((p,i)=><Wire key={i} points={p} radius={i<6?.013:.018} material={i<6?m.subdued:m.glow}/>)}
    {points.map((p,i)=><mesh key={i} position={p} material={i===6?m.glow:m.tone}><icosahedronGeometry args={[i===6?.125:.085,1]}/></mesh>)}
  </>;
}

function ServiceModule({index,progress,focus,m}:{index:number;progress:Progress;focus:RevealFocus;m:Palette}){
  const module=useRef<T.Group>(null);
  const hover=useRef(0);
  const cap=revealCapabilities[index];
  const baseColor=useMemo(()=>new T.Color(cap.color),[cap.color]);
  useFrame(({clock},dt)=>{
    const p=progress.current*5;
    if(!module.current||p<REVEAL_START||p>REVEAL_END)return;
    const a=revealModule(p,index),energized=revealEnergize(p);
    hover.current=T.MathUtils.damp(hover.current,focus.current===index?1:0,7,dt);
    const h=hover.current;
    module.current.visible=a>.002;
    const sign=Math.sign(cap.x);
    module.current.position.set(cap.x+sign*(1-a)*.68,cap.y+cap.y*(1-a)*.22,.27+(1-a)*.83+h*.13);
    module.current.rotation.set((1-a)*.65,sign*(1-a)*.65,(1-a)*sign*.26);
    module.current.scale.setScalar(Math.max(.02,a)*lerp(.94,1,a));
    m.glow.color.copy(baseColor).multiplyScalar(.48+energized*1.07+h*.95+.13*Math.sin(clock.elapsedTime*2.0+index));
    m.tone.emissiveIntensity=.10+energized*.14+h*.25;
    m.subdued.color.copy(baseColor).multiplyScalar(.49+h*1.05);
  });
  return <group ref={module} visible={false}>
    <Block size={[1.12,1.06,.17]} radius={.072} position={[0,0,-.034]} material={m.base}/>
    <Block size={[1.055,.99,.05]} radius={.034} position={[0,0,.06]} material={m.inset}/>
    <Outline width={1.02} height={.955} cut={.08} z={.092} material={m.subdued}/>
    {cap.kind==='network'?<Network m={m}/>:cap.kind==='software'?<Software m={m}/>:cap.kind==='automation'?<Automation m={m} progress={progress}/>:cap.kind==='cloud'?<Cloud m={m}/>:cap.kind==='security'?<Security m={m}/>:<AI m={m}/>}
    <Block size={[.18,.035,.025]} position={[-.34,-.43,.10]} radius={.009} material={m.glow}/>
    <Block size={[.055,.035,.025]} position={[-.195,-.43,.10]} radius={.008} material={m.subdued}/>
  </group>;
}

function Core({progress,m}:{progress:Progress;m:Palette}){
  const root=useRef<T.Group>(null);
  const crystal=useRef<T.Group>(null);
  const coreGlow=useRef<T.MeshBasicMaterial>(null);
  const pins=useMemo(()=>{
    const a:{position:V3;size:V3}[]=[];
    for(let i=0;i<9;i++){
      const n=(i-4)*.135;
      a.push({position:[n,.86,.09],size:[.067,.18,.055]},{position:[n,-.86,.09],size:[.067,.18,.055]},
        {position:[.86,n,.09],size:[.18,.067,.055]},{position:[-.86,n,.09],size:[.18,.067,.055]});
    }return a;
  },[]);
  useFrame(({clock})=>{
    const p=progress.current*5;if(!root.current||p<REVEAL_START||p>REVEAL_END)return;
    const a=revealCore(p),e=revealEnergize(p);
    root.current.visible=a>.002;
    root.current.scale.setScalar(Math.max(.02,a));
    root.current.position.z=.22+(1-a)*.87;
    if(crystal.current){crystal.current.rotation.y=clock.elapsedTime*.28;crystal.current.rotation.z=clock.elapsedTime*.13;crystal.current.position.z=.66+Math.sin(clock.elapsedTime*1.3)*.043;}
    if(coreGlow.current)coreGlow.current.color.setRGB(.12+.22*e,.48+.76*e,1.05+.8*e);
  });
  return <group ref={root} visible={false}>
    <Block size={[1.71,1.71,.22]} position={[0,0,.05]} radius={.07} material={m.metal}/>
    <InstancedBlocks items={pins} material={m.metal}/>
    <Block size={[1.56,1.56,.17]} position={[0,0,.19]} radius={.065} material={m.base}/>
    <Outline width={1.52} height={1.52} cut={.15} z={.288} material={m.glow}/>
    <Block size={[1.28,1.28,.12]} position={[0,0,.32]} radius={.05} material={m.inset}/>
    <Outline width={1.19} height={1.19} cut={.20} z={.396} material={m.subdued}/>
    <mesh position={[0,0,.419]} material={m.glow}><torusGeometry args={[.49,.02,6,8]}/></mesh>
    <mesh position={[0,0,.435]} rotation={[Math.PI/2,0,0]} material={m.tone}><cylinderGeometry args={[.35,.40,.06,8]}/></mesh>
    <group ref={crystal} position={[0,0,.66]}>
      <mesh scale={[1,.94,1]}><octahedronGeometry args={[.465,0]}/><meshPhysicalMaterial color="#49c8ff" emissive="#137dff" emissiveIntensity={.47} metalness={.31} roughness={.21} clearcoat={.75} transparent opacity={.67} depthWrite={false}/></mesh>
      <mesh><octahedronGeometry args={[.265,0]}/><meshBasicMaterial ref={coreGlow} color={new T.Color(.15,.8,1.6)} toneMapped={false}/></mesh>
      <mesh><octahedronGeometry args={[.473,0]}/><meshBasicMaterial color="#a0edff" wireframe transparent opacity={.76} toneMapped={false}/></mesh>
    </group>
  </group>;
}

function Deck({progress,m}:{progress:Progress;m:Palette}){
  const group=useRef<T.Group>(null);
  const rails=useMemo(()=>new T.MeshStandardMaterial({color:'#3b5878',metalness:.5,roughness:.38}),[]);
  useEffect(()=>()=>rails.dispose(),[rails]);
  useFrame(()=>{
    if(!group.current)return;const p=progress.current*5;
    if(p<REVEAL_START||p>REVEAL_END)return;
    const a=revealDeck(p);
    group.current.scale.set(lerp(.67,1,a),lerp(.67,1,a),lerp(.22,1,a));
    group.current.position.z=-.45*(1-a);
  });
  const placements=useMemo(()=>[-2.31,2.31].flatMap(x=>[-1.94,1.94].map(y=>[x,y,.10] as V3)),[]);
  const boardDetails=useMemo(()=>Array.from({length:15},(_,i)=>({position:[(i-7)*.27,-2.01,.116] as V3,size:[.13,.045,.016] as V3})),[]);
  return <group ref={group}>
    <Block size={[4.95,4.22,.20]} radius={.105} position={[0,0,-.35]} material={m.base}/>
    <Block size={[4.87,4.14,.105]} radius={.073} position={[0,0,-.20]} material={rails}/>
    <Outline width={4.67} height={3.96} cut={.18} z={-.125} material={m.subdued}/>
    <Block size={[4.73,4.03,.18]} radius={.09} position={[0,0,-.02]} material={m.base}/>
    <Block size={[4.61,3.91,.07]} radius={.033} position={[0,0,.097]} material={m.inset}/>
    <Outline width={4.57} height={3.87} cut={.14} z={.144} material={m.subdued}/>
    {placements.map((p,i)=><group key={i} position={p}><mesh material={rails} rotation={[Math.PI/2,0,0]}><cylinderGeometry args={[.058,.058,.05,12]}/></mesh><mesh position={[0,0,.025]} material={m.glow}><torusGeometry args={[.043,.008,5,15]}/></mesh></group>)}
    <InstancedBlocks items={boardDetails} material={m.subdued}/>
    {[-1.94,1.94].map(y=><group key={y}>
      <Block size={[.97,.065,.05]} position={[0,y,.155]} material={m.metal}/>
      <Block size={[.82,.024,.018]} position={[0,y,.19]} material={m.glow}/>
    </group>)}
  </group>;
}

type Connection = {curve:T.CatmullRomCurve3;geometry:T.TubeGeometry;material:T.MeshBasicMaterial;total:number;index:number;color:T.Color};
function DataFabric({progress,focus,mobile}:{progress:Progress;focus:RevealFocus;mobile:boolean}){
  const tracks=useMemo(()=>{
    const result:Connection[]=[];
    revealCapabilities.forEach((cap,index)=>{
      const sign=Math.sign(cap.x);
      for(let lane=0;lane<2;lane++){
        const offset=(lane-.5)*.075;
        const startY=cap.y===0?offset:Math.sign(cap.y)*.55+offset;
        const endY=cap.y+offset;
        const points=[
          new T.Vector3(sign*.73,startY,.168),new T.Vector3(sign*.98,startY,.168),
          new T.Vector3(sign*1.10,startY+(endY-startY)*.12,.168),
          new T.Vector3(sign*1.10,endY,.168),new T.Vector3(cap.x-sign*.45,endY,.168),
        ];
        // Keep turns engineered and slightly rounded rather than spaghetti.
        const unique=points.filter((point,i)=>i===0||point.distanceToSquared(points[i-1])>1e-7);
        const curve=new T.CatmullRomCurve3(unique,false,'centripetal');
        const geometry=new T.TubeGeometry(curve,mobile?24:36,lane===0?.017:.008,6,false);
        const color=new T.Color(cap.color);
        result.push({curve,geometry,material:new T.MeshBasicMaterial({color:color.clone().multiplyScalar(.67),toneMapped:false}),total:geometry.index!.count,index,color});
      }
    });return result;
  },[mobile]);
  const pulses=useRef<T.InstancedMesh>(null);
  const dummy=useMemo(()=>new T.Object3D(),[]);
  const point=useMemo(()=>new T.Vector3(),[]);
  const tint=useMemo(()=>new T.Color(),[]);
  const pulseCount=tracks.length*(mobile?1:2);
  useEffect(()=>()=>tracks.forEach(t=>{t.geometry.dispose();t.material.dispose()}),[tracks]);
  useFrame(({clock})=>{
    const p=progress.current*5;if(p<REVEAL_START||p>REVEAL_END)return;
    const t=clock.elapsedTime,e=revealEnergize(p);
    tracks.forEach((track,i)=>{
      const reveal=revealConnections(p,track.index);
      track.geometry.setDrawRange(0,Math.floor(track.total*reveal/6)*6);
      const selected=focus.current===track.index;
      track.material.color.copy(track.color).multiplyScalar((i%2?.44:.75)*(selected?2.2:1)+e*.17);
      if(!pulses.current)return;
      for(let j=0;j<(mobile?1:2);j++){
        const n=i*(mobile?1:2)+j;
        const phase=(t*.59+track.index*.173+j*.5+(i%2)*.22)%1;
        track.curve.getPointAt(phase,point);
        dummy.position.copy(point);dummy.position.z+=.027;
        dummy.rotation.set(0,0,0);
        dummy.scale.setScalar(reveal>.91&&e>.1?(selected?.085:.055)*(0.7+.3*Math.sin(Math.PI*phase)):0);
        dummy.updateMatrix();pulses.current.setMatrixAt(n,dummy.matrix);
        tint.copy(track.color).multiplyScalar(selected?2.65:1.8);
        pulses.current.setColorAt(n,tint);
      }
    });
    if(pulses.current){pulses.current.instanceMatrix.needsUpdate=true;if(pulses.current.instanceColor)pulses.current.instanceColor.needsUpdate=true;}
  });
  return <>
    {tracks.map((track,i)=><mesh key={i} geometry={track.geometry} material={track.material}/>)}
    <instancedMesh ref={pulses} args={[undefined,undefined,pulseCount]} frustumCulled={false}>
      <sphereGeometry args={[1,10,8]}/><meshBasicMaterial toneMapped={false} color="#ffffff"/>
    </instancedMesh>
  </>;
}

function RevealStars({mobile,progress,pointer}:{mobile:boolean;progress:Progress;pointer:MutableRefObject<T.Vector2>}){
  const points=useRef<T.Points>(null);
  const gl=useThree(s=>s.gl);
  const count=mobile?100:240;
  const geometry=useMemo(()=>{
    const g=new T.BufferGeometry(),positions=new Float32Array(count*3),sizes=new Float32Array(count),tints=new Float32Array(count*3);
    let seed=947;
    const rnd=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
    const color=new T.Color();
    for(let i=0;i<count;i++){
      const a=rnd()*tau,r=2.25+Math.sqrt(rnd())*2.35;
      positions[i*3]=Math.cos(a)*r;positions[i*3+1]=Math.sin(a)*r*.86;positions[i*3+2]=-1.2-rnd()*2.1;
      sizes[i]=.8+rnd()**4*2.2;color.set(i%7===0?'#9a78f6':i%13===0?'#ecb66c':'#77c5f0');color.toArray(tints,i*3);
    }
    g.setAttribute('position',new T.BufferAttribute(positions,3));g.setAttribute('size',new T.BufferAttribute(sizes,1));g.setAttribute('tint',new T.BufferAttribute(tints,3));return g;
  },[count]);
  const material=useMemo(()=>new T.ShaderMaterial({
    uniforms:{time:{value:0},pixelRatio:{value:1},pointer:{value:new T.Vector2(99,99)}},
    vertexShader:`attribute float size;attribute vec3 tint;uniform float time;uniform float pixelRatio;uniform vec2 pointer;varying vec3 vTint;varying float vAlpha;void main(){vec3 p=position;vec2 d=p.xy-pointer;p.xy+=d*.1*exp(-dot(d,d)*.76);vec4 mv=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;gl_PointSize=clamp(size*pixelRatio*10./max(1.,-mv.z),1.,4.);vTint=tint;vAlpha=.40+.16*sin(time+position.x*2.);}`,
    fragmentShader:`varying vec3 vTint;varying float vAlpha;void main(){float r=length(gl_PointCoord-.5);gl_FragColor=vec4(vTint,(1.-smoothstep(.08,.5,r))*vAlpha);}`,
    blending:T.AdditiveBlending,transparent:true,depthWrite:false,
  }),[]);
  useEffect(()=>()=>geometry.dispose(),[geometry]);useEffect(()=>()=>material.dispose(),[material]);
  useFrame(({clock})=>{
    const p=progress.current*5;if(p<REVEAL_START||p>REVEAL_END)return;
    material.uniforms.time.value=clock.elapsedTime;material.uniforms.pixelRatio.value=gl.getPixelRatio();
    material.uniforms.pointer.value.set(pointer.current.x*4.5,pointer.current.y*3.3);
    if(points.current)points.current.rotation.z=clock.elapsedTime*.021;
  });
  return <points ref={points} geometry={geometry} material={material} frustumCulled={false}/>;
}

export default function RevealScene({progress,mobile,focus}:Props){
  const board=useRef<T.Group>(null);
  const pointer=useRef(new T.Vector2());
  const materials=useMemo(()=>revealCapabilities.map(cap=>makePalette(cap.color)),[]);
  const structure=useMemo(()=>makePalette('#56baff'),[]);
  useEffect(()=>()=>[...materials,structure].forEach(m=>Object.values(m).forEach(mat=>mat.dispose())),[materials,structure]);
  useEffect(()=>{
    if(mobile)return;
    const move=(e:PointerEvent)=>{
      const p=progress.current*5;if(p<REVEAL_START||p>REVEAL_END)return;
      if(e.pointerType==='touch')return;
      const artX=window.innerWidth*.73;
      pointer.current.set(T.MathUtils.clamp((e.clientX-artX)/(window.innerWidth*.36),-1,1),T.MathUtils.clamp((window.innerHeight*.5-e.clientY)/(window.innerHeight*.5),-1,1));
    };
    const reset=()=>pointer.current.set(0,0);
    window.addEventListener('pointermove',move);document.addEventListener('pointerleave',reset);
    return()=>{window.removeEventListener('pointermove',move);document.removeEventListener('pointerleave',reset);reset();};
  },[mobile,progress]);
  useFrame(({clock},dt)=>{
    const p=progress.current*5;if(!board.current||p<REVEAL_START||p>REVEAL_END)return;
    const a=revealDeck(p);
    const t=clock.elapsedTime,px=mobile?0:pointer.current.x,py=mobile?0:pointer.current.y;
    board.current.rotation.x=T.MathUtils.damp(board.current.rotation.x,.24+(1-a)*.27-py*.09+Math.sin(t*.43)*.026,5,dt);
    board.current.rotation.y=T.MathUtils.damp(board.current.rotation.y,-.27+(1-a)*.38+px*.14+Math.sin(t*.36)*.05,5,dt);
    board.current.rotation.z=T.MathUtils.damp(board.current.rotation.z,-.055+(1-a)*.15,5,dt);
    board.current.position.y=Math.sin(t*.55)*.033;
  });
  return <group>
    <RevealStars mobile={mobile} progress={progress} pointer={pointer}/>
    <group ref={board} rotation={[.24,-.27,-.055]}>
      <pointLight color="#67c8ff" intensity={8} position={[0,2.8,3]} distance={6}/>
      <pointLight color="#bb86ff" intensity={5} position={[-2,-1,2.8]} distance={6}/>
      <Deck progress={progress} m={structure}/>
      <DataFabric progress={progress} focus={focus} mobile={mobile}/>
      <Core progress={progress} m={structure}/>
      {materials.map((m,index)=><ServiceModule key={index} index={index} progress={progress} focus={focus} m={m}/>)}
    </group>
  </group>;
}
