'use client';
import {useFrame} from '@react-three/fiber';
import {useEffect,useMemo,useRef,type MutableRefObject} from 'react';
import * as T from 'three';
import type {Progress} from '@/experiences/home/HomeCanvas';
import {FUTURE_START,FUTURE_END,futureFoundation,futureBuilding,futureEnergy,type FuturePerspective} from './futureChoreography';

export type FutureFocusRef=MutableRefObject<FuturePerspective>;
type Props={progress:Progress;mobile:boolean;focus:FutureFocusRef};
type XYZ=[number,number,number];
type Tower={x:number;z:number;w:number;d:number;h:number;color:string;level?:number;offset?:number};
const baseY=-1.25;
const active=(p:Progress)=>p.current*5>=FUTURE_START&&p.current*5<=FUTURE_END;
const cityTowers:Tower[]=[
 {x:-1.38,z:-1.25,w:.42,d:.45,h:1.44,color:'#6289ca'},
 {x:-.77,z:-1.30,w:.39,d:.44,h:1.82,color:'#8b85d9'},
 {x:.10,z:-1.40,w:.38,d:.37,h:1.24,color:'#516bb0'},
 {x:.84,z:-1.28,w:.46,d:.53,h:1.95,color:'#7181cb'},
 {x:1.48,z:-1.23,w:.37,d:.43,h:1.33,color:'#6e85b4'},
 {x:-1.58,z:-.55,w:.45,d:.46,h:1.02,color:'#4776b5'},
 {x:-.91,z:-.46,w:.40,d:.42,h:1.38,color:'#6598c7'},
 {x:1.37,z:-.48,w:.52,d:.46,h:1.56,color:'#7776c7'},
 {x:1.64,z:.18,w:.30,d:.44,h:.88,color:'#5175a7'},
 {x:-1.58,z:.28,w:.44,d:.44,h:.84,color:'#688fbd'},
 {x:-.75,z:.47,w:.52,d:.45,h:.74,color:'#5b719f'},
 {x:.82,z:.44,w:.46,d:.46,h:1.11,color:'#8f80c3'},
 {x:-1.44,z:1.30,w:.51,d:.36,h:.46,color:'#7494b3'},
 {x:-.73,z:1.24,w:.39,d:.43,h:.57,color:'#647dae'},
 {x:.02,z:1.42,w:.42,d:.32,h:.43,color:'#637caa'},
 // Central tiered intelligence tower, intentionally designed as a single landmark.
 {x:.02,z:-.28,w:.68,d:.66,h:1.48,color:'#848cc9',level:1},
 {x:.02,z:-.28,w:.53,d:.53,h:.68,offset:1.48,color:'#9385dd',level:1},
 {x:.02,z:-.28,w:.34,d:.34,h:.45,offset:2.16,color:'#ad9afa',level:1},
];
/**
 * Real instanced facade panels, not a procedural window shader.
 * Geometry is generated once and the matrices are rebuilt only while the
 * reversible assembly changes. All four faces work with the same material.
 */
type Pane={tower:number;side:number;u:number;y:number;w:number;h:number;tint:string};
function facadePanes(mobile:boolean):Pane[]{
 const panes:Pane[]=[];
 const hash=(n:number)=>{let t=Math.imul(n+711,0x9e3779b1);t^=t>>>16;t=Math.imul(t,0x85ebca6b);t^=t>>>13;return (t>>>0)/4294967296};
 cityTowers.forEach((b,tower)=>{
  const rows=Math.max(2,Math.floor(b.h/(mobile?.158:.124)));
  for(let side=0;side<4;side++){
   const width=side%2===0?b.w:b.d;
   const cols=Math.max(2,Math.floor(width/(mobile?.14:.108)));
   for(let row=0;row<rows;row++)for(let col=0;col<cols;col++){
    const random=hash(tower*503+side*127+row*17+col);
    const tint=random<.18?'#20314c':random<.31?'#427397':random<.47?'#ffc585':b.level?'#c4adf7':random<.72?'#8acbff':'#b3e0f7';
    panes.push({tower,side,u:((col+.5)/cols-.5)*width,y:(row+.5)/rows,w:width/cols*.63,h:b.h/rows*.48,tint});
   }
  }
 });
 return panes;
}

function Towers({progress,focus,mobile}:{progress:Progress;focus:FutureFocusRef;mobile:boolean}){
 const mesh=useRef<T.InstancedMesh>(null),roofs=useRef<T.InstancedMesh>(null),trim=useRef<T.InstancedMesh>(null),masts=useRef<T.InstancedMesh>(null),windows=useRef<T.InstancedMesh>(null);
 const dummy=useMemo(()=>new T.Object3D(),[]),color=useMemo(()=>new T.Color(),[]);
 const panes=useMemo(()=>facadePanes(mobile),[mobile]);
 const rises=useMemo(()=>new Float32Array(cityTowers.length),[]);
 const initialized=useRef<T.InstancedMesh|null>(null);
 const previous=useRef({p:-1,energy:-1,focus:''});
 useFrame(()=>{
  if(!active(progress)||!mesh.current||!roofs.current||!trim.current||!masts.current||!windows.current)return;
  const p=progress.current*5,energy=futureEnergy(p);
  // A remount or viewport change must reinitialize the new window mesh.
  const fresh=initialized.current!==windows.current;
  const q=Math.min(p,4);
  const changed=fresh||previous.current.p!==q||previous.current.energy!==energy;
  const tintChanged=fresh||previous.current.focus!==focus.current;
  if(!changed&&!tintChanged)return;
  cityTowers.forEach((b,i)=>{
   const a=futureBuilding(p,b.level?5:i),h=b.h*a,offset=(b.offset??0)*a;
   rises[i]=a;
   if(changed){
    dummy.position.set(b.x,baseY+offset+h/2,b.z);dummy.rotation.set(0,0,0);dummy.scale.set(b.w,Math.max(.001,h),b.d);dummy.updateMatrix();mesh.current!.setMatrixAt(i,dummy.matrix);
    mesh.current!.setColorAt(i,color.set(b.color).multiplyScalar(.42));
    dummy.position.y=baseY+offset+h+.011;dummy.scale.set((b.w+.025)*Math.max(.001,a),.023*Math.max(.001,a),(b.d+.025)*Math.max(.001,a));dummy.updateMatrix();roofs.current!.setMatrixAt(i,dummy.matrix);roofs.current!.setColorAt(i,color.set(b.level?'#343654':'#22334d'));
    for(let k=0;k<4;k++){
     const front=k<2,sign=k%2===0?-1:1;
     dummy.position.set(b.x+(front?0:sign*(b.w+.025)/2*a),baseY+offset+h+.026,b.z+(front?sign*(b.d+.025)/2*a:0));
     dummy.scale.set((front?b.w+.033:.019)*a,.017*a,(front?.019:b.d+.033)*a);dummy.updateMatrix();trim.current!.setMatrixAt(i*4+k,dummy.matrix);
    }
    dummy.position.set(b.x,baseY+offset+h+.062*a,b.z);dummy.scale.set(.025*a,(i===17?.035:.09)*a,.025*a);dummy.updateMatrix();masts.current!.setMatrixAt(i,dummy.matrix);masts.current!.setColorAt(i,color.set(i===17?'#c39ef4':'#75c7ea').multiplyScalar(.6+.35*energy));
   }
   if(changed||tintChanged){
    const tint=b.level?'#c5a7ff':i%4===0?'#eac48d':'#79c8ec';
    const intensity=(b.level&&focus.current==='intelligence'?.95:.56)*energy+.23;
    for(let k=0;k<4;k++)trim.current!.setColorAt(i*4+k,color.set(tint).multiplyScalar(intensity));
   }
  });
  if(changed){
   panes.forEach((v,i)=>{
    const b=cityTowers[v.tower],a=rises[v.tower],offset=(b.offset??0)*a,sign=v.side<2?1:-1;
    const zFace=v.side%2===0;
    const reveal=Math.max(0,Math.min(1,(a-v.y*.60)*2.65))*energy;
    // A small outward separation keeps the panes from fighting the glass surface.
    dummy.position.set(zFace?b.x+v.u:b.x+sign*(b.w/2+.005),baseY+offset+b.h*a*v.y,zFace?b.z+sign*(b.d/2+.005):b.z-v.u);
    dummy.rotation.set(0,v.side*Math.PI/2,0);dummy.scale.set(v.w*reveal,v.h*a*reveal,1);dummy.updateMatrix();windows.current!.setMatrixAt(i,dummy.matrix);
    if(fresh)windows.current!.setColorAt(i,color.set(v.tint));
   });
   for(const m of [mesh.current,roofs.current,masts.current,trim.current,windows.current]){m.instanceMatrix.needsUpdate=true;if(m.instanceColor)m.instanceColor.needsUpdate=true;}
  } else if(tintChanged&&trim.current.instanceColor)trim.current.instanceColor.needsUpdate=true;
  initialized.current=windows.current;
  previous.current={p:q,energy,focus:focus.current};
 });
 return <>
  <instancedMesh ref={mesh} args={[undefined,undefined,cityTowers.length]} frustumCulled={false}><boxGeometry/><meshStandardMaterial color="white" roughness={.38} metalness={.40} emissive="#13213e" emissiveIntensity={.25}/></instancedMesh>
  <instancedMesh ref={windows} args={[undefined,undefined,panes.length]} frustumCulled={false}><planeGeometry/><meshBasicMaterial color="white" toneMapped={false}/></instancedMesh>
  <instancedMesh ref={roofs} args={[undefined,undefined,cityTowers.length]} frustumCulled={false}><boxGeometry/><meshStandardMaterial color="white" roughness={.55} metalness={.35}/></instancedMesh>
  <instancedMesh ref={trim} args={[undefined,undefined,cityTowers.length*4]} frustumCulled={false}><boxGeometry/><meshBasicMaterial color="white" toneMapped={false}/></instancedMesh>
  <instancedMesh ref={masts} args={[undefined,undefined,cityTowers.length]} frustumCulled={false}><boxGeometry/><meshBasicMaterial color="white" toneMapped={false}/></instancedMesh>
 </>;
}
function slabGeometry(w:number,d:number,h:number){
 const cut=.22,s=new T.Shape();s.moveTo(-w/2+cut,-d/2);s.lineTo(w/2-cut,-d/2);s.lineTo(w/2,-d/2+cut);s.lineTo(w/2,d/2-cut);s.lineTo(w/2-cut,d/2);s.lineTo(-w/2+cut,d/2);s.lineTo(-w/2,d/2-cut);s.lineTo(-w/2,-d/2+cut);s.closePath();
 const g=new T.ExtrudeGeometry(s,{depth:h,bevelEnabled:false});g.rotateX(-Math.PI/2);return g;
}
function Foundation({progress}:{progress:Progress}){
 const root=useRef<T.Group>(null);
 const slabs=useMemo(()=>[slabGeometry(3.95,3.58,.13),slabGeometry(4.07,3.70,.047),slabGeometry(3.87,3.50,.055)],[]);
 useEffect(()=>()=>slabs.forEach(s=>s.dispose()),[slabs]);
 useFrame(()=>{if(!root.current||!active(progress))return;const a=futureFoundation(progress.current*5);root.current.scale.set(1,Math.max(.001,a),1);});
 return <group ref={root} position={[0,baseY,0]}>
  <mesh geometry={slabs[0]} position={[0,-.19,0]}><meshStandardMaterial color="#142b4e" metalness={.57} roughness={.37}/></mesh>
  <mesh geometry={slabs[1]} position={[0,-.145,0]}><meshBasicMaterial color="#6453be" toneMapped={false}/></mesh>
  <mesh geometry={slabs[2]} position={[0,-.055,0]}><meshStandardMaterial color="#15293d" metalness={.35} roughness={.73}/></mesh>
  {[-1,1].map(i=><mesh key={i} position={[i*1.98,-.108,0]}><boxGeometry args={[.018,.024,3.13]}/><meshBasicMaterial color={i>0?'#7adfff':'#c9a1ff'} toneMapped={false}/></mesh>)}
  {[-1,1].map(i=><mesh key={i} position={[0,-.108,i*1.78]}><boxGeometry args={[3.51,.024,.018]}/><meshBasicMaterial color="#b7a1ff" toneMapped={false}/></mesh>)}
 </group>;
}
function SkyArchitecture({progress,focus}:{progress:Progress;focus:FutureFocusRef}){
 const root=useRef<T.Group>(null),core=useRef<T.Group>(null),pulse=useRef<T.MeshBasicMaterial>(null);
 const energyColor=useMemo(()=>new T.Color('#e3b6ff'),[]),idleColor=useMemo(()=>new T.Color('#7895e7'),[]);
 const bridges=useMemo(()=>[
  {a:new T.Vector3(.02,baseY+1.13,-.28),b:new T.Vector3(-.91,baseY+1.13,-.46)},
  {a:new T.Vector3(.02,baseY+1.41,-.28),b:new T.Vector3(.84,baseY+1.41,-1.28)},
 ].map(({a,b})=>({mid:a.clone().lerp(b,.5),length:a.distanceTo(b),angle:Math.atan2(b.x-a.x,b.z-a.z)})),[]);
 useFrame((_,dt)=>{if(!active(progress)||!root.current||!core.current)return;const a=futureEnergy(progress.current*5);root.current.visible=a>.001;root.current.scale.y=Math.max(.001,a);core.current.scale.setScalar(Math.max(.001,a));if(pulse.current)pulse.current.color.lerp(focus.current==='intelligence'?energyColor:idleColor,1-Math.exp(-dt*5));});
 return <>
  <group ref={root} position={[0,baseY,0]}>
   {/* Glass skybridges, anchored from the intelligence tower into neighbouring blocks. */}
   {bridges.map((b,i)=><group key={i} position={[b.mid.x,b.mid.y-baseY,b.mid.z]} rotation={[0,b.angle,0]}>
    <mesh><boxGeometry args={[.135,.115,b.length]}/><meshStandardMaterial color="#344986" metalness={.4} roughness={.27} transparent opacity={.77}/></mesh>
    {[-1,1].map(side=><mesh key={side} position={[side*.071,.063,0]}><boxGeometry args={[.014,.012,b.length]}/><meshBasicMaterial color="#8dc9ff" toneMapped={false}/></mesh>)}
   </group>)}
  </group>
  <group ref={core} position={[.02,baseY+2.61,-.28]}>
   <mesh position={[0,.18,0]} rotation={[0,Math.PI/4,0]}><cylinderGeometry args={[.025,.20,.36,4]}/><meshStandardMaterial color="#6f7cbe" metalness={.76} roughness={.24}/></mesh>
   <mesh position={[0,.40,0]}><octahedronGeometry args={[.083]}/><meshBasicMaterial ref={pulse} color="#dcaaff" toneMapped={false}/></mesh>
   {[-1,1].map(x=>[-1,1].map(z=><mesh key={x+':'+z} position={[x*.15,-.21,z*.15]}><boxGeometry args={[.013,.42,.013]}/><meshBasicMaterial color="#c6afff" toneMapped={false}/></mesh>))}
  </group>
 </>;
}
const tracks:XYZ[][]=[
 [[-1.86,0,-.92],[1.86,0,-.92]],
 [[-1.86,0,.86],[1.86,0,.86]],
 [[-.43,0,-1.65],[-.43,0,1.65]],
 [[1.06,0,-1.65],[1.06,0,1.65]],
 [[-1.84,.08,1.58],[-1.84,.08,.9],[-1.84,.08,-1.47],[-1.65,.08,-1.65],[1.62,.08,-1.65],[1.84,.08,-1.45],[1.84,.08,1.58]],
];
function Transit({progress,focus,mobile}:{progress:Progress;focus:FutureFocusRef;mobile:boolean}){
 const cars=useRef<T.InstancedMesh>(null),lights=useRef<T.InstancedMesh>(null);
 const material=useRef<T.MeshBasicMaterial>(null);
 const dummy=useMemo(()=>new T.Object3D(),[]),color=useMemo(()=>new T.Color(),[]),tmp=useMemo(()=>new T.Vector3(),[]),dir=useMemo(()=>new T.Vector3(),[]);
 const routes=useMemo(()=>tracks.map((r,i)=>i===4?new T.CatmullRomCurve3(r.map(v=>new T.Vector3(v[0],baseY+v[1]+.032,v[2])),false,'centripetal'):new T.LineCurve3(new T.Vector3(r[0][0],baseY+.032,r[0][2]),new T.Vector3(r[1][0],baseY+.032,r[1][2]))),[]);
 const rails=useMemo(()=>routes.map((r,i)=>new T.TubeGeometry(r,i===4?70:1,i===4?.012:.008,5,false)),[routes]);
 useEffect(()=>()=>rails.forEach(g=>g.dispose()),[rails]);
 const count=mobile?9:15;
 useFrame(({clock},dt)=>{
  if(!active(progress)||!cars.current||!lights.current)return;
  const energy=futureEnergy(progress.current*5);
  if(material.current)material.current.opacity=T.MathUtils.damp(material.current.opacity,(focus.current==='cities'?.95:.42)*energy,5,dt);
  for(let i=0;i<count;i++){
   const route=routes[i%routes.length],u=(clock.elapsedTime*(.065+(i%3)*.012)+i*.173)%1;
   route.getPointAt(u,tmp);route.getTangentAt(u,dir);
   dummy.position.copy(tmp);dummy.position.y+=.046;dummy.rotation.set(0,Math.atan2(dir.x,dir.z),0);dummy.scale.set(.052*energy,.041*energy,.135*energy);dummy.updateMatrix();cars.current.setMatrixAt(i,dummy.matrix);
   cars.current.setColorAt(i,color.set(i%3?'#435e96':'#a78ae8'));
   dummy.position.addScaledVector(dir,.051);dummy.position.y+=.024;dummy.scale.set(.045*energy,.013*energy,.024*energy);dummy.updateMatrix();lights.current.setMatrixAt(i,dummy.matrix);
   lights.current.setColorAt(i,color.set(i%3?'#77ecff':'#ffcb87').multiplyScalar(focus.current==='cities'?2.3:1.4));
  }
  for(const m of [cars.current,lights.current]){m.instanceMatrix.needsUpdate=true;if(m.instanceColor)m.instanceColor.needsUpdate=true;}
 });
 return <>
  {tracks.slice(0,4).map((r,i)=>{const a=r[0],b=r[1];return <mesh key={i} position={[(a[0]+b[0])/2,baseY+.004,(a[2]+b[2])/2]}><boxGeometry args={[Math.abs(a[0]-b[0])||.145,.009,Math.abs(a[2]-b[2])||.145]}/><meshBasicMaterial color="#081522"/></mesh>})}
  {rails.map((g,i)=><mesh key={i} geometry={g}><meshBasicMaterial color={i===4?'#c1a2ff':'#42d6e7'} transparent opacity={.6} toneMapped={false}/></mesh>)}
  <mesh geometry={rails[4]} scale={[1.014,1,1.014]}><meshBasicMaterial ref={material} color="#88f5ff" opacity={.4} transparent depthWrite={false} toneMapped={false}/></mesh>
  <instancedMesh ref={cars} args={[undefined,undefined,count]} frustumCulled={false}><boxGeometry/><meshStandardMaterial color="white" roughness={.3} metalness={.3}/></instancedMesh>
  <instancedMesh ref={lights} args={[undefined,undefined,count]} frustumCulled={false}><boxGeometry/><meshBasicMaterial color="white" toneMapped={false}/></instancedMesh>
 </>;
}
function SolarDistrict({progress,focus}:{progress:Progress;focus:FutureFocusRef}){
 const group=useRef<T.Group>(null),glow=useRef<T.MeshBasicMaterial>(null);const gold=useMemo(()=>new T.Color('#ffd28b'),[]),blue=useMemo(()=>new T.Color('#5fa8e4'),[]);
 useFrame((_,dt)=>{if(!group.current||!active(progress))return;const e=futureEnergy(progress.current*5);group.current.scale.setScalar(Math.max(.001,e));if(glow.current)glow.current.color.lerp(focus.current==='energy'?gold:blue,1-Math.exp(-dt*5));});
 return <group ref={group} position={[1.30,baseY+.015,1.29]}>
  <mesh><boxGeometry args={[.88,.045,.66]}/><meshStandardMaterial color="#244034" roughness={.9}/></mesh>
  {[-.24,.24].map(x=><group key={x} position={[x,.13,0]} rotation={[.44,0,0]}>
   <mesh><boxGeometry args={[.39,.025,.48]}/><meshStandardMaterial color="#172f65" metalness={.75} roughness={.22}/></mesh>
   {Array.from({length:3},(_,i)=><mesh key={i} position={[(i-1)*.115,.014,0]}><boxGeometry args={[.0015,.012,.46]}/><meshBasicMaterial color="#9fceff" toneMapped={false}/></mesh>)}
   {Array.from({length:5},(_,i)=><mesh key={i} position={[0,.014,(i-2)*.089]}><boxGeometry args={[.38,.012,.004]}/><meshBasicMaterial color="#74b6eb" toneMapped={false}/></mesh>)}
   <mesh position={[0,.015,0]}><boxGeometry args={[.39,.001,.006]}/><meshBasicMaterial ref={x>0?glow:undefined} color="#6caaff" toneMapped={false}/></mesh>
  </group>)}
  {[-.38,.38].map(x=><mesh key={x} position={[x,.06,.27]}><boxGeometry args={[.045,.10,.045]}/><meshBasicMaterial color="#ffca7a" toneMapped={false}/></mesh>)}
 </group>;
}
function Landscaping({progress}:{progress:Progress}){
 const group=useRef<T.InstancedMesh>(null),trunks=useRef<T.InstancedMesh>(null);
 const dummy=useMemo(()=>new T.Object3D(),[]);
 const locations=useMemo(()=>[[-1.77,.64],[-1.77,1.06],[-1.05,1.56],[-.38,1.56],[.32,1.56],[.59,1.56],[.50,.78],[.52,.15],[1.75,.66],[1.76,1.03],[1.75,1.55],[-.1,.80],[-.4,-1.43],[.47,-1.57]],[]);
 useFrame(()=>{if(!active(progress)||!group.current||!trunks.current)return;const a=futureEnergy(progress.current*5);locations.forEach(([x,z],i)=>{dummy.position.set(x,baseY+.052*a,z);dummy.scale.set(.015*a,.09*a,.015*a);dummy.updateMatrix();trunks.current!.setMatrixAt(i,dummy.matrix);dummy.position.y=baseY+.12*a;dummy.scale.set(.057*a,.07*a,.057*a);dummy.updateMatrix();group.current!.setMatrixAt(i,dummy.matrix);});trunks.current.instanceMatrix.needsUpdate=true;group.current.instanceMatrix.needsUpdate=true;});
 return <><instancedMesh ref={trunks} args={[undefined,undefined,locations.length]} frustumCulled={false}><boxGeometry/><meshStandardMaterial color="#3b6359"/></instancedMesh><instancedMesh ref={group} args={[undefined,undefined,locations.length]} frustumCulled={false}><icosahedronGeometry args={[1,1]}/><meshStandardMaterial color="#47a895" emissive="#16654d" emissiveIntensity={.37} roughness={.9}/></instancedMesh></>;
}
const beacons=[{id:'intelligence',point:[.02,baseY+3.14,-.28] as XYZ,color:'#c9a4ff'},{id:'cities',point:[-1.35,baseY+.42,1.10] as XYZ,color:'#65dfff'},{id:'energy',point:[1.30,baseY+.30,1.29] as XYZ,color:'#ffce8a'}] as const;
function Signals({progress,focus,mobile}:{progress:Progress;focus:FutureFocusRef;mobile:boolean}){
 const groups=useRef<(T.Group|null)[]>([]),material=useRef<T.MeshBasicMaterial[]>([]),aerials=useRef<T.InstancedMesh>(null);
 const dummy=useMemo(()=>new T.Object3D(),[]),color=useMemo(()=>new T.Color(),[]);
 const count=mobile?28:54;
 useFrame(({clock},dt)=>{
  if(!active(progress))return;const e=futureEnergy(progress.current*5),time=clock.elapsedTime;
  beacons.forEach((b,i)=>{const selected=focus.current===b.id,g=groups.current[i],m=material.current[i];if(g){const target=(selected?1:.48)*e;g.scale.setScalar(i===0?Math.max(.001,target):Math.max(.001,T.MathUtils.damp(g.scale.x,target,4,dt)));g.rotation.z=time*(i===1?-.36:.36);g.position.y=b.point[1]+.07*Math.sin(time*1.3+i);}if(m)m.opacity=T.MathUtils.damp(m.opacity,(selected?.88:.27)*e,5,dt);});
  if(!aerials.current)return;
  for(let i=0;i<count;i++){const theta=i*2.399963+time*.06,r=1.95+(i%7)*.09,phase=(time*.24+i*.113)%1;dummy.position.set(Math.cos(theta)*r,baseY+.1+phase*2.8,Math.sin(theta)*r);dummy.rotation.set(0,0,0);dummy.scale.setScalar(.012*e*Math.sin(Math.PI*phase)*(1+(i%3)*.33));dummy.updateMatrix();aerials.current.setMatrixAt(i,dummy.matrix);aerials.current.setColorAt(i,color.set(i%3===0?'#ffd49d':i%3===1?'#bbaaff':'#81d9ff').multiplyScalar(1.8));}
  aerials.current.instanceMatrix.needsUpdate=true;if(aerials.current.instanceColor)aerials.current.instanceColor.needsUpdate=true;
 });
 return <>
  {beacons.map((b,i)=><group key={b.id} ref={g=>{groups.current[i]=g}} position={b.point}>
   <mesh rotation={[-Math.PI/2,0,0]}><torusGeometry args={[i===0?.31:.25,.010,8,48,Math.PI*1.65]}/><meshBasicMaterial ref={m=>{if(m)material.current[i]=m}} color={b.color} transparent opacity={.8} toneMapped={false}/></mesh>
   <mesh rotation={[Math.PI/2,0,1.4]}><torusGeometry args={[i===0?.40:.34,.006,6,48,Math.PI*.85]}/><meshBasicMaterial color={b.color} transparent opacity={.45} toneMapped={false}/></mesh>
   <mesh><octahedronGeometry args={[i===0?.055:.035]}/><meshBasicMaterial color={b.color} toneMapped={false}/></mesh>
  </group>)}
  <instancedMesh ref={aerials} args={[undefined,undefined,count]} frustumCulled={false}><octahedronGeometry args={[1]}/><meshBasicMaterial color="white" toneMapped={false}/></instancedMesh>
 </>;
}
function CityStars({progress,mobile}:{progress:Progress;mobile:boolean}){
 const data=useMemo(()=>{const n=mobile?170:420,arr=new Float32Array(n*3),sizes=new Float32Array(n);let seed=774;const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};for(let i=0;i<n;i++){arr[i*3]=(rand()-.5)*7.8;arr[i*3+1]=(rand()-.5)*5.9;arr[i*3+2]=-1.0-rand()*2.5;sizes[i]=.6+rand()*1.8;}return {arr,sizes}},[mobile]);
 const uniforms=useMemo(()=>({time:{value:0},fade:{value:0},pointer:{value:new T.Vector2(99,99)},dpr:{value:1}}),[]);
 useFrame(({clock,gl})=>{if(!active(progress))return;uniforms.time.value=clock.elapsedTime;uniforms.fade.value=futureEnergy(progress.current*5);uniforms.dpr.value=gl.getPixelRatio();});
 useEffect(()=>{const move=(e:PointerEvent)=>uniforms.pointer.value.set((e.clientX/innerWidth-.71)*8,(.5-e.clientY/innerHeight)*6);const leave=()=>uniforms.pointer.value.set(99,99);window.addEventListener('pointermove',move);document.addEventListener('pointerleave',leave);return()=>{window.removeEventListener('pointermove',move);document.removeEventListener('pointerleave',leave)}},[uniforms]);
 return <points frustumCulled={false}><bufferGeometry><bufferAttribute attach="attributes-position" args={[data.arr,3]}/><bufferAttribute attach="attributes-size" args={[data.sizes,1]}/></bufferGeometry><shaderMaterial transparent depthWrite={false} blending={T.AdditiveBlending} toneMapped={false} uniforms={uniforms} vertexShader={`attribute float size;uniform float time;uniform vec2 pointer;uniform float dpr;varying float a;void main(){vec3 p=position;vec2 d=p.xy-pointer;p.xy+=d*.22*exp(-dot(d,d)*1.5);a=.35+.5*pow(sin(time*.6+p.x*4.+p.y*2.),2.);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);gl_PointSize=size*dpr;}`} fragmentShader={`uniform float fade;varying float a;void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;gl_FragColor=vec4(.61,.72,1.,(1.-smoothstep(.1,.5,d))*a*fade);}`}/></points>;
}

export default function FutureScene({progress,mobile,focus}:Props){
 const city=useRef<T.Group>(null),pointer=useRef(new T.Vector2());
 useEffect(()=>{const move=(e:PointerEvent)=>pointer.current.set((e.clientX/innerWidth-.5)*2,(e.clientY/innerHeight-.5)*2);const leave=()=>pointer.current.set(0,0);window.addEventListener('pointermove',move);document.addEventListener('pointerleave',leave);return()=>{window.removeEventListener('pointermove',move);document.removeEventListener('pointerleave',leave)}},[]);
 useFrame(({clock,size},dt)=>{if(!city.current||!active(progress))return;const aspect=size.width/Math.max(1,size.height);const fit=mobile?Math.min(.90,aspect*.92):Math.min(.93,aspect*.56);city.current.scale.setScalar(fit);city.current.position.y=mobile?.25:.32;const target=focus.current==='cities'?-.55:focus.current==='energy'?-.26:-.40;city.current.rotation.y=T.MathUtils.damp(city.current.rotation.y,target+pointer.current.x*.05+Math.sin(clock.elapsedTime*.27)*.045,3,dt);city.current.rotation.x=T.MathUtils.damp(city.current.rotation.x,.49+pointer.current.y*.038,3,dt);});
 return <>
  <CityStars progress={progress} mobile={mobile}/>
  <group ref={city} rotation={[.49,-.40,0]} position={[0,.32,0]} scale={.93}>
   <Foundation progress={progress}/><Towers progress={progress} focus={focus} mobile={mobile}/><SkyArchitecture progress={progress} focus={focus}/><Transit progress={progress} focus={focus} mobile={mobile}/><SolarDistrict progress={progress} focus={focus}/><Landscaping progress={progress}/><Signals progress={progress} focus={focus} mobile={mobile}/>
  </group>
 </>;
}
