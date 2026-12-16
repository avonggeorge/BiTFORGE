'use client';
import {useFrame} from '@react-three/fiber';
import {Environment,Lightformer,RoundedBox} from '@react-three/drei';
import {useMemo,useRef} from 'react';
import * as T from 'three';

const vertex=`varying vec3 vP; void main(){vP=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`;
const fragment=`varying vec3 vP;uniform float time;void main(){vec3 p=normalize(vP);float a=sin(p.x*22.+sin(p.y*17.+time)*3.+p.z*12.);float b=sin(p.z*31.+sin(p.x*14.-time)*4.);float f=pow(1.-abs(a*b),12.);vec3 c=mix(vec3(.015,.08,.2),vec3(.1,.7,1.),f);c+=pow(f,5.)*vec3(2.,1.3,.7);gl_FragColor=vec4(c,1.);}`;
export default function IndustrialGenesis({mobile}:{mobile:boolean}){
 const orbit=useRef<T.Group>(null),core=useRef<T.Mesh>(null),lines=useRef<T.LineSegments>(null);
 const uniforms=useMemo(()=>({time:{value:0}}),[]);
 const fragments=useMemo(()=>{let s=41;const r=()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296};return Array.from({length:mobile?28:52},(_,i)=>{const a=i*2.399963;const y=1-2*(i+.5)/(mobile?28:52);const q=Math.sqrt(1-y*y);const radius=1.65+r()*.55;return {p:new T.Vector3(Math.cos(a)*q*radius,y*radius,Math.sin(a)*q*radius*.65),rot:[r()*6,r()*6,r()*6] as [number,number,number],size:[.15+r()*.22,.18+r()*.4,.09+r()*.16] as [number,number,number]}})},[mobile]);
 const geometry=useMemo(()=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(new Float32Array(fragments.length*8*6),3));return g},[fragments]);
 useFrame(({clock})=>{if(!orbit.current?.parent?.visible)return;const t=clock.elapsedTime;uniforms.time.value=t;if(core.current)core.current.rotation.y=t*.22;orbit.current.rotation.y=t*.12;orbit.current.rotation.z=Math.sin(t*.2)*.08;const a=geometry.attributes.position as T.BufferAttribute;let k=0;fragments.forEach((f,i)=>{const child=orbit.current!.children[i];child.position.copy(f.p).multiplyScalar(1+.045*Math.sin(t+i));child.rotation.set(f.rot[0]+t*.09,f.rot[1]+t*.07,f.rot[2]);const end=child.position;let prev=new T.Vector3();for(let j=1;j<=8;j++){const u=j/8;const next=end.clone().multiplyScalar(u);next.x+=Math.sin(u*24+t*4+i)*.07*Math.sin(Math.PI*u);next.y+=Math.cos(u*18-t*3+i)*.06*Math.sin(Math.PI*u);a.setXYZ(k++,prev.x,prev.y,prev.z);a.setXYZ(k++,next.x,next.y,next.z);prev=next;}});a.needsUpdate=true;});
 return <>
 <Environment resolution={mobile?128:256}><Lightformer intensity={5} color="#b8eaff" position={[0,4,3]} scale={[5,2,1]}/><Lightformer intensity={4} color="#007dff" position={[4,0,1]} rotation={[0,Math.PI/2,0]} scale={[2,5,1]}/><Lightformer intensity={3} color="#ffad58" position={[-4,-1,1]} rotation={[0,-Math.PI/2,0]} scale={[2,4,1]}/></Environment>
 <pointLight color="#60cfff" intensity={22} distance={6}/>
 <mesh ref={core}><sphereGeometry args={[.57,48,32]}/><shaderMaterial vertexShader={vertex} fragmentShader={fragment} uniforms={uniforms}/></mesh>
 {[.61,.69,.78].map((r,i)=><mesh key={r} rotation={[i*.8,.5+i,.3]}><torusGeometry args={[r,.009,8,96]}/><meshBasicMaterial color={i===1?'#ffbd75':'#a9edff'} transparent opacity={.8}/></mesh>)}
 <group ref={orbit}>{fragments.map((f,i)=><group key={i} position={f.p} rotation={f.rot}><RoundedBox args={f.size} radius={.025} smoothness={2}><meshStandardMaterial color="#273746" metalness={.96} roughness={.22}/></RoundedBox><mesh position={[0,0,f.size[2]/2+.006]}><boxGeometry args={[f.size[0]*.75,.014,.008]}/><meshBasicMaterial color={i%5===0?'#ffb35a':'#50dfff'}/></mesh></group>)}<lineSegments ref={lines} geometry={geometry} frustumCulled={false}><lineBasicMaterial color="#69cfff" transparent opacity={.35} blending={T.AdditiveBlending} depthWrite={false}/></lineSegments></group>
 {[2.65,2.88,3.14].map((r,i)=><group key={r} position={[0,0,-1.8-i*.45]}><mesh><torusGeometry args={[r,.09,12,96]}/><meshStandardMaterial color="#182733" metalness={.9} roughness={.38}/></mesh>{Array.from({length:24},(_,j)=>{const a=j*Math.PI/12;return <mesh key={j} position={[Math.cos(a)*r,Math.sin(a)*r,.08]} rotation={[0,0,a]}><boxGeometry args={[.09,.19,.045]}/><meshBasicMaterial color={j%6===0?'#ff9b43':'#126e9b'}/></mesh>})}</group>)}
 <mesh position={[0,-2.35,0]} rotation={[-Math.PI/2,0,0]}><circleGeometry args={[4,64]}/><meshStandardMaterial color="#101c28" metalness={.92} roughness={.28}/></mesh>
 {[1.5,2.3,3.1].map(r=><mesh key={r} position={[0,-2.33,0]} rotation={[-Math.PI/2,0,0]}><torusGeometry args={[r,.014,8,96]}/><meshBasicMaterial color="#158bb9"/></mesh>)}
 </>;
}
