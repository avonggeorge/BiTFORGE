import * as T from 'three';
import contours from './forgeContours.json';

export const PORTAL_RADIUS=3.10;
export const PORTAL_FLATTEN=.74;
export const LOGO_WIDTH=2.68;
export const LOGO_HEIGHT=LOGO_WIDTH*contours.height/contours.width;
export const LOGO_Z=.32;
export const INVITATION_PALETTE=['#52d9ff','#477dff','#a77dff','#e2a1ff','#ffc281','#d2f6ff'] as const;
const TAU=Math.PI*2;
export function randomSource(seed:number){
 let state=seed>>>0;
 return ()=>{state=(Math.imul(state,1664525)+1013904223)>>>0;return state/4294967296;};
}
function roundedPath(path:T.Path,points:T.Vector2[],rounding:number){
 const edges=points.map((p,i)=>{
  const a=points[(i+points.length-1)%points.length].clone().sub(p),b=points[(i+1)%points.length].clone().sub(p);
  const al=a.length(),bl=b.length();
  const r=Math.min(rounding,al*.42,bl*.42)*(a.dot(b)/Math.max(.00001,al*bl)>.1?.28:1);
  return {p,enter:p.clone().addScaledVector(a,r/Math.max(al,.00001)),exit:p.clone().addScaledVector(b,r/Math.max(bl,.00001))};
 });
 path.moveTo(edges[0].exit.x,edges[0].exit.y);
 for(let i=1;i<=edges.length;i++){const e=edges[i%edges.length];path.lineTo(e.enter.x,e.enter.y);path.quadraticCurveTo(e.p.x,e.p.y,e.exit.x,e.exit.y);}
 path.closePath();
}
/** Exact approved whole-mark contours, with a scaled, real bevel and UVs. */
export function makeInvitationLogo(){
 const k=LOGO_WIDTH/contours.width;
 return contours.whole.map(segment=>{
  const shape=new T.Shape(),isRibbon=segment.kind==='ribbon';
  const project=([x,y]:number[])=>new T.Vector2((x-contours.width/2)*k,(contours.height/2-y)*k);
  const round=k*(isRibbon?2.15:.85);
  roundedPath(shape,segment.rings[0].map(project),round);
  for(const ring of segment.rings.slice(1)){const hole=new T.Path();roundedPath(hole,ring.map(project),round);shape.holes.push(hole);}
  const depth=isRibbon?.17:.087,bevel=isRibbon?.012:.006;
  const g=new T.ExtrudeGeometry(shape,{depth,bevelEnabled:true,bevelSize:bevel,bevelThickness:bevel*1.1,bevelSegments:3,steps:1,curveSegments:3});
  g.translate(0,0,-depth*.5);
  const pos=g.getAttribute('position'),uv=g.getAttribute('uv');
  for(const group of g.groups)if(group.materialIndex===0)for(let j=group.start;j<group.start+group.count;j++)uv.setXY(j,pos.getX(j)/LOGO_WIDTH+.5,pos.getY(j)/LOGO_HEIGHT+.5);
  uv.needsUpdate=true;g.computeBoundingBox();
  return g;
 });
}
/** Sweep of filament: outer edge spirals inwards around the dark aperture. */
export function portalPoint(arm:number,t:number,out=new T.Vector3()){
 const phase=arm*TAU/5;
 const a=phase+t*2.12+.17*Math.sin(t*Math.PI);
 const r=PORTAL_RADIUS-1.24*t+.052*Math.sin(t*Math.PI*3+arm);
 return out.set(Math.cos(a)*r,Math.sin(a)*r*PORTAL_FLATTEN,-.28+.18*Math.sin(a*1.8+arm*.36)+.13*t);
}
/** Smooth three-dimensional ribbons; a soft edge, tapered tips and bright core. */
export function makeFilament(arm:number,soft:boolean,segments:number){
 const positions:number[]=[],uvs:number[]=[],indices:number[]=[];
 const point=new T.Vector3(),previous=new T.Vector3(),next=new T.Vector3(),normal=new T.Vector3();
 for(let i=0;i<=segments;i++){
  const t=i/segments;portalPoint(arm,t,point);portalPoint(arm,Math.max(0,t-.005),previous);portalPoint(arm,Math.min(1,t+.005),next);
  const dx=next.x-previous.x,dy=next.y-previous.y;normal.set(-dy,dx,0).normalize();
  const taper=.11+.89*Math.pow(Math.sin(Math.PI*t),.65);
  const width=(soft?.115:.025)*taper;
  for(const sign of [-1,1]){
   positions.push(point.x+normal.x*width*sign,point.y+normal.y*width*sign,point.z);
   uvs.push(t,sign===-1?0:1);
  }
  if(i<segments){const a=i*2;indices.push(a,a+1,a+2,a+1,a+3,a+2);}
 }
 const g=new T.BufferGeometry();
 g.setAttribute('position',new T.Float32BufferAttribute(positions,3));g.setAttribute('uv',new T.Float32BufferAttribute(uvs,2));g.setIndex(indices);g.computeBoundingSphere();return g;
}

// Sample the real proportions of the preceding skyline (decorative
// transition source, never modifies the approved FutureScene).
const skyline=[
 [-1.38,-1.25,.42,.45,1.44],[-.77,-1.30,.39,.44,1.82],[.10,-1.40,.38,.37,1.24],[.84,-1.28,.46,.53,1.95],[1.48,-1.23,.37,.43,1.33],
 [-1.58,-.55,.45,.46,1.02],[-.91,-.46,.40,.42,1.38],[1.37,-.48,.52,.46,1.56],[1.64,.18,.30,.44,.88],
 [-1.58,.28,.44,.44,.84],[-.75,.47,.52,.45,.74],[.82,.44,.46,.46,1.11],[-1.44,1.30,.51,.36,.46],[-.73,1.24,.39,.43,.57],[.02,1.42,.42,.32,.43],
 [.02,-.28,.68,.66,1.48],[.02,-.28,.53,.53,.68,1.48],[.02,-.28,.34,.34,.45,2.16],
];
const cityRotation=new T.Euler(.49,-.40,0);
export function makeVortexParticles(count:number){
 const rand=randomSource(38127),positions=new Float32Array(count*3),orbits=new Float32Array(count*3),tints=new Float32Array(count*3),sizes=new Float32Array(count),seeds=new Float32Array(count);
 const p=new T.Vector3(),color=new T.Color();
 for(let i=0;i<count;i++){
  const b=skyline[i%skyline.length],side=i%4;
  const x=b[0]+(side%2===0?(rand()-.5)*b[2]:Math.sign(side-2)*b[2]/2);
  const z=b[1]+(side%2===1?(rand()-.5)*b[3]:(side===0?1:-1)*b[3]/2);
  p.set(x,-1.25+(b[5]??0)+rand()*b[4],z).applyEuler(cityRotation).multiplyScalar(.76);
  positions.set([p.x,p.y,p.z],i*3);
  const cloud=i%9===0,r=cloud?1.9+rand()*1.55:1.63+Math.pow(rand(),.68)*1.43;
  const a=(i%5)*TAU/5+(PORTAL_RADIUS-r)*1.77+(rand()-.5)*(cloud?2.8:.54);
  orbits.set([r,a,(rand()-.5)*(cloud?.85:.34)],i*3);
  color.set(INVITATION_PALETTE[i%13===0?4:i%5===0?5:i%3]);color.multiplyScalar(.80+rand()*.38).toArray(tints,i*3);
  sizes[i]=.75+Math.pow(rand(),2.5)*2.3;seeds[i]=rand();
 }
 const g=new T.BufferGeometry();
 g.setAttribute('position',new T.BufferAttribute(positions,3));g.setAttribute('aOrbit',new T.BufferAttribute(orbits,3));
 g.setAttribute('aTint',new T.BufferAttribute(tints,3));g.setAttribute('aSize',new T.BufferAttribute(sizes,1));g.setAttribute('aSeed',new T.BufferAttribute(seeds,1));
 return g;
}
/** Responsive canvas frame. The mobile canvas is already 52% of the stage. */
export function invitationFrame(width:number,height:number,mobile:boolean){
 const aspect=width/Math.max(1,height);
 return {scale:mobile?Math.min(.84,aspect*.83):Math.min(.79,aspect*.54),y:mobile?.18:1.02};
}
