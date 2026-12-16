'use client';
import {useFrame,useThree} from '@react-three/fiber';
import {Environment,Lightformer,RoundedBox,MeshReflectorMaterial} from '@react-three/drei';
import {useMemo,useRef} from 'react';
import * as T from 'three';

const vertex=`varying vec3 vP; void main(){vP=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`;
const fragment=`varying vec3 vP; uniform float time;
float field(vec3 p){return sin(p.x+sin(p.y*1.4))+sin(p.y+sin(p.z*1.3))+sin(p.z+sin(p.x*1.2));}
void main(){vec3 p=normalize(vP);float n=field(p*8.+vec3(time*.6,-time*.4,time*.2));float m=field(p*19.+n*2.);float veins=exp(-abs(m)*5.);float heat=.5+.5*sin(n*2.+time*.8);vec3 c=mix(vec3(.03,.35,1.6),vec3(2.4,.55,.06),heat);c+=veins*vec3(5.,6.,7.);c+=vec3(.35,.65,1.1);gl_FragColor=vec4(c,1.);}`;
export default function IndustrialGenesis({mobile}:{mobile:boolean}){
 const viewport=useThree(s=>s.viewport);
 const orbit=useRef<T.Group>(null),core=useRef<T.Mesh>(null),lines=useRef<T.LineSegments>(null);
 const uniforms=useMemo(()=>({time:{value:0}}),[]);
 const fragments=useMemo(()=>{let s=41;const r=()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296};return Array.from({length:mobile?22:44},(_,i)=>{const a=i*2.399963;const y=1-2*(i+.5)/(mobile?22:44);const q=Math.sqrt(1-y*y);const radius=1.65+r()*.75;return {p:new T.Vector3(Math.cos(a)*q*radius,y*radius,Math.sin(a)*q*radius*.65),rot:[r()*6,r()*6,r()*6] as [number,number,number],size:[.15+r()*.22,.18+r()*.4,.09+r()*.16] as [number,number,number]}})},[mobile]);
 const geometry=useMemo(()=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(new Float32Array(fragments.length*8*6),3));return g},[fragments]);
 useFrame(({clock})=>{if(!orbit.current?.parent?.visible)return;const t=clock.elapsedTime;uniforms.time.value=t;if(core.current)core.current.rotation.y=t*.22;orbit.current.rotation.y=t*.12;orbit.current.rotation.z=Math.sin(t*.2)*.08;const a=geometry.attributes.position as T.BufferAttribute;let k=0;fragments.forEach((f,i)=>{const child=orbit.current!.children[i];child.position.copy(f.p).multiplyScalar(1+.045*Math.sin(t+i));child.rotation.set(f.rot[0]+t*.09,f.rot[1]+t*.07,f.rot[2]);const end=child.position;let prev=new T.Vector3();for(let j=1;j<=8;j++){const u=j/8;const next=end.clone().multiplyScalar(u);next.x+=Math.sin(u*24+t*4+i)*.07*Math.sin(Math.PI*u);next.y+=Math.cos(u*18-t*3+i)*.06*Math.sin(Math.PI*u);a.setXYZ(k++,prev.x,prev.y,prev.z);a.setXYZ(k++,next.x,next.y,next.z);prev=next;}});a.needsUpdate=true;});
 return <>
 <group position={[mobile?0:viewport.width*.22,0,0]}>
 <Environment resolution={mobile?128:256}><Lightformer intensity={5} color="#b8eaff" position={[0,4,3]} scale={[5,2,1]}/><Lightformer intensity={4} color="#007dff" position={[4,0,1]} rotation={[0,Math.PI/2,0]} scale={[2,5,1]}/><Lightformer intensity={3} color="#ffad58" position={[-4,-1,1]} rotation={[0,-Math.PI/2,0]} scale={[2,4,1]}/></Environment>
 <pointLight color="#60cfff" intensity={65} distance={6}/>
 <mesh ref={core}><sphereGeometry args={[1.02,64,48]}/><shaderMaterial vertexShader={vertex} fragmentShader={fragment} uniforms={uniforms} toneMapped={false}/></mesh>
 {[1.07,1.15,1.24].map((r,i)=><mesh key={r} rotation={[i*.8,.5+i,.3]}><torusGeometry args={[r,.009,8,96]}/><meshBasicMaterial color={i===1?'#ffbd75':'#a9edff'} transparent opacity={.8}/></mesh>)}
 <group ref={orbit}>{fragments.map((f,i)=><group key={i} position={f.p} rotation={f.rot}><RoundedBox args={f.size} radius={.025} smoothness={2}><meshStandardMaterial color="#526678" metalness={.96} roughness={.22}/></RoundedBox><mesh position={[0,0,f.size[2]/2+.006]}><boxGeometry args={[f.size[0]*.75,.014,.008]}/><meshBasicMaterial color={i%5===0?new T.Color(3,1,.15):new T.Color(.1,1.6,3)} toneMapped={false}/></mesh></group>)}<lineSegments ref={lines} geometry={geometry} frustumCulled={false}><lineBasicMaterial color={new T.Color(0.4,1.8,3.5)} toneMapped={false} transparent opacity={.85} blending={T.AdditiveBlending} depthWrite={false}/></lineSegments></group>
 </group>
 <group position={[mobile?0:viewport.width*.22,0,-3.4]}>
 {[3.0,3.65,4.4,5.3].map((r,i)=><group key={r} position={[0,0,-i*.65]}>
 <mesh><torusGeometry args={[r,.18+i*.035,12,100]}/><meshStandardMaterial color="#243746" metalness={.85} roughness={.35}/></mesh>
 <mesh position={[0,0,.2]}><torusGeometry args={[r-.21,.018,8,100]}/><meshBasicMaterial color={i%2?"#ad6332":"#247eac"}/></mesh>
 {Array.from({length:mobile?12:24},(_,j)=>{const a=j*Math.PI*2/(mobile?12:24);return <group key={j} position={[Math.cos(a)*r,Math.sin(a)*r,.12]} rotation={[0,0,a]}><mesh><boxGeometry args={[.65,.22,.38]}/><meshStandardMaterial color="#354657" metalness={.8} roughness={.4}/></mesh><mesh position={[0,0,.21]}><boxGeometry args={[.38,.025,.02]}/><meshBasicMaterial color={j%4===0?"#ff9b43":"#267ba5"}/></mesh></group>})}</group>)}
 </group>
 <mesh position={[0,0,-9]}><planeGeometry args={[40,24]}/><meshStandardMaterial color="#101b26" roughness={.7} metalness={.4}/></mesh>
 <mesh position={[0,-2.65,0]} rotation={[-Math.PI/2,0,0]}><planeGeometry args={[40,40]}/>{mobile?<meshStandardMaterial color="#13232e" metalness={.75} roughness={.35}/>:<MeshReflectorMaterial resolution={512} blur={[180,70]} mixBlur={1} mixStrength={.75} roughness={.45} metalness={.7} color="#182632" mirror={.35}/>}</mesh>
 {Array.from({length:9},(_,i)=><mesh key={i} position={[(i-4)*1.6,-2.63,-2]}><boxGeometry args={[.025,.015,18]}/><meshBasicMaterial color={i%3===0?"#a65d2c":"#164c68"}/></mesh>)}
 <pointLight position={[-4,2,-2]} color="#168cff" intensity={45} distance={14}/>
 <pointLight position={[5,-1,-2]} color="#ff862d" intensity={55} distance={12}/>
 </>;
}
