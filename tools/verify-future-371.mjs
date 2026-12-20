// Geometry and framing checks without requiring a browser or GPU.
import fs from 'node:fs';
import assert from 'node:assert/strict';
import ts from 'typescript';
import * as T from 'three';

const source = fs.readFileSync(new URL('../src/three/studio/FutureScene.tsx',import.meta.url),'utf8');
const towerSource = source.slice(source.indexOf('type Tower='),source.indexOf('/**\n * Real instanced'));
const paneSource = source.slice(source.indexOf('type Pane='),source.indexOf('function Towers('));
const extracted = ts.transpileModule(towerSource.replace(/const active=.*?;\n/,'')+paneSource+'\nexport {cityTowers,facadePanes,baseY};',{compilerOptions:{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.ES2022}}).outputText;
const {cityTowers,facadePanes,baseY}=await import('data:text/javascript;base64,'+Buffer.from(extracted).toString('base64'));
const plane=new T.PlaneGeometry(),box=new T.BoxGeometry();
const m=new T.MeshBasicMaterial();
const paneMesh=new T.Mesh(plane,m),towerMesh=new T.Mesh(box,m),rc=new T.Raycaster();
for(const mobile of [false,true]){
 const panes=facadePanes(mobile);
 assert(panes.length>400);
 assert(new Set(panes.map(p=>p.tint)).size>=5);
 for(const v of panes){
  const b=cityTowers[v.tower],sign=v.side<2?1:-1,zFace=v.side%2===0;
  const reveal=Math.max(0,Math.min(1,(1-v.y*.60)*2.65));
  assert(reveal===1);
  assert(v.w>0&&v.h>0&&v.y>0&&v.y<1);
  paneMesh.position.set(zFace?b.x+v.u:b.x+sign*(b.w/2+.005),baseY+(b.offset??0)+b.h*v.y,zFace?b.z+sign*(b.d/2+.005):b.z-v.u);
  paneMesh.rotation.set(0,v.side*Math.PI/2,0);
  paneMesh.scale.set(v.w,v.h,1);paneMesh.updateMatrixWorld(true);
  towerMesh.position.set(b.x,baseY+(b.offset??0)+b.h/2,b.z);towerMesh.scale.set(b.w,b.h,b.d);towerMesh.updateMatrixWorld(true);
  const n=new T.Vector3(0,0,1).applyEuler(paneMesh.rotation);
  rc.set(paneMesh.position.clone().addScaledVector(n,.5),n.clone().negate());
  const pane=rc.intersectObject(paneMesh)[0],wall=rc.intersectObject(towerMesh)[0];
  assert(pane&&wall,'Both the pane and wall should be hit');
  assert(pane.distance<wall.distance,'Every pane sits outside its matching facade');
 }
 console.log(mobile?'Mobile':'Desktop',panes.length,'facade panels: all outside walls, front facing, and visible at full assembly');
}

// Conservative bounds include platform corners, building corners, beacon crown.
const bounds=[...[-2.04,2.04].flatMap(x=>[-1.86,1.86].map(z=>new T.Vector3(x,baseY-.19,z)))];
for(const b of cityTowers)for(const x of [b.x-b.w/2,b.x+b.w/2])for(const z of [b.z-b.d/2,b.z+b.d/2])for(const y of [baseY+(b.offset??0),baseY+(b.offset??0)+b.h+.10])bounds.push(new T.Vector3(x,y,z));
for(const x of [-.43,.43])for(const z of [-.70,.15])for(const y of [baseY+2.75,baseY+3.62])bounds.push(new T.Vector3(x,y,z));
for(const [width,height,mobile] of [[1900,842,false],[1440,828,false],[1000,828,false],[820,650,false],[390,401,true],[320,340,true]]){
 let minX=1,minY=1,maxX=-1,maxY=-1;
 const aspect=width/height,fit=mobile?Math.min(.90,aspect*.92):Math.min(.93,aspect*.56);
 const camera=new T.PerspectiveCamera(48,aspect,.1,1000);camera.position.z=7.5+Math.sin(4.30)*.45;camera.updateMatrixWorld();camera.updateProjectionMatrix();
 // Include the extreme pointer and idle sway values, even the changing focus.
 for(const xTilt of [.452,.528])for(const yTilt of [-.645,-.40,-.165])for(const v of bounds){
  const q=v.clone().applyEuler(new T.Euler(xTilt,yTilt,0)).multiplyScalar(fit).add(new T.Vector3(0,mobile?.25:.32,0)).multiplyScalar(mobile?.94:1).project(camera);
  minX=Math.min(minX,q.x);minY=Math.min(minY,q.y);maxX=Math.max(maxX,q.x);maxY=Math.max(maxY,q.y);
 }
 assert(minY>-.95&&maxY<.95,`Vertical crop: ${width}x${height}`);
 assert(minX>(mobile?-.94:-.49)&&maxX<(mobile?.94:.49),`Horizontal crop: ${width}x${height}`);
 console.log(`${width}x${height} canvas projected bounds: ${[minX,minY,maxX,maxY].map(n=>n.toFixed(2)).join(', ')}`);
}
plane.dispose();box.dispose();m.dispose();
