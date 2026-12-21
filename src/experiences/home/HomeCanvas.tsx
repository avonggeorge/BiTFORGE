'use client';
import {Bloom,EffectComposer} from '@react-three/postprocessing';
import {Canvas,useFrame} from '@react-three/fiber';
import {useMemo,useEffect,useRef} from 'react';
import type {MutableRefObject} from 'react';
import * as THREE from 'three';
import {makeTargets} from '@/three/particles/shapeTargets';
import CinematicObjects from './CinematicObjects';
import logo from '@/three/particles/logoPoints.json';
import {forgeAbsorption} from '@/three/studio/forgeChoreography';
import {revealParticleVeil} from '@/three/studio/revealChoreography';
import {ecosystemParticleVeil} from '@/three/studio/ecosystemChoreography';
import {futureParticleVeil} from '@/three/studio/futureChoreography';
import {invitationParticleVeil} from '@/three/studio/invitationChoreography';
import type {FutureFocusRef} from '@/three/studio/FutureScene';
import type {EcosystemModeRef} from '@/three/studio/EcosystemScene';
import type {RevealFocus} from '@/three/studio/RevealScene';
export type Progress=MutableRefObject<number>;
const vertex=`attribute vec3 target; attribute vec3 tint; attribute float size; varying vec3 vTint; uniform float blend; uniform float time; uniform vec2 pointer; uniform float pixelRatio; uniform float genesis; uniform float forgeAbsorb; void main(){vec3 p=mix(position,target,smoothstep(0.,1.,blend)); p+=.045*sin(p.yzx*3.+time*.65); vec2 delta=p.xy-pointer; p.xy+=delta*(.18+.10*genesis)*exp(-dot(delta,delta)*1.8); vec4 mv=modelViewMatrix*vec4(p,1.); gl_Position=projectionMatrix*mv; gl_PointSize=clamp(size*pixelRatio*19./max(1.,-mv.z),1.,9.)*mix(1.,.48,forgeAbsorb); vTint=mix(tint,mix(vec3(.22,.58,.95),vec3(.78,.9,1.),clamp(size/2.5,0.,1.)),genesis*.85);}`;
const fragment=`varying vec3 vTint; uniform float opacity; void main(){float d=length(gl_PointCoord-.5); if(d>.5)discard; float a=exp(-d*d*15.)*(1.-smoothstep(.35,.5,d)); gl_FragColor=vec4(vTint,a*opacity);}`;
function Particles({progress,count}:{progress:Progress,count:number}){
 const mesh=useRef<THREE.Points>(null);const last=useRef(-1);
 const data=useMemo(()=>makeTargets(count,logo),[count]);
 const geometry=useMemo(()=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(data.arrays[0],3));g.setAttribute('target',new THREE.BufferAttribute(data.arrays[1],3));g.setAttribute('tint',new THREE.BufferAttribute(data.colors,3));g.setAttribute('size',new THREE.BufferAttribute(data.sizes,1));return g},[data]);
 const material=useMemo(()=>new THREE.ShaderMaterial({vertexShader:vertex,fragmentShader:fragment,transparent:true,depthWrite:false,blending:THREE.NormalBlending,uniforms:{opacity:{value:.45},blend:{value:0},time:{value:0},pointer:{value:new THREE.Vector2(99,99)},pixelRatio:{value:1},genesis:{value:1},forgeAbsorb:{value:0}}}),[]);
 useEffect(()=>()=>geometry.dispose(),[geometry]);useEffect(()=>()=>material.dispose(),[material]);
 useFrame(({clock,gl,camera},dt)=>{const p=Math.max(0,Math.min(5,progress.current*5));const k=Math.min(4,Math.floor(p));if(last.current!==k){geometry.setAttribute('position',new THREE.BufferAttribute(data.arrays[k],3));geometry.setAttribute('target',new THREE.BufferAttribute(data.arrays[k+1],3));last.current=k;}const absorb=forgeAbsorption(p);const revealVeil=revealParticleVeil(p);const ecosystemVeil=ecosystemParticleVeil(p);const futureVeil=futureParticleVeil(p);const invitationVeil=invitationParticleVeil(p);material.uniforms.forgeAbsorb.value=Math.max(absorb,revealVeil*.58,ecosystemVeil*.58,futureVeil*.58,invitationVeil*.62);material.uniforms.blend.value=k===0?THREE.MathUtils.lerp(p-k,1,absorb*.82):p-k;const genesis=1-THREE.MathUtils.smoothstep(p,.35,.95);material.uniforms.genesis.value=genesis;material.uniforms.opacity.value=THREE.MathUtils.lerp(.15,.22+.48*Math.sin((p-k)*Math.PI),1-genesis)*(1-.974*absorb)*(1-.95*revealVeil)*(1-.965*ecosystemVeil)*(1-.98*futureVeil)*(1-.99*invitationVeil);material.uniforms.time.value=clock.elapsedTime;material.uniforms.pixelRatio.value=gl.getPixelRatio();if(mesh.current){const city=Math.max(0,1-Math.abs(p-4));mesh.current.rotation.x=THREE.MathUtils.damp(mesh.current.rotation.x,city*.55,4,dt);mesh.current.rotation.y=THREE.MathUtils.damp(mesh.current.rotation.y,Math.sin(clock.elapsedTime*.25)*.18*(1-Math.max(0,1-Math.abs(p-1))),4,dt);}camera.position.z=THREE.MathUtils.damp(camera.position.z,7.5+Math.sin(p)*.45,3,dt);});
 useEffect(()=>{const move=(e:PointerEvent)=>{material.uniforms.pointer.value.set((e.clientX/window.innerWidth-.5)*6,(.5-e.clientY/window.innerHeight)*5)};const leave=()=>material.uniforms.pointer.value.set(99,99);window.addEventListener('pointermove',move);document.addEventListener('pointerleave',leave);return()=>{window.removeEventListener('pointermove',move);document.removeEventListener('pointerleave',leave)}},[material]);
 return <points ref={mesh} geometry={geometry} material={material} frustumCulled={false}/>;
}
export default function HomeCanvas({progress,mobile,paused,revealFocus,ecosystemMode,futureFocus}:{progress:Progress,mobile:boolean,paused:boolean,revealFocus:RevealFocus,ecosystemMode:EcosystemModeRef;futureFocus:FutureFocusRef}){return <Canvas camera={{position:[0,0,7.5],fov:48}} dpr={[1,mobile?1:1.5]} frameloop={paused?'never':'always'} gl={{alpha:true,antialias:false,powerPreference:'high-performance'}} fallback={null}><Particles progress={progress} count={mobile?3500:12000}/><CinematicObjects progress={progress} mobile={mobile} revealFocus={revealFocus} ecosystemMode={ecosystemMode} futureFocus={futureFocus}/><EffectComposer multisampling={0}><Bloom intensity={mobile?.35:.5} luminanceThreshold={1.25} luminanceSmoothing={.35} mipmapBlur/></EffectComposer></Canvas>}
