"use client";
import {Canvas,useFrame} from '@react-three/fiber';
import {Component,useMemo,useRef,type ReactNode} from 'react';
import * as THREE from 'three';
class Boundary extends Component<{children:ReactNode},{failed:boolean}>{state={failed:false};static getDerivedStateFromError(){return {failed:true}}render(){return this.state.failed?null:this.props.children}}
function World({stage}:{stage:number}){
 const group=useRef<THREE.Group>(null); const cloud=useRef<THREE.Points>(null);
 const points=useMemo(()=>{const a=new Float32Array(3600*3);let seed=42;const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);for(let i=0;i<3600;i++){const t=rand()*Math.PI*2,r=1+rand()*4;a[i*3]=Math.cos(t)*r;a[i*3+1]=(rand()-.5)*6;a[i*3+2]=Math.sin(t)*r}return a},[]);
 const buildings=useMemo(()=>Array.from({length:81},(_,i)=>({x:(i%9-4)*.65,z:(Math.floor(i/9)-4)*.65,h:.25+((i*37)%19)/8})),[]);
 useFrame(({pointer},dt)=>{if(group.current){group.current.rotation.y+=Math.min(dt,.05)*.13;group.current.rotation.x=THREE.MathUtils.lerp(group.current.rotation.x,pointer.y*.12,.04)}if(cloud.current)cloud.current.rotation.y-=Math.min(dt,.05)*.06});
 return <><ambientLight intensity={1.2}/><pointLight position={[3,4,5]} color="#00bfff" intensity={35}/><pointLight position={[-4,0,2]} color="#a020f0" intensity={25}/><points ref={cloud}><bufferGeometry><bufferAttribute attach="attributes-position" args={[points,3]}/></bufferGeometry><pointsMaterial color={stage%2?'#b86aff':'#40eaff'} size={.045} transparent opacity={.8} depthWrite={false} blending={THREE.AdditiveBlending}/></points><group ref={group}>
 {stage===0&&Array.from({length:5},(_,i)=><mesh key={i} rotation={[i*.55,.4,i*.3]}><torusGeometry args={[1.2+i*.32,.018,8,100]}/><meshBasicMaterial color={i%2?'#a020f0':'#00eaff'}/></mesh>)}
 {stage===1&&Array.from({length:4},(_,i)=><mesh key={i} rotation={[i*.5,0,i*.8]}><torusGeometry args={[2+i*.22,.012,8,96]}/><meshBasicMaterial color={i%2?'#a020f0':'#00a8ff'}/></mesh>)}
 {stage===2&&<mesh><icosahedronGeometry args={[2,2]}/><meshStandardMaterial color="#0866ff" emissive="#3500aa" emissiveIntensity={.6} wireframe/></mesh>}
 {stage===3&&<><mesh><icosahedronGeometry args={[.65,1]}/><meshStandardMaterial color="#00a8ff" emissive="#0066ff" emissiveIntensity={2}/></mesh>{Array.from({length:6},(_,i)=>{const t=i*Math.PI/3;return <group key={i} rotation={[0,0,t]}><mesh position={[1.25,0,0]} rotation={[0,0,Math.PI/2]}><cylinderGeometry args={[.018,.018,2.5,8]}/><meshBasicMaterial color="#00eaff"/></mesh><mesh position={[2.5,0,0]}><octahedronGeometry args={[.35]}/><meshStandardMaterial color={i%2?'#a020f0':'#00a8ff'} emissive={i%2?'#a020f0':'#0066ff'} emissiveIntensity={1.5}/></mesh></group>})}</>}
 {stage===4&&<group rotation={[.45,0,0]} position={[0,-1,0]}>{buildings.map((b,i)=><mesh key={i} position={[b.x,b.h/2,b.z]}><boxGeometry args={[.45,b.h,.45]}/><meshStandardMaterial color={i%3?'#123e80':'#6424a8'} emissive={i%3?'#004a9a':'#8a16c9'} emissiveIntensity={.65}/></mesh>)}<gridHelper args={[7,18,'#00eaff','#155c9a']}/></group>}
 </group></>;
}
export default function HomeWorld({stage}:{stage:number}){return <Boundary><Canvas dpr={[1,1.4]} camera={{position:[0,0,8],fov:52}} gl={{antialias:true,alpha:true,powerPreference:'low-power'}}><World stage={stage}/></Canvas></Boundary>}
