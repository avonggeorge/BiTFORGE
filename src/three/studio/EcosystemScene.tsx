'use client';
import {useFrame,useLoader,useThree} from '@react-three/fiber';
import {useEffect,useMemo,useRef,type MutableRefObject} from 'react';
import * as T from 'three';
import type {Progress} from '@/experiences/home/HomeCanvas';
import {ECOSYSTEM_START,ECOSYSTEM_END,ecosystemFormation,ecosystemLinks,ecosystemOrbit,type EcosystemView} from './ecosystemChoreography';

export type EcosystemModeRef=MutableRefObject<EcosystemView>;
type Props={progress:Progress;mobile:boolean;view:EcosystemModeRef};
const R=1.95,TAU=Math.PI*2;
const inScene=(p:number)=>p>=ECOSYSTEM_START&&p<=ECOSYSTEM_END;
const abuja={name:'Abuja',lat:9.08,lon:7.49};
// Schematic routes, not live commercial network or satellite coverage.
const hubs=[
  {name:'Lagos',lat:6.45,lon:3.39},{name:'Accra',lat:5.60,lon:-.19},
  {name:'Dakar',lat:14.69,lon:-17.44},{name:'Nairobi',lat:-1.29,lon:36.82},
  {name:'Johannesburg',lat:-26.20,lon:28.05},{name:'Cairo',lat:30.04,lon:31.24},
  {name:'London',lat:51.51,lon:-.13},{name:'Dubai',lat:25.20,lon:55.27},
  {name:'Mumbai',lat:19.07,lon:72.88},{name:'Singapore',lat:1.35,lon:103.82},
  {name:'New York',lat:40.71,lon:-74.00},{name:'São Paulo',lat:-23.55,lon:-46.63},
];
function direction(lat:number,lon:number){
  const a=T.MathUtils.degToRad(lat),b=T.MathUtils.degToRad(lon);
  return new T.Vector3(Math.cos(a)*Math.cos(b),Math.sin(a),-Math.cos(a)*Math.sin(b));
}
const origin=direction(abuja.lat,abuja.lon);
const frontYaw=-Math.PI/2-T.MathUtils.degToRad(10);
const frontPitch=T.MathUtils.degToRad(9);

const globeVertex=`
varying vec2 vUv;varying vec3 vNormal;varying vec3 vView;varying vec3 vLocal;
void main(){vUv=uv;vLocal=normalize(position);vNormal=normalize(normalMatrix*normal);vec4 mv=modelViewMatrix*vec4(position,1.);vView=normalize(-mv.xyz);gl_Position=projectionMatrix*mv;}
`;
const globeFragment=`
uniform sampler2D earthMask;uniform float time;uniform float formation;
varying vec2 vUv;varying vec3 vNormal;varying vec3 vView;varying vec3 vLocal;
void main(){
 vec3 m=texture2D(earthMask,vUv).rgb;
 vec3 n=normalize(vNormal),v=normalize(vView);
 float facing=max(0.,dot(n,v));
 float light=.37+.63*max(0.,dot(n,normalize(vec3(-.45,.65,.65))));
 float rim=pow(1.-facing,3.);
 vec2 cell=fract(vUv*vec2(238.,119.))-.5;
 float d=length(cell),aa=max(.028,fwidth(d)*.68);
 float dots=1.-smoothstep(.20-aa,.20+aa,d);
 vec2 grid=abs(fract(vUv*vec2(24.,12.))-.5);
 float meridian=smoothstep(.482,.5,grid.x)*.10+smoothstep(.482,.5,grid.y)*.12;
 vec3 ocean=vec3(.002,.009,.025)+light*vec3(.003,.014,.038);
 ocean+=meridian*vec3(.025,.115,.19)+rim*vec3(.012,.06,.13);
 vec3 continent=vec3(.011,.062,.087)+light*vec3(.013,.044,.050);
 continent+=dots*(.44+.56*light)*vec3(.06,.89,.71);
 continent+=m.b*vec3(.025,.31,.35);
 float scan=.5+.5*sin(vLocal.y*11.-time*1.15);
 continent+=dots*scan*.10*vec3(.14,.65,1.);
 vec3 c=mix(ocean,continent,m.r);
 c=mix(c,vec3(.23,.32,.075)+dots*vec3(.95,.91,.16)+m.b*vec3(.7,.65,.1),m.g*.93);
 float reveal=smoothstep(-1.10,-.84,formation*2.8-vLocal.y-1.8);
 c=mix(ocean*.65,c,.25+.75*reveal);
 c+=rim*vec3(.011,.075,.155);
 gl_FragColor=vec4(c,1.);
}`;
const atmosphereFrag=`
varying vec3 vNormal;varying vec3 vView;void main(){float f=abs(dot(normalize(vNormal),normalize(vView)));float a=pow(1.-f,3.7);gl_FragColor=vec4(vec3(.05,.49,1.12),a*.24);}
`;

function Globe({progress,mobile}:{progress:Progress;mobile:boolean}){
  const texture=useLoader(T.TextureLoader,'/models/ecosystem/earth-mask.png');
  useEffect(()=>{texture.colorSpace=T.NoColorSpace;texture.wrapS=T.RepeatWrapping;texture.wrapT=T.ClampToEdgeWrapping;texture.anisotropy=4;texture.needsUpdate=true;},[texture]);
  const uniforms=useMemo(()=>({earthMask:{value:texture},time:{value:0},formation:{value:0}}),[texture]);
  useFrame(({clock})=>{const p=progress.current*5;if(!inScene(p))return;uniforms.time.value=clock.elapsedTime;uniforms.formation.value=ecosystemFormation(p);});
  return <>
    <mesh>
      <sphereGeometry args={[R,mobile?64:96,mobile?40:64]}/>
      <shaderMaterial uniforms={uniforms} vertexShader={globeVertex} fragmentShader={globeFragment} toneMapped={false}/>
    </mesh>
    <mesh scale={1.018}>
      <sphereGeometry args={[R,mobile?48:72,40]}/>
      <shaderMaterial vertexShader={globeVertex} fragmentShader={atmosphereFrag} transparent depthWrite={false} blending={T.AdditiveBlending} side={T.FrontSide} toneMapped={false}/>
    </mesh>
    <mesh scale={1.048} renderOrder={-1}>
      <sphereGeometry args={[R,48,32]}/>
      <shaderMaterial vertexShader={globeVertex} fragmentShader={atmosphereFrag} transparent depthWrite={false} blending={T.AdditiveBlending} side={T.BackSide} toneMapped={false}/>
    </mesh>
  </>;
}

/** A great-circle route with a raised arc. All geometry is generated once. */
class AirRoute extends T.Curve<T.Vector3>{
  theta:number;sinTheta:number;
  constructor(readonly from:T.Vector3,readonly to:T.Vector3,readonly altitude:number){super();this.theta=Math.acos(T.MathUtils.clamp(from.dot(to),-1,1));this.sinTheta=Math.sin(this.theta);}
  getPoint(t:number,target=new T.Vector3()){
    if(this.sinTheta<.00001)target.copy(this.from).lerp(this.to,t).normalize();
    else target.copy(this.from).multiplyScalar(Math.sin((1-t)*this.theta)/this.sinTheta).addScaledVector(this.to,Math.sin(t*this.theta)/this.sinTheta).normalize();
    return target.multiplyScalar(R+.036+Math.pow(Math.max(0,Math.sin(Math.PI*t)),.72)*this.altitude);
  }
}
function NetworkPaths({progress,mobile}:{progress:Progress;mobile:boolean}){
  const data=useMemo(()=>hubs.map((hub,i)=>{
    const end=direction(hub.lat,hub.lon),distance=Math.acos(T.MathUtils.clamp(origin.dot(end),-1,1));
    const curve=new AirRoute(origin,end,Math.max(.13,Math.min(.65,.10+distance*.31)));
    const segments=mobile?40:64;
    const tube=new T.TubeGeometry(curve,segments,i<6?.008:.010,5,false);
    const hue=new T.Color(i<6?'#5cf7ae':i%2?'#4ec8ff':'#83aaff');
    return {curve,tube,end,hue,segments,material:new T.MeshBasicMaterial({color:hue.clone().multiplyScalar(1.08),toneMapped:false,transparent:true,opacity:0,depthWrite:false,blending:T.AdditiveBlending})};
  }),[mobile]);
  const pulses=useRef<T.InstancedMesh>(null),nodes=useRef<T.InstancedMesh>(null);
  const dummy=useMemo(()=>new T.Object3D(),[]),point=useMemo(()=>new T.Vector3(),[]),tint=useMemo(()=>new T.Color(),[]);
  const per=mobile?1:2;
  useEffect(()=>()=>data.forEach(d=>{d.tube.dispose();d.material.dispose()}),[data]);
  useFrame(({clock})=>{
    const p=progress.current*5;if(!inScene(p))return;const time=clock.elapsedTime;
    for(let i=0;i<data.length;i++){
      const d=data[i],a=ecosystemLinks(p,i),total=d.tube.index!.count;
      d.tube.setDrawRange(0,Math.floor(total*a/30)*30);
      d.material.opacity=.66*a+.22*a*Math.sin(time*1.1+i);
      if(nodes.current){
        dummy.position.copy(d.end).multiplyScalar(R+.065);dummy.scale.setScalar(.027*a*(1+.20*Math.sin(time*2+i)));dummy.rotation.set(0,0,0);dummy.updateMatrix();nodes.current.setMatrixAt(i,dummy.matrix);nodes.current.setColorAt(i,tint.copy(d.hue).multiplyScalar(2.4));
      }
      if(pulses.current)for(let j=0;j<per;j++){
        const t=(time*(.23+i*.004)+j/per+i*.159)%1;
        d.curve.getPoint(t,point);dummy.position.copy(point);
        dummy.scale.setScalar(t<a-.02?(.018+.014*Math.sin(Math.PI*t))*(i<6?.82:1):0);dummy.rotation.set(0,0,0);dummy.updateMatrix();
        const k=i*per+j;pulses.current.setMatrixAt(k,dummy.matrix);pulses.current.setColorAt(k,tint.copy(d.hue).multiplyScalar(3.2));
      }
    }
    for(const m of [pulses.current,nodes.current])if(m){m.instanceMatrix.needsUpdate=true;if(m.instanceColor)m.instanceColor.needsUpdate=true;}
  });
  return <>
    {data.map(({tube,material},i)=><mesh key={i} geometry={tube} material={material}/>)}
    <instancedMesh ref={nodes} args={[undefined,undefined,data.length]} frustumCulled={false}><sphereGeometry args={[1,10,8]}/><meshBasicMaterial toneMapped={false} color="#ffffff"/></instancedMesh>
    <instancedMesh ref={pulses} args={[undefined,undefined,data.length*per]} frustumCulled={false}><sphereGeometry args={[1,10,8]}/><meshBasicMaterial toneMapped={false} color="#ffffff"/></instancedMesh>
  </>;
}
/** Only Abuja receives a textual marker; the other routes are deliberately schematic. */
function AbujaBeacon({progress,globe}:{progress:Progress;globe:MutableRefObject<T.Group|null>}){
  const beacon=useRef<T.Group>(null),rings=useRef<T.Group>(null),label=useRef<T.Sprite>(null);
  const world=useMemo(()=>new T.Vector3(),[]),center=useMemo(()=>new T.Vector3(),[]),normal=useMemo(()=>new T.Vector3(),[]),view=useMemo(()=>new T.Vector3(),[]);
  const local=useMemo(()=>origin.clone().multiplyScalar(R+.055),[]);
  const q=useMemo(()=>new T.Quaternion().setFromUnitVectors(new T.Vector3(0,0,1),origin),[]);
  const texture=useMemo(()=>{
    const canvas=document.createElement('canvas');canvas.width=250;canvas.height=100;
    const ctx=canvas.getContext('2d')!;
    ctx.clearRect(0,0,250,100);
    ctx.fillStyle='rgba(3,14,25,.92)';ctx.strokeStyle='rgba(113,232,218,.72)';ctx.lineWidth=2;
    ctx.beginPath();ctx.roundRect(3,7,244,87,9);ctx.fill();ctx.stroke();
    ctx.fillStyle='#ffe2a5';ctx.beginPath();ctx.arc(24,32,5,0,TAU);ctx.fill();
    ctx.fillStyle='#ebfaff';ctx.font='650 30px system-ui,sans-serif';ctx.fillText('ABUJA',41,45);
    ctx.fillStyle='#95d8d7';ctx.font='500 22px system-ui,sans-serif';ctx.fillText('NIGERIA',41,75);
    const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;return map;
  },[]);
  useEffect(()=>()=>texture.dispose(),[texture]);
  useFrame(({clock,camera})=>{
    const p=progress.current*5;if(!beacon.current||!inScene(p))return;
    const a=ecosystemLinks(p,0),t=clock.elapsedTime;
    beacon.current.scale.setScalar(Math.max(.001,a));
    if(rings.current)rings.current.scale.setScalar(1+.24*Math.sin(t*2.15));
    if(label.current&&globe.current){
      globe.current.getWorldPosition(center);beacon.current.getWorldPosition(world);
      normal.subVectors(world,center).normalize();view.subVectors(camera.position,world).normalize();
      label.current.visible=normal.dot(view)>.27&&a>.85;
    }
  });
  return <group ref={beacon} position={local}>
    <group quaternion={q}>
      <mesh><sphereGeometry args={[.052,16,12]}/><meshBasicMaterial color={new T.Color(2.3,1.7,.7)} toneMapped={false}/></mesh>
      <group ref={rings}>
        {[.096,.155].map((r,i)=><mesh key={r} position={[0,0,.025+i*.007]}><torusGeometry args={[r,.009,6,40]}/><meshBasicMaterial color="#ffe0a3" transparent opacity={i?.45:.95} toneMapped={false}/></mesh>)}
      </group>
      <mesh position={[0,0,.10]} rotation={[Math.PI/2,0,0]}><cylinderGeometry args={[.008,.008,.16,8]}/><meshBasicMaterial color="#ffdb8e" toneMapped={false}/></mesh>
    </group>
    <sprite ref={label} renderOrder={11} position={origin.clone().multiplyScalar(.22).add(new T.Vector3(0,.30,0))} scale={[.73,.292,1]} center={new T.Vector2(.02,.5)}>
      <spriteMaterial map={texture} transparent depthWrite={false} depthTest={false} toneMapped={false}/>
    </sprite>
  </group>;
}

function Satellite({index,progress}:{index:number;progress:Progress}){
  const root=useRef<T.Group>(null);
  const tilt=index===0?.47:-.53;
  const frame=useMemo(()=>new T.Quaternion().setFromEuler(new T.Euler(tilt,index===0?.22:-.43,index===0?.22:-.55)),[index,tilt]);
  const pos=useMemo(()=>new T.Vector3(),[]);
  useFrame(({clock})=>{
    const p=progress.current*5;if(!inScene(p)||!root.current)return;
    const a=ecosystemOrbit(p);
    const t=clock.elapsedTime*(index?.17:.13)+(index?3.3:.8);
    pos.set(Math.cos(t)*(R+.66),Math.sin(t)*(R+.66),0).applyQuaternion(frame);
    root.current.position.copy(pos);root.current.rotation.set(.34,.6*Math.sin(t),t+.2);root.current.scale.setScalar(a*(index?.88:1));
  });
  return <group ref={root}>
    <mesh><boxGeometry args={[.18,.25,.19]}/><meshStandardMaterial color="#829db7" metalness={.64} roughness={.34}/></mesh>
    <mesh position={[0,.155,0]}><boxGeometry args={[.14,.07,.14]}/><meshStandardMaterial color="#c6c7b5" metalness={.48} roughness={.3}/></mesh>
    {[-1,1].map(side=><group key={side} position={[side*.27,0,0]}>
      <mesh><boxGeometry args={[.34,.19,.035]}/><meshStandardMaterial color="#112f64" emissive="#2875c9" emissiveIntensity={.35} metalness={.35} roughness={.42}/></mesh>
      {[-.102,-.034,.034,.102].map(x=><mesh key={x} position={[x,0,.021]}><boxGeometry args={[.008,.175,.006]}/><meshBasicMaterial color="#75d4f8" toneMapped={false}/></mesh>)}
      <mesh position={[0,0,.022]}><boxGeometry args={[.33,.008,.006]}/><meshBasicMaterial color="#75d4f8" toneMapped={false}/></mesh>
    </group>)}
    <mesh position={[0,-.17,.045]} rotation={[1.3,0,0]}><coneGeometry args={[.10,.09,16,1,true]}/><meshStandardMaterial color="#bfd9e4" metalness={.6} roughness={.28} side={T.DoubleSide}/></mesh>
    <mesh position={[0,.03,.111]}><sphereGeometry args={[.027,10,8]}/><meshBasicMaterial color="#93ffce" toneMapped={false}/></mesh>
  </group>;
}

function OrbitSystem({progress,mobile}:{progress:Progress;mobile:boolean}){
  const group=useRef<T.Group>(null),ticks=useRef<T.InstancedMesh>(null);
  const marks=useMemo(()=>Array.from({length:mobile?40:72},(_,i)=>{
    const a=i*TAU/(mobile?40:72),r=R+.42;return {p:new T.Vector3(Math.cos(a)*r,Math.sin(a)*r,-.53),angle:a,large:i%6===0};
  }),[mobile]);
  useEffect(()=>{const obj=new T.Object3D();for(let i=0;i<marks.length;i++){const m=marks[i];obj.position.copy(m.p);obj.scale.set(m.large?.075:.035,.010,.016);obj.rotation.z=m.angle;obj.updateMatrix();ticks.current?.setMatrixAt(i,obj.matrix);}if(ticks.current)ticks.current.instanceMatrix.needsUpdate=true;},[marks]);
  useFrame(()=>{const p=progress.current*5;if(!group.current||!inScene(p))return;group.current.visible=ecosystemOrbit(p)>.005;group.current.scale.setScalar(.86+.14*ecosystemOrbit(p));});
  return <group ref={group}>
    <mesh position={[0,0,-.54]}><torusGeometry args={[R+.38,.009,5,128,Math.PI*1.78]}/><meshBasicMaterial color="#407db8" transparent opacity={.55} toneMapped={false}/></mesh>
    <mesh rotation={[.47,.22,.22]}><torusGeometry args={[R+.66,.009,5,128,TAU]}/><meshBasicMaterial color="#61c3eb" transparent opacity={.40} toneMapped={false} depthWrite={false}/></mesh>
    <mesh rotation={[-.53,-.43,-.55]}><torusGeometry args={[R+.66,.008,5,128,TAU]}/><meshBasicMaterial color="#42a796" transparent opacity={.36} toneMapped={false} depthWrite={false}/></mesh>
    <mesh position={[0,0,-.45]} rotation={[0,0,2.05]}><torusGeometry args={[R+.48,.017,6,70,Math.PI*.34]}/><meshBasicMaterial color="#50e5e6" toneMapped={false}/></mesh>
    <mesh position={[0,0,-.45]} rotation={[0,0,-.65]}><torusGeometry args={[R+.49,.014,6,70,Math.PI*.37]}/><meshBasicMaterial color="#5588df" toneMapped={false}/></mesh>
    <instancedMesh ref={ticks} args={[undefined,undefined,marks.length]} frustumCulled={false}><boxGeometry/><meshBasicMaterial color="#77b9dd" transparent opacity={.56} toneMapped={false}/></instancedMesh>
    <Satellite index={0} progress={progress}/><Satellite index={1} progress={progress}/>
  </group>;
}

function Stars({progress,mobile,pointer}:{progress:Progress;mobile:boolean;pointer:MutableRefObject<T.Vector2>}){
  const count=mobile?220:650;
  const geometry=useMemo(()=>{
    let seed=113;const rnd=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
    const p=new Float32Array(count*3),sizes=new Float32Array(count),tints=new Float32Array(count*3),c=new T.Color();
    for(let i=0;i<count;i++){
      const angle=rnd()*TAU,r=.8+Math.sqrt(rnd())*4.2;p[i*3]=Math.cos(angle)*r*1.2;p[i*3+1]=Math.sin(angle)*r*.9;p[i*3+2]=-1.2-rnd()*3.6;
      sizes[i]=.65+rnd()**3*2.55;c.set(i%8===0?'#a4f8db':i%13===0?'#ffd2a4':i%3===0?'#b3dfff':'#4b98ca');c.toArray(tints,i*3);
    }
    const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(p,3));g.setAttribute('size',new T.BufferAttribute(sizes,1));g.setAttribute('tint',new T.BufferAttribute(tints,3));return g;
  },[count]);
  const u=useMemo(()=>({time:{value:0},dpr:{value:1},pointer:{value:new T.Vector2(99,99)},amount:{value:0}}),[]);
  useEffect(()=>()=>geometry.dispose(),[geometry]);
  useFrame(({clock,gl})=>{const p=progress.current*5;if(!inScene(p))return;u.time.value=clock.elapsedTime;u.dpr.value=gl.getPixelRatio();u.pointer.value.set(pointer.current.x*4,pointer.current.y*3);u.amount.value=ecosystemFormation(p);});
  return <points geometry={geometry} frustumCulled={false}>
    <shaderMaterial transparent depthWrite={false} blending={T.AdditiveBlending} toneMapped={false} uniforms={u}
      vertexShader={`attribute float size;attribute vec3 tint;uniform float time;uniform float dpr;uniform vec2 pointer;uniform float amount;varying vec3 c;varying float a;void main(){vec3 p=position;vec2 delta=p.xy-pointer;p.xy+=delta*.27*exp(-dot(delta,delta)*.6);p.xy+=vec2(sin(time*.19+p.y),cos(time*.16+p.x))*.10;vec4 mv=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;gl_PointSize=clamp(size*dpr*16./max(1.,-mv.z),1.,5.);c=tint;a=(.32+.31*(.5+.5*sin(time*.9+p.x*2.3+p.y)))*amount;}`}
      fragmentShader={`varying vec3 c;varying float a;void main(){float r=length(gl_PointCoord-.5);gl_FragColor=vec4(c*1.3,exp(-r*r*15.)*(1.-smoothstep(.30,.5,r))*a);}`}/>
  </points>;
}

export default function EcosystemScene({progress,mobile,view}:Props){
  const globe=useRef<T.Group>(null),assembly=useRef<T.Group>(null),pointer=useRef(new T.Vector2());
  const viewport=useThree(s=>s.viewport);
  const yaw=useRef(frontYaw),pitch=useRef(frontPitch);
  const fit=mobile?Math.min(.99,viewport.width*.93/(5.9*.82)):Math.min(1.17,viewport.width*.49/6.2,viewport.height*.87/5.6);
  useEffect(()=>{
    if(mobile)return;
    const move=(e:PointerEvent)=>{if(!inScene(progress.current*5)||e.pointerType==='touch')return;pointer.current.set(T.MathUtils.clamp((e.clientX-window.innerWidth*.29)/(window.innerWidth*.30),-1,1),T.MathUtils.clamp((window.innerHeight*.54-e.clientY)/(window.innerHeight*.48),-1,1));};
    const reset=()=>pointer.current.set(0,0);window.addEventListener('pointermove',move);document.addEventListener('pointerleave',reset);
    return()=>{window.removeEventListener('pointermove',move);document.removeEventListener('pointerleave',reset);reset();};
  },[progress,mobile]);
  useFrame(({clock},dt)=>{
    const p=progress.current*5;if(!inScene(p)||!globe.current||!assembly.current)return;
    const a=ecosystemFormation(p),t=clock.elapsedTime;
    assembly.current.scale.setScalar(.38+.62*a);
    const px=mobile?0:pointer.current.x,py=mobile?0:pointer.current.y;
    if(view.current==='world')yaw.current-=Math.min(dt,.05)*.25;
    else {
      const target=frontYaw+Math.sin(t*.38)*.17+px*.20;
      const diff=Math.atan2(Math.sin(target-yaw.current),Math.cos(target-yaw.current));
      yaw.current+=diff*(1-Math.exp(-4*Math.min(dt,.1)));
    }
    pitch.current=T.MathUtils.damp(pitch.current,frontPitch-py*.09,4,dt);
    globe.current.rotation.set(pitch.current,yaw.current,.015,'XYZ');
    assembly.current.rotation.z=.026*Math.sin(t*.35);
  },-3);
  return <group>
    <Stars progress={progress} mobile={mobile} pointer={pointer}/>
    <group scale={fit}>
      <group ref={assembly}>
        <group ref={globe} rotation={[frontPitch,frontYaw,.015]}>
          <Globe progress={progress} mobile={mobile}/>
          <NetworkPaths progress={progress} mobile={mobile}/>
          <AbujaBeacon progress={progress} globe={globe}/>
        </group>
        <OrbitSystem progress={progress} mobile={mobile}/>
      </group>
    </group>
  </group>;
}
