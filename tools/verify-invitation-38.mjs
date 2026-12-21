// Geometric and choreography validation, independent of the browser/GPU.
import fs from 'node:fs';
import assert from 'node:assert/strict';
import ts from 'typescript';
import * as T from 'three';
const root=new URL('../',import.meta.url);
const read=(path)=>fs.readFileSync(new URL(path,root),'utf8');
const load=(text)=>import('data:text/javascript;base64,'+Buffer.from(ts.transpileModule(text,{compilerOptions:{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.ES2022}}).outputText).toString('base64'));
const contours=JSON.parse(read('src/three/studio/forgeContours.json'));
const geometrySource=read('src/three/studio/invitationGeometry.ts').replace("import * as T from 'three';",`import * as T from ${JSON.stringify(import.meta.resolve('three'))};`).replace("import contours from './forgeContours.json';",`const contours=${JSON.stringify(contours)};`);
const G=await load(geometrySource);
const C=await load(read('src/three/studio/invitationChoreography.ts'));
const prev=await load(read('src/three/studio/futureChoreography.ts'));
const geometry=G.makeInvitationLogo();
assert.equal(geometry.length,contours.whole.length);
for(const g of geometry){
 assert(g.groups.some(v=>v.materialIndex===0));
 assert(g.groups.some(v=>v.materialIndex===1));
 assert(g.attributes.position.array.every(Number.isFinite));
 for(const group of g.groups)if(group.materialIndex===0)for(let i=group.start;i<group.start+group.count;i++){
  const u=g.attributes.uv.getX(i),v=g.attributes.uv.getY(i);
  assert(u>-.03&&u<1.03&&v>-.03&&v<1.03,'Logo face UV outside permitted bevel border');
 }
}
console.log('Logo:',geometry.length,'original whole-mark meshes, valid bevels and brand UVs');
const filaments=Array.from({length:5},(_,i)=>[true,false].map(s=>G.makeFilament(i,s,120))).flat();
for(const g of filaments){assert(g.attributes.position.array.every(Number.isFinite));assert.equal(g.index.count,120*6);}
for(const n of [2300,6200]){
 const a=G.makeVortexParticles(n),b=G.makeVortexParticles(n);
 for(const name of ['position','aOrbit','aTint','aSize','aSeed']){
  assert.equal(a.attributes[name].count,n);
  assert(a.attributes[name].array.every(Number.isFinite));
  assert.deepEqual(a.attributes[name].array,b.attributes[name].array);
 }
 assert(a.attributes.aOrbit.array.filter((_,i)=>i%3===0).every(r=>r>=1.62&&r<=3.46));
 a.dispose();b.dispose();console.log(n,'deterministic city-to-vortex particles');
}
for(const name of ['invitationVisibility','invitationConvergence','invitationVortex','invitationLogo','invitationCopy','invitationParticleVeil','invitationIgnition']){
 assert.equal(C[name](4.1),0);assert.equal(C[name](5),1);
 let last=0;
 for(let p=4.1;p<=5;p+=.002){const a=C[name](p);assert(a>=last&&a>=0&&a<=1);last=a;}
}
assert.equal(prev.futureVisibility(4),1);assert(C.invitationVisibility(4.45)>0&&prev.futureVisibility(4.45)>0);
assert.equal(prev.futureVisibility(5),0);
console.log('Scroll: city exit overlaps vortex entrance, logo and copy settle by end');
const v=new T.Vector3();
for(const [w,h,mobile] of [[1900,842,false],[1440,828,false],[1000,828,false],[820,650,false],[390,401,true],[320,340,true]]){
 const frame=G.invitationFrame(w,h,mobile),cam=new T.PerspectiveCamera(48,w/h,.1,1000);
 cam.position.z=7.5+Math.sin(5)*.45;cam.updateMatrixWorld();cam.updateProjectionMatrix();
 let minX=1,minY=1,maxX=-1,maxY=-1;
 for(const g of filaments){const pos=g.attributes.position;for(const a of [-.07,.07])for(let i=0;i<pos.count;i++){
  v.fromBufferAttribute(pos,i).applyAxisAngle(new T.Vector3(0,0,1),a).multiplyScalar(frame.scale);v.y+=frame.y;v.project(cam);
  minX=Math.min(minX,v.x);minY=Math.min(minY,v.y);maxX=Math.max(maxX,v.x);maxY=Math.max(maxY,v.y);
 }}
 assert(minX>-.94&&maxX<.94&&minY>-.90&&maxY<.96,`Frame clips at ${w}x${h}`);
 if(!mobile)assert(minY>-.33,'Portal extends too far into text region');
 console.log(`${w}x${h} art bounds: ${[minX,minY,maxX,maxY].map(x=>x.toFixed(2)).join(', ')}`);
}
for(const g of [...geometry,...filaments])g.dispose();
console.log('All invitation geometry and scroll tests passed.');
