'use client';

import { useFrame, useLoader, useThree } from '@react-three/fiber';
import { Suspense, useEffect, useMemo, useRef } from 'react';
import * as T from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import type { Progress } from '@/experiences/home/HomeCanvas';
import contours from './forgeContours.json';
import {
  FORGE_START, FORGE_LOCK, FORGE_END,
  forgeAssembly, forgeMaterialization, forgeEase, forgeIgnition,
  forgeIgnitionPosition,
} from './forgeChoreography';

type Segment = (typeof contours.pieces)[number];
type ForgingProps = { progress: Progress; mobile: boolean };
const UNIT = 4 / contours.width;
const HEIGHT = contours.height * UNIT;
const mix = T.MathUtils.lerp;

/** Round raster stair-steps into short quadratic edges, preserving sharp tips. */
function traceOutline(path: T.Path, points: T.Vector2[], rounding: number) {
  const corners = points.map((point, i) => {
    const previous = points[(i + points.length - 1) % points.length];
    const next = points[(i + 1) % points.length];
    const a = previous.clone().sub(point);
    const b = next.clone().sub(point);
    const lenA = a.length(), lenB = b.length();
    const dot = a.dot(b) / Math.max(.000001, lenA * lenB);
    const radius = Math.min(rounding, lenA * .42, lenB * .42) * (dot > .1 ? .28 : 1);
    return {
      point,
      enter: point.clone().addScaledVector(a, radius / Math.max(lenA, .000001)),
      exit: point.clone().addScaledVector(b, radius / Math.max(lenB, .000001)),
    };
  });
  path.moveTo(corners[0].exit.x, corners[0].exit.y);
  for (let j = 1; j <= corners.length; j++) {
    const { point, enter, exit } = corners[j % corners.length];
    path.lineTo(enter.x, enter.y);
    path.quadraticCurveTo(point.x, point.y, exit.x, exit.y);
  }
  path.closePath();
}

function buildPiece(segment: Segment, index: number, whole = false) {
  const [cx, cy] = segment.center;
  const x = (cx - contours.width / 2) * UNIT;
  const y = (contours.height / 2 - cy) * UNIT;
  const project = ([px, py]: number[]) => new T.Vector2((px - cx) * UNIT, (cy - py) * UNIT);
  const shape = new T.Shape();
  const ribbon = segment.kind === 'ribbon';
  const rounding = UNIT * (ribbon ? (whole ? 2.15 : .65) : (whole ? .85 : .45));
  traceOutline(shape, segment.rings[0].map(project), rounding);
  for (const ring of segment.rings.slice(1)) {
    const hole = new T.Path();
    traceOutline(hole, ring.map(project), rounding);
    shape.holes.push(hole);
  }

  const depth = ribbon ? .23 : .115;
  const bevel = ribbon ? .015 : .007;
  const geometry = new T.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelSize: bevel,
    bevelThickness: bevel * 1.2,
    bevelSegments: 3,
    steps: 1,
    curveSegments: 3,
  });
  geometry.translate(0, 0, -depth / 2);
  // UVs are based on the entire mark, not the local pivot. Both the fragmented
  // and seamless versions therefore retain the exact brand color placement.
  const positions = geometry.getAttribute('position');
  const uv = geometry.getAttribute('uv');
  for (const group of geometry.groups) {
    if (group.materialIndex !== 0) continue;
    for (let i = group.start; i < group.start + group.count; i++) {
      uv.setXY(i, (positions.getX(i) + x) / 4 + .5,
        (positions.getY(i) + y) / HEIGHT + .5);
    }
  }
  uv.needsUpdate = true;
  const angle = Math.atan2(y, x) + (index % 3 - 1) * .42;
  return {
    geometry, x, y, angle,
    radius: ribbon ? 1.24 : .98,
    z: index % 2 ? -.65 : .74,
    spin: (index % 2 ? -1 : 1) * (.85 + (index % 4) * .25),
    delay: ribbon ? index * .023 : .07 + (index - 6) * .012,
  };
}

/** Sparse 3D ambient stars; never the dense assembly cloud. */
function AmbientStars({ mobile }: { mobile: boolean }) {
  const ref = useRef<T.Points>(null);
  const count = mobile ? 85 : 190;
  const geometry = useMemo(() => {
    const g = new T.BufferGeometry();
    const positions = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    const colors = new Float32Array(count * 3);
    let seed = 931;
    const random = () => { seed = (Math.imul(seed,1664525)+1013904223)>>>0; return seed/4294967296; };
    const c = new T.Color();
    for (let i = 0; i < count; i++) {
      const a = random() * Math.PI * 2;
      const r = 1.8 + Math.sqrt(random()) * 2.15;
      positions[i*3] = Math.cos(a) * r;
      positions[i*3+1] = Math.sin(a) * r * .92;
      positions[i*3+2] = -1.15 - random() * 1.6;
      sizes[i] = .7 + random() ** 3 * 2.4;
      c.set(i % 7 === 0 ? '#9b89f7' : i % 11 === 0 ? '#d1b693' : '#80bfec');
      c.toArray(colors,i*3);
    }
    g.setAttribute('position', new T.BufferAttribute(positions,3));
    g.setAttribute('size', new T.BufferAttribute(sizes,1));
    g.setAttribute('tint', new T.BufferAttribute(colors,3));
    return g;
  },[count]);
  const material = useMemo(() => new T.ShaderMaterial({
    vertexShader: 'attribute float size; attribute vec3 tint; varying vec3 vTint; void main(){vTint=tint;vec4 mv=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*mv;gl_PointSize=clamp(size*9./max(1.,-mv.z),1.,3.);}',
    fragmentShader: 'varying vec3 vTint;void main(){float r=length(gl_PointCoord-.5);float a=1.-smoothstep(.10,.50,r);gl_FragColor=vec4(vTint,a*.48);}',
    transparent:true,depthWrite:false,blending:T.AdditiveBlending,
  }),[]);
  useEffect(()=>()=>{geometry.dispose();},[geometry]);
  useEffect(()=>()=>{material.dispose();},[material]);
  useFrame(({clock})=>{
    if(ref.current?.parent?.visible)ref.current.rotation.z=clock.elapsedTime*.012;
  });
  return <points ref={ref} geometry={geometry} material={material} frustumCulled={false}/>;
}

function OrbitAssembly({ progress }: { progress: Progress }) {
  const rotor = useRef<T.Group>(null);
  const glow = useRef<T.MeshBasicMaterial>(null);
  const ticks = useMemo(()=>{
    const values:number[]=[];
    for(let i=0;i<72;i++){
      const a=i*Math.PI/36;
      const r=2.48;
      const end=r+(i%6===0?.105:.043);
      values.push(Math.cos(a)*r,Math.sin(a)*r,0,Math.cos(a)*end,Math.sin(a)*end,0);
    }
    const g=new T.BufferGeometry();
    g.setAttribute('position',new T.Float32BufferAttribute(values,3));
    return g;
  },[]);
  useEffect(()=>()=>ticks.dispose(),[ticks]);
  useFrame(({clock})=>{
    const p=progress.current*5;
    if(p<FORGE_START||p>FORGE_END||!rotor.current)return;
    const ignition=forgeIgnition(p);
    rotor.current.rotation.z=clock.elapsedTime*.065;
    rotor.current.scale.setScalar(mix(1.14,1,forgeAssembly(p)));
    if(glow.current)glow.current.color.setRGB(.16+.45*ignition,.65+.65*ignition,1.15+.45*ignition);
  });
  return <group position={[0,0,-.55]} rotation={[.10,-.17,0]}>
    <mesh>
      <torusGeometry args={[2.35,.012,8,100]}/>
      <meshBasicMaterial color="#29435f" transparent opacity={.64}/>
    </mesh>
    <mesh>
      <torusGeometry args={[2.49,.005,5,100]}/>
      <meshBasicMaterial color="#567599" transparent opacity={.32}/>
    </mesh>
    <lineSegments geometry={ticks}><lineBasicMaterial color="#638eae" transparent opacity={.48}/></lineSegments>
    <group ref={rotor}>
      <mesh rotation={[0,0,.20]}>
        <torusGeometry args={[2.35,.022,8,68,Math.PI*.52]}/>
        <meshBasicMaterial ref={glow} color={new T.Color(.16,.65,1.15)} toneMapped={false}/>
      </mesh>
      <mesh rotation={[0,0,Math.PI+.20]}>
        <torusGeometry args={[2.35,.018,8,68,Math.PI*.35]}/>
        <meshBasicMaterial color={new T.Color(.65,.32,1.15)} toneMapped={false}/>
      </mesh>
      <mesh rotation={[0,0,2.04]}>
        <torusGeometry args={[2.49,.012,7,50,Math.PI*.27]}/>
        <meshBasicMaterial color="#b19470" transparent opacity={.75}/>
      </mesh>
      {[.20,.20+Math.PI*.52].map((a,i)=><mesh key={a} position={[Math.cos(a)*2.35,Math.sin(a)*2.35,0]}>
        <sphereGeometry args={[i===0?.036:.026,10,8]}/>
        <meshBasicMaterial color={new T.Color(.1,.80,1.6)} toneMapped={false}/>
      </mesh>)}
    </group>
  </group>;
}

function ForgeMark({ progress, mobile }: ForgingProps) {
  const texture = useLoader(T.TextureLoader, '/brand/forge-symbol.png');
  const gl = useThree(s=>s.gl);
  const pieces = useMemo(() => contours.pieces.map((part,i)=>buildPiece(part,i)), []);
  const whole = useMemo(() => contours.whole.map((part,i)=>buildPiece(part,i,true)), []);
  const meshes = useRef<(T.Mesh | null)[]>([]);
  const assemblyGroup = useRef<T.Group>(null);
  const fragmentsGroup = useRef<T.Group>(null);
  const solidGroup = useRef<T.Group>(null);
  const sparks = useRef<T.Points>(null);
  const sparkCount = mobile ? 24 : 52;
  const pulse = useMemo(()=>({position:{value:-.12},strength:{value:0}}),[]);
  const sparkGeometry = useMemo(() => {
    const g = new T.BufferGeometry();
    const attribute = new T.BufferAttribute(new Float32Array(sparkCount * 3), 3);
    attribute.setUsage(T.DynamicDrawUsage);
    g.setAttribute('position', attribute);
    return g;
  }, [sparkCount]);

  const materials = useMemo(() => {
    texture.colorSpace = T.SRGBColorSpace;
    texture.anisotropy = Math.min(4,gl.capabilities.getMaxAnisotropy());
    texture.needsUpdate = true;
    const face = new T.MeshPhysicalMaterial({
      map: texture, emissive: '#ffffff', emissiveIntensity: .23,
      metalness: .61, roughness: .29, clearcoat: .66, clearcoatRoughness: .22,
      envMapIntensity:.62,
    });
    // The geometric outline is authoritative. At the antialiased raster edge,
    // prefer nearby opaque brand color rather than the transparent white matte.
    face.onBeforeCompile = shader => {
      shader.uniforms.uForgePosition=pulse.position;
      shader.uniforms.uForgeStrength=pulse.strength;
      shader.fragmentShader=shader.fragmentShader.replace('#include <common>',`#include <common>
uniform float uForgePosition;
uniform float uForgeStrength;`)
        .replace('#include <map_fragment>',`
vec4 brand = texture2D(map, vMapUv);
vec3 forgeColor=brand.rgb;
if (brand.a < .96) {
  vec2 stepUV=vec2(${(1/contours.width).toFixed(8)},${(1/contours.height).toFixed(8)});
  vec4 a=texture2D(map,vMapUv+vec2(stepUV.x,0.));
  vec4 b=texture2D(map,vMapUv-vec2(stepUV.x,0.));
  vec4 c=texture2D(map,vMapUv+vec2(0.,stepUV.y));
  vec4 d=texture2D(map,vMapUv-vec2(0.,stepUV.y));
  vec4 weights=pow(vec4(a.a,b.a,c.a,d.a),vec4(5.));
  float total=dot(weights,vec4(1.));
  vec3 interior=(a.rgb*weights.x+b.rgb*weights.y+c.rgb*weights.z+d.rgb*weights.w)/max(total,.0001);
  forgeColor=mix(forgeColor,interior,(1.-smoothstep(.40,.96,brand.a))*step(.005,total));
}
diffuseColor.rgb *= forgeColor;`)
        .replace('#include <emissivemap_fragment>',`
totalEmissiveRadiance *= forgeColor;
float sweep=exp(-pow((vMapUv.x-uForgePosition)*12.,2.));
totalEmissiveRadiance += vec3(.12,.65,1.6)*sweep*uForgeStrength;`);
    };
    face.customProgramCacheKey=()=> 'forge-precision-face-v1';
    return [
      face,
      new T.MeshStandardMaterial({
        color: '#405c86', metalness: .76, roughness: .29,
        emissive: '#102d57', emissiveIntensity: .12, envMapIntensity:.78,
      }),
    ];
  }, [texture, gl, pulse]);

  // Reflection probe belongs only to these materials; never change
  // scene.environment, so the approved Genesis reactor is unaffected.
  useEffect(()=>{
    const generator=new T.PMREMGenerator(gl);
    const room=new RoomEnvironment();
    let target:T.WebGLRenderTarget|undefined;
    try{
      target=generator.fromScene(room,.075,.1,100,{size:128});
      for(const material of materials){material.envMap=target.texture; material.needsUpdate=true;}
    }finally{room.dispose();generator.dispose();}
    return ()=>{for(const material of materials){material.envMap=null;material.needsUpdate=true;}target?.dispose();};
  },[gl,materials]);

  useEffect(() => () => { pieces.forEach(piece => piece.geometry.dispose()); }, [pieces]);
  useEffect(() => () => { whole.forEach(piece => piece.geometry.dispose()); }, [whole]);
  useEffect(() => () => materials.forEach(material => material.dispose()), [materials]);
  useEffect(() => () => sparkGeometry.dispose(), [sparkGeometry]);

  useFrame(({ clock }) => {
    const p = progress.current * 5;
    if (!assemblyGroup.current || p<FORGE_START || p>FORGE_END) return;
    const t = clock.elapsedTime;
    const formed=forgeMaterialization(p);
    const assembled=forgeAssembly(p);
    const locked=p>=FORGE_LOCK;
    const settled=forgeEase(p,FORGE_LOCK,1.06);
    const ignition=forgeIgnition(p);
    if(fragmentsGroup.current)fragmentsGroup.current.visible=!locked && formed>.001;
    if(solidGroup.current)solidGroup.current.visible=locked;
    if(!locked)pieces.forEach((piece, i) => {
      const mesh = meshes.current[i];
      if (!mesh) return;
      const joined = forgeEase(assembled, piece.delay, Math.min(1, piece.delay + .79));
      const apart = 1 - joined;
      // Contract the orbit before the mechanical lock; all fragment transforms
      // are exact functions of scroll progress, including on reverse.
      const spread=piece.radius*apart*(.84+.16*formed);
      mesh.position.set(piece.x+Math.cos(piece.angle)*spread,
        piece.y+Math.sin(piece.angle)*spread,piece.z*apart);
      mesh.rotation.set(piece.spin*.58*apart,piece.spin*apart,piece.spin*.36*apart);
      mesh.scale.setScalar(mix(.12,1,formed)*mix(.80,1,joined));
    });
    // Show an edge during the hold, but never turn the mark unreadably away.
    assemblyGroup.current.rotation.set(
      .055*settled+Math.sin(t*.43)*.085*settled,
      -.06+settled*(-.14+Math.sin(t*.36)*.16),
      Math.sin(t*.30)*.018*settled,
    );
    assemblyGroup.current.position.y=Math.sin(t*.45)*.045*settled;
    materials[0].emissiveIntensity=.24+.12*settled+.28*ignition;
    materials[1].emissiveIntensity=.10+.20*ignition;
    pulse.position.value=forgeIgnitionPosition(p);
    pulse.strength.value=ignition*1.35;

    // Restrained embers are pulled toward the joins and disappear at lock.
    // A second short pulse follows the ignition wave across the solid face.
    if (sparks.current) {
      const a = sparkGeometry.getAttribute('position') as T.BufferAttribute;
      const assembleSpark=formed*(1-assembled);
      const strength=Math.max(assembleSpark*.56,ignition*.63);
      sparks.current.visible=strength>.015;
      if(sparks.current.visible){
        for (let i = 0; i < sparkCount; i++) {
          const source = pieces[i % pieces.length];
          const phase = (t*(.5+(i%5)*.04)+i*.6180339)%1;
          const angle=i*2.399963;
          const radius=(1-phase)*(.19+.65*(1-assembled));
          const x=locked ? (pulse.position.value-.5)*4 : source.x;
          a.setXYZ(i,x+Math.cos(angle)*radius,source.y+Math.sin(angle)*radius,.17+.30*phase);
        }
        a.needsUpdate=true;
      }
      (sparks.current.material as T.PointsMaterial).opacity=strength;
    }
  });

  return <group>
    <AmbientStars mobile={mobile}/>
    <OrbitAssembly progress={progress}/>
    <group ref={assemblyGroup}>
      <pointLight color="#a0d9ff" intensity={6} distance={6} position={[0,3,3]}/>
      <pointLight color="#b28dff" intensity={4} distance={5} position={[2,-1,-1]}/>
      <group ref={fragmentsGroup} visible={false}>
        {pieces.map((piece,i)=><mesh key={i} ref={mesh=>{meshes.current[i]=mesh;}}
          geometry={piece.geometry} material={materials} position={[piece.x,piece.y,0]}/>)}
      </group>
      <group ref={solidGroup} visible={false}>
        {whole.map((piece,i)=><mesh key={i} geometry={piece.geometry} material={materials}
          position={[piece.x,piece.y,0]}/>)}
      </group>
      <points ref={sparks} geometry={sparkGeometry} frustumCulled={false} visible={false}>
        <pointsMaterial color={new T.Color(1.3,.62,.28)} size={mobile?.023:.018}
          transparent opacity={0} depthWrite={false} toneMapped={false}/>
      </points>
    </group>
  </group>;
}

export default function ForgingScene(props: ForgingProps) {
  return <Suspense fallback={null}><ForgeMark {...props}/></Suspense>;
}
