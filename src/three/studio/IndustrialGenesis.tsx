'use client';
import {useFrame,useThree} from '@react-three/fiber';
import {Environment,Lightformer,RoundedBox,MeshReflectorMaterial} from '@react-three/drei';
import {useMemo,useRef} from 'react';
import * as T from 'three';

const vertex=`varying vec3 vP; void main(){vP=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`;
const fragment=`varying vec3 vP; uniform float time;
float hash(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453);}
float noise(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(hash(i),hash(i+vec3(1,0,0)),f.x),mix(hash(i+vec3(0,1,0)),hash(i+vec3(1,1,0)),f.x),f.y),mix(mix(hash(i+vec3(0,0,1)),hash(i+vec3(1,0,1)),f.x),mix(hash(i+vec3(0,1,1)),hash(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fbm(vec3 p){float v=0.,a=.5;for(int i=0;i<4;i++){v+=a*noise(p);p=p*2.07+vec3(7.2,3.1,1.7);a*=.5;}return v;}
void main(){vec3 p=normalize(vP);vec3 q=p*4.+vec3(0.,time*.22,0.);float n=fbm(q);float m=fbm(q*2.5+vec3(n*3.,n*2.,time*.12));float vein=exp(-abs(m-.48)*32.);float heat=smoothstep(.42,.72,n);vec3 c=mix(vec3(.008,.035,.12),vec3(.04,.42,.85),smoothstep(.18,.72,m));c=mix(c,vec3(.95,.23,.025),heat*.85);c+=vein*vec3(.65,1.15,1.65);float rim=pow(1.-abs(p.z),3.);c+=rim*vec3(.04,.25,.55);gl_FragColor=vec4(c,1.);}`;
export default function IndustrialGenesis({mobile}:{mobile:boolean}){
 const viewport=useThree(s=>s.viewport);
 const orbit=useRef<T.Group>(null),core=useRef<T.Mesh>(null),lines=useRef<T.LineSegments>(null);
 const uniforms=useMemo(()=>({time:{value:0}}),[]);
 const fragments=useMemo(()=>{let s=41;const r=()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296};return Array.from({length:mobile?14:30},(_,i)=>{const a=i*2.399963;const y=1-2*(i+.5)/(mobile?14:30);const q=Math.sqrt(1-y*y);const radius=1.65+r()*.75;return {p:new T.Vector3(Math.cos(a)*q*radius,y*radius,Math.sin(a)*q*radius*.65),rot:[r()*6,r()*6,r()*6] as [number,number,number],size:[.15+r()*.22,.18+r()*.4,.09+r()*.16] as [number,number,number]}})},[mobile]);
 const geometry=useMemo(()=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(new Float32Array(fragments.length*8*6),3));return g},[fragments]);
 useFrame(({clock})=>{if(!orbit.current?.parent?.visible)return;const t=clock.elapsedTime;uniforms.time.value=t;if(core.current)core.current.rotation.y=t*.22;orbit.current.rotation.y=t*.12;orbit.current.rotation.z=Math.sin(t*.2)*.08;const a=geometry.attributes.position as T.BufferAttribute;let k=0;fragments.forEach((f,i)=>{const child=orbit.current!.children[i];child.position.copy(f.p).multiplyScalar(1+.045*Math.sin(t+i));child.rotation.set(f.rot[0]+t*.09,f.rot[1]+t*.07,f.rot[2]);const end=child.position;let prev=new T.Vector3();for(let j=1;j<=8;j++){const u=j/8;const next=end.clone().multiplyScalar(u);next.x+=Math.sin(u*24+t*4+i)*.07*Math.sin(Math.PI*u);next.y+=Math.cos(u*18-t*3+i)*.06*Math.sin(Math.PI*u);a.setXYZ(k++,prev.x,prev.y,prev.z);a.setXYZ(k++,next.x,next.y,next.z);prev=next;}});a.needsUpdate=true;});
 return <>
 <group position={[mobile?0:viewport.width*.22,0,0]}>
 <Environment resolution={mobile?128:256}><Lightformer intensity={2} color="#b8eaff" position={[0,4,3]} scale={[5,2,1]}/><Lightformer intensity={2} color="#007dff" position={[4,0,1]} rotation={[0,Math.PI/2,0]} scale={[2,5,1]}/><Lightformer intensity={1.5} color="#ffad58" position={[-4,-1,1]} rotation={[0,-Math.PI/2,0]} scale={[2,4,1]}/></Environment>
 <pointLight color="#60cfff" intensity={18} distance={6}/>
 <mesh ref={core}><sphereGeometry args={[1.02,64,48]}/><shaderMaterial vertexShader={vertex} fragmentShader={fragment} uniforms={uniforms} toneMapped={false}/></mesh>
 {[1.07,1.15,1.24].map((r,i)=><mesh key={r} rotation={[i*.8,.5+i,.3]}><torusGeometry args={[r,.009,8,96]}/><meshBasicMaterial color={i===1?'#ffbd75':'#a9edff'} transparent opacity={.28}/></mesh>)}
 <group ref={orbit}>{fragments.map((f,i)=><group key={i} position={f.p} rotation={f.rot}><RoundedBox args={f.size} radius={.025} smoothness={2}><meshStandardMaterial color="#526678" metalness={.96} roughness={.22}/></RoundedBox>{!mobile&&<><RoundedBox args={[f.size[0]*.72,f.size[1]*.68,.035]} radius={.009} smoothness={2} position={[0,0,f.size[2]/2+.018]}><meshStandardMaterial color="#101b23" metalness={.8} roughness={.38}/></RoundedBox>{[0,1,2].map(j=><mesh key={j} position={[(j-1)*f.size[0]*.2,-f.size[1]*.1,f.size[2]/2+.04]}><boxGeometry args={[.012,f.size[1]*.32,.012]}/><meshStandardMaterial color="#9a7950" metalness={.9} roughness={.3}/></mesh>)}</>}<mesh position={[0,0,f.size[2]/2+.043]}><boxGeometry args={[f.size[0]*.75,.014,.008]}/><meshBasicMaterial color={i%5===0?new T.Color(1.5,.45,.06):new T.Color(.06,.65,1.4)} toneMapped={false}/></mesh></group>)}<lineSegments ref={lines} geometry={geometry} frustumCulled={false}><lineBasicMaterial color={new T.Color(0.18,.65,1.25)} toneMapped={false} transparent opacity={.55} blending={T.AdditiveBlending} depthWrite={false}/></lineSegments></group>
 </group>
 <group position={[mobile?0:viewport.width*.22,0,-3.4]}>
 {[3.0,3.65,4.4,5.3].map((r,i)=><group key={r} position={[0,0,-i*.65]}>
 <mesh><torusGeometry args={[r,.18+i*.035,12,100]}/><meshStandardMaterial color="#243746" metalness={.85} roughness={.35}/></mesh>
 <mesh position={[0,0,.2]}><torusGeometry args={[r-.21,.018,8,100]}/><meshBasicMaterial color={i%2?"#ad6332":"#247eac"}/></mesh>
 {Array.from({length:mobile?12:24},(_,j)=>{const a=j*Math.PI*2/(mobile?12:24);return <group key={j} position={[Math.cos(a)*r,Math.sin(a)*r,.12]} rotation={[0,0,a]}><mesh><boxGeometry args={[.65,.22,.38]}/><meshStandardMaterial color="#354657" metalness={.8} roughness={.4}/></mesh><mesh position={[0,0,.21]}><boxGeometry args={[.38,.025,.02]}/><meshBasicMaterial color={j%4===0?"#ff9b43":"#267ba5"}/></mesh></group>})}</group>)}
 </group>
 <mesh position={[0,0,-10]}><planeGeometry args={[60,40]}/><meshBasicMaterial color="#050a10"/></mesh>
 <mesh position={[0,-2.65,0]} rotation={[-Math.PI/2,0,0]}><planeGeometry args={[40,40]}/>{mobile?<meshStandardMaterial color="#13232e" metalness={.75} roughness={.35}/>:<MeshReflectorMaterial resolution={512} blur={[180,70]} mixBlur={1} mixStrength={.45} roughness={.45} metalness={.7} color="#080e15" mirror={.18}/>}</mesh>
 {Array.from({length:mobile?0:48},(_,i)=><mesh key={i} position={[(i%8-3.5)*2.4,-2.665,Math.floor(i/8)*2.8-9]}><boxGeometry args={[2.36,.025,2.76]}/><meshStandardMaterial color={i%3===0?"#111c25":"#0b131c"} metalness={.72} roughness={.48}/></mesh>)}
 <pointLight position={[-4,2,-2]} color="#168cff" intensity={12} distance={14}/>
 <pointLight position={[5,-1,-2]} color="#ff862d" intensity={15} distance={12}/>
 </>;
}
