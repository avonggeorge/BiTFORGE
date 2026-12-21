'use client';
import {useFrame,useLoader,useThree} from '@react-three/fiber';
import {useEffect,useMemo,useRef} from 'react';
import * as T from 'three';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import type {Progress} from '@/experiences/home/HomeCanvas';
import {INVITATION_START,invitationVisibility,invitationConvergence,invitationVortex,invitationLogo,invitationIgnition} from './invitationChoreography';
import {INVITATION_PALETTE,LOGO_Z,makeInvitationLogo,makeFilament,makeVortexParticles,invitationFrame,randomSource} from './invitationGeometry';

type Props={progress:Progress;mobile:boolean};

const PARTICLE_VERTEX=`
attribute vec3 aOrbit;attribute vec3 aTint;attribute float aSize;attribute float aSeed;
uniform float uTime;uniform float uMorph;uniform float uPower;uniform float uDpr;uniform vec2 uPointer;
varying vec3 vTint;varying float vAlpha;
void main(){
 float r=aOrbit.x+sin(uTime*.48+aSeed*8.)*.045;
 float theta=aOrbit.y-uTime*(.12+.033/r)+sin(uTime*.32+aSeed*9.)*.038;
 vec3 target=vec3(cos(theta)*r,sin(theta)*r*.74,-.25+aOrbit.z+sin(theta*2.+aSeed*4.)*.15);
 vec3 p=mix(position,target,uMorph);
 // Small spiral eddies are strongest during the city-to-vortex convergence.
 float stir=sin(uMorph*3.14159265)*.44;
 p+=vec3(cos(theta*2.),sin(theta*2.),sin(theta+aSeed*9.))*stir;
 vec2 d=p.xy-uPointer;p.xy+=d*.36*exp(-dot(d,d)*2.7)*uMorph;
 vec4 mv=modelViewMatrix*vec4(p,1.);
 gl_Position=projectionMatrix*mv;
 gl_PointSize=clamp(aSize*uDpr*8.5/max(1.,-mv.z),1.,5.5);
 vTint=aTint;vAlpha=(.37+.53*pow(.5+.5*sin(uTime*(.8+aSeed*.6)+aSeed*28.),2.))*uPower;
}`;
const PARTICLE_FRAGMENT=`
varying vec3 vTint;varying float vAlpha;
void main(){float r=length(gl_PointCoord-.5);if(r>.5)discard;float a=exp(-r*r*10.)*(1.-smoothstep(.24,.5,r));gl_FragColor=vec4(vTint*1.8,a*vAlpha);}
`;
const QUAD_VERTEX=`
varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
`;
const RIBBON_FRAGMENT=`
varying vec2 vUv;uniform vec3 uTint;uniform vec3 uAccent;uniform float uPower;uniform float uTime;uniform float uSoft;uniform float uPhase;
void main(){
 float across=abs(vUv.y-.5)*2.;
 float edge=pow(max(0.,1.-across),mix(1.4,2.6,uSoft));
 float taper=sin(vUv.x*3.14159265);
 float flow=.55+.45*pow(.5+.5*sin(vUv.x*17.-uTime*1.8+uPhase),3.);
 vec3 col=mix(uTint,uAccent,smoothstep(.15,.88,vUv.x))*(.85+flow*.75);
 float alpha=uPower*edge*taper*(.58+.42*flow)*mix(.89,.23,uSoft);
 gl_FragColor=vec4(col,alpha);
}`;
const HALO_FRAGMENT=`
varying vec2 vUv;uniform float uPower;
void main(){
 vec2 p=(vUv-.5)*2.;float r=length(p);
 // Direction-based colour weights remain continuous across the entire halo.
 vec2 dir=p/max(r,.0001);
 float rim=exp(-pow((r-.72)*6.2,2.));float outside=exp(-pow((r-.79)*3.3,2.));
 float edge=1.-smoothstep(.88,1.,r);float hole=smoothstep(.24,.45,r);
 vec3 cyan=vec3(.025,.39,.72),purple=vec3(.34,.09,.64),gold=vec3(.65,.28,.075);
 float violet=.5+.5*dot(dir,normalize(vec2(.85,.53)));
 float warm=pow(max(0.,dot(dir,normalize(vec2(.52,-.85)))),7.)*.6;
 vec3 c=mix(mix(cyan,purple,violet),gold,warm);
 gl_FragColor=vec4(c,(rim*.21+outside*.07)*edge*hole*uPower);
}`;
const STAR_VERTEX=`
attribute vec3 aTint;attribute float aSeed;attribute float aSize;
uniform float uTime;uniform float uPower;uniform float uDpr;uniform vec2 uPointer;
varying vec3 vTint;varying float vAlpha;
void main(){
 vec3 p=position;p.x+=sin(uTime*.22+aSeed*14.)*.04;p.y+=cos(uTime*.19+aSeed*19.)*.04;
 vec2 d=p.xy-uPointer;p.xy+=d*.50*exp(-dot(d,d)*1.35);
 vec4 mv=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;
 gl_PointSize=clamp(aSize*uDpr*8./max(1.,-mv.z),1.,3.8);
 vTint=aTint;vAlpha=uPower*(.28+.65*pow(.5+.5*sin(uTime*.71+aSeed*33.),3.));
}`;
const STAR_FRAGMENT=`
varying vec3 vTint;varying float vAlpha;void main(){float r=length(gl_PointCoord-.5);if(r>.5)discard;float a=exp(-r*r*12.)*(1.-smoothstep(.18,.5,r));gl_FragColor=vec4(vTint*1.5,a*vAlpha);}
`;
function ambientStars(count:number){
 const rand=randomSource(38083),positions=new Float32Array(count*3),tints=new Float32Array(count*3),sizes=new Float32Array(count),seeds=new Float32Array(count),color=new T.Color();
 for(let i=0;i<count;i++){
  const a=rand()*Math.PI*2,r=2.7+Math.sqrt(rand())*2.65;
  positions.set([Math.cos(a)*r,Math.sin(a)*r*.72,-1.05-rand()*1.4],i*3);
  color.set(INVITATION_PALETTE[i%11===0?4:i%4]).toArray(tints,i*3);sizes[i]=.7+Math.pow(rand(),3)*1.7;seeds[i]=rand();
 }
 const g=new T.BufferGeometry();
 g.setAttribute('position',new T.BufferAttribute(positions,3));g.setAttribute('aTint',new T.BufferAttribute(tints,3));g.setAttribute('aSize',new T.BufferAttribute(sizes,1));g.setAttribute('aSeed',new T.BufferAttribute(seeds,1));return g;
}
function additiveMaterial(vertexShader:string,fragmentShader:string,uniforms:Record<string,T.IUniform>){
 return new T.ShaderMaterial({vertexShader,fragmentShader,uniforms,transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide,toneMapped:false});
}
export default function InvitationScene({progress,mobile}:Props){
 const stage=useRef<T.Group>(null),rotor=useRef<T.Group>(null),mark=useRef<T.Group>(null);
 const cursor=useRef({x:0,y:0,active:false});
 const gl=useThree(s=>s.gl);
 const texture=useLoader(T.TextureLoader,'/brand/forge-symbol.png');
 const logoGeometry=useMemo(()=>makeInvitationLogo(),[]);
 const geometry=useMemo(()=>makeVortexParticles(mobile?2300:6200),[mobile]);
 const stars=useMemo(()=>ambientStars(mobile?102:260),[mobile]);
 const resources=useMemo(()=>{
  const pointUniforms={uTime:{value:0},uMorph:{value:0},uPower:{value:0},uDpr:{value:1},uPointer:{value:new T.Vector2(99,99)}};
  const starUniforms={uTime:{value:0},uPower:{value:0},uDpr:{value:1},uPointer:{value:new T.Vector2(99,99)}};
  const particles=additiveMaterial(PARTICLE_VERTEX,PARTICLE_FRAGMENT,pointUniforms);
  const backgroundStars=additiveMaterial(STAR_VERTEX,STAR_FRAGMENT,starUniforms);
  const halo=additiveMaterial(QUAD_VERTEX,HALO_FRAGMENT,{uPower:{value:0}});
  const filaments=Array.from({length:5},(_,arm)=>[true,false].map(soft=>{
   const tint=new T.Color(INVITATION_PALETTE[arm]).multiplyScalar(soft?1.08:1.5);
   const accent=new T.Color(INVITATION_PALETTE[arm===4?5:(arm+1)%4]).multiplyScalar(soft?1.04:1.45);
   return {geometry:makeFilament(arm,soft,mobile?72:120),material:additiveMaterial(QUAD_VERTEX,RIBBON_FRAGMENT,{uTint:{value:tint},uAccent:{value:accent},uPower:{value:0},uTime:{value:0},uSoft:{value:soft?1:0},uPhase:{value:arm*1.2}})};
  })).flat();
  return {particles,backgroundStars,halo,filaments};
 },[mobile]);
 const materials=useMemo(()=>{
  texture.colorSpace=T.SRGBColorSpace;texture.anisotropy=Math.min(4,gl.capabilities.getMaxAnisotropy());texture.needsUpdate=true;
  const face=new T.MeshPhysicalMaterial({map:texture,emissiveMap:texture,emissive:'#ffffff',emissiveIntensity:.48,metalness:.43,roughness:.30,clearcoat:.72,clearcoatRoughness:.21,envMapIntensity:.57});
  // Keep the geometric silhouette authoritative at antialiased texture edges.
  face.onBeforeCompile=shader=>{
   shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',`
#ifdef USE_MAP
 vec4 brand=texture2D(map,vMapUv);
 vec3 rgb=brand.rgb;
 if(brand.a<.96){
  vec2 s=vec2(1./158.,1./130.);
  vec4 a=texture2D(map,vMapUv+vec2(s.x,0.)),b=texture2D(map,vMapUv-vec2(s.x,0.)),c=texture2D(map,vMapUv+vec2(0.,s.y)),d=texture2D(map,vMapUv-vec2(0.,s.y));
  vec4 w=pow(vec4(a.a,b.a,c.a,d.a),vec4(5.));float sum=dot(w,vec4(1.));
  rgb=mix(rgb,(a.rgb*w.x+b.rgb*w.y+c.rgb*w.z+d.rgb*w.w)/max(sum,.0001),(1.-smoothstep(.40,.96,brand.a))*step(.005,sum));
 }
 diffuseColor.rgb*=rgb;
#endif
`);
  };
  face.customProgramCacheKey=()=> 'infinite-forge-face-v1';
  const rim=new T.MeshStandardMaterial({color:'#415f87',emissive:'#17385f',emissiveIntensity:.22,metalness:.78,roughness:.27,envMapIntensity:.80});
  return [face,rim] as const;
 },[gl,texture]);
 const logoMaterials=useMemo(()=>[...materials],[materials]);
 const scratch=useMemo(()=>({ray:new T.Raycaster(),ndc:new T.Vector2(),plane:new T.Plane(new T.Vector3(0,0,1),0),hit:new T.Vector3(),pointer:new T.Vector2(99,99)}),[]);
 useEffect(()=>{
  // A private, low-resolution reflection probe for the mark only.
  const generator=new T.PMREMGenerator(gl),room=new RoomEnvironment();let target:T.WebGLRenderTarget|undefined;
  try{target=generator.fromScene(room,.075,.1,100,{size:128});for(const m of materials){m.envMap=target.texture;m.needsUpdate=true;}}
  finally{room.dispose();generator.dispose();}
  return ()=>{for(const m of materials){m.envMap=null;m.needsUpdate=true;}target?.dispose();};
 },[gl,materials]);
 useEffect(()=>{
  const move=(e:PointerEvent)=>{cursor.current={x:e.clientX,y:e.clientY,active:e.pointerType!=='touch'};};
  const leave=()=>{cursor.current.active=false;};
  window.addEventListener('pointermove',move,{passive:true});document.addEventListener('pointerleave',leave);
  return ()=>{window.removeEventListener('pointermove',move);document.removeEventListener('pointerleave',leave);};
 },[]);
 useEffect(()=>()=>{geometry.dispose();stars.dispose();},[geometry,stars]);
 useEffect(()=>()=>{logoGeometry.forEach(g=>g.dispose());},[logoGeometry]);
 useEffect(()=>()=>{materials.forEach(m=>m.dispose());},[materials]);
 useEffect(()=>()=>{resources.particles.dispose();resources.backgroundStars.dispose();resources.halo.dispose();resources.filaments.forEach(f=>{f.geometry.dispose();f.material.dispose();});},[resources]);
 useFrame(({clock,size,camera},dt)=>{
  const p=progress.current*5;if(p<INVITATION_START||!stage.current||!rotor.current||!mark.current)return;
  const time=clock.elapsedTime,visible=invitationVisibility(p),morph=invitationConvergence(p),power=invitationVortex(p),logo=invitationLogo(p),ignition=invitationIgnition(p);
  const frame=invitationFrame(size.width,size.height,mobile);
  stage.current.scale.setScalar(T.MathUtils.lerp(.87,frame.scale,morph));
  stage.current.position.y=T.MathUtils.lerp(mobile?.10:0,frame.y,morph);
  stage.current.updateWorldMatrix(true,false);
  let px=0,py=0;
  if(cursor.current.active&&!mobile){
   const rect=gl.domElement.getBoundingClientRect();
   if(rect.width>0&&rect.height>0){
    scratch.ndc.set(2*(cursor.current.x-rect.left)/rect.width-1,1-2*(cursor.current.y-rect.top)/rect.height);
    scratch.ray.setFromCamera(scratch.ndc,camera);
    if(scratch.ray.ray.intersectPlane(scratch.plane,scratch.hit)){stage.current.worldToLocal(scratch.hit);px=scratch.hit.x;py=scratch.hit.y;scratch.pointer.set(px,py);}
    else scratch.pointer.set(99,99);
   }
  }else scratch.pointer.set(99,99);
  const dpr=gl.getPixelRatio();
  const po=resources.particles.uniforms;po.uTime.value=time;po.uMorph.value=morph;po.uPower.value=visible*(.88+.12*ignition);po.uDpr.value=dpr;po.uPointer.value.copy(scratch.pointer);
  const st=resources.backgroundStars.uniforms;st.uTime.value=time;st.uPower.value=power;st.uDpr.value=dpr;st.uPointer.value.copy(scratch.pointer);
  resources.halo.uniforms.uPower.value=power*(.86+.14*ignition);
  rotor.current.rotation.z=Math.sin(time*.19)*.07;
  resources.filaments.forEach(f=>{f.material.uniforms.uTime.value=time;f.material.uniforms.uPower.value=power*(.72+.28*ignition);});
  mark.current.visible=logo>.003;
  mark.current.scale.setScalar(Math.max(.001,T.MathUtils.lerp(.38,1,logo)));
  mark.current.position.set(0,Math.sin(time*.62)*.028*logo,T.MathUtils.lerp(-.42,LOGO_Z,logo));
  const tx=T.MathUtils.clamp(py,-2.5,2.5)*.028,ty=T.MathUtils.clamp(px,-4,4)*.035;
  mark.current.rotation.x=T.MathUtils.damp(mark.current.rotation.x,.10+tx+Math.sin(time*.5)*.045,5,dt);
  mark.current.rotation.y=T.MathUtils.damp(mark.current.rotation.y,T.MathUtils.lerp(-.70,-.10,logo)+ty+Math.sin(time*.38)*.075,5,dt);
  mark.current.rotation.z=Math.sin(time*.35)*.014;
  materials[0].emissiveIntensity=.28+.22*ignition;
 });
 return <group ref={stage}>
  <mesh position={[0,0,-1.03]} material={resources.halo} renderOrder={-3}><planeGeometry args={[7.5,5.65]}/></mesh>
  <points geometry={stars} material={resources.backgroundStars} frustumCulled={false} renderOrder={-2}/>
  <group ref={rotor}>{resources.filaments.map((f,i)=><mesh key={i} geometry={f.geometry} material={f.material} renderOrder={-1}/>)}</group>
  <points geometry={geometry} material={resources.particles} frustumCulled={false}/>
  <group ref={mark} visible={false} position={[0,0,LOGO_Z]} rotation={[.1,-.7,0]}>
   {logoGeometry.map((g,i)=><mesh key={i} geometry={g} material={logoMaterials}/>)}
  </group>
 </group>;
}
