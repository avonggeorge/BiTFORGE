export function makeTargets(count:number, logo:number[][]){
 let seed=12345; const random=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
 const arrays=Array.from({length:6},()=>new Float32Array(count*3));
 const colors=new Float32Array(count*3); const sizes=new Float32Array(count);
 const palette=[[.08,.65,1],[.05,1,.85],[.55,.22,1],[1,.22,.65],[.7,.85,1]];
 for(let i=0;i<count;i++){
 const a=random()*Math.PI*2,b=random()*Math.PI*2,r=Math.sqrt(random()),z=random()*2-1;
 const put=(k:number,x:number,y:number,z:number)=>arrays[k].set([x,y,z],i*3);
 put(0,Math.cos(a)*r*3.2,Math.sin(a)*r*2.4,z*2.1);
 const l=logo[Math.floor(random()*logo.length)]; put(1,l[0],l[1],z*.12);
 const ring=1.65+.52*Math.cos(b);put(2,ring*Math.cos(a),ring*Math.sin(a),.52*Math.sin(b)+.28*Math.sin(a*3));
 const node=i%6, angle=node*Math.PI/3; const rr=.48*Math.cbrt(random()); put(3,Math.cos(angle)*1.8+Math.cos(a)*rr,Math.sin(angle)*1.8+Math.sin(a)*rr,z*rr);
 const block=i%81,x=block%9-4,depth=Math.floor(block/9)-4,height=.35+((block*17)%11)*.17; const side=i%4;put(4,x*.46+(side===0?-.16:side===1?.16:(random()-.5)*.32),-1.1+random()*height,depth*.46+(side===2?-.16:side===3?.16:(random()-.5)*.32));
 const q=Math.sqrt(1-z*z);put(5,1.55*q*Math.cos(a),1.55*z,1.55*q*Math.sin(a));
 colors.set(palette[i%palette.length],i*3);sizes[i]=.65+random()*1.8;
 }return {arrays,colors,sizes};
}
