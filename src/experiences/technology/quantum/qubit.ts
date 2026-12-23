// Real-amplitude single-qubit educational model (ideal H/X/Z gates).
export const gates=["H","X","Z"] as const;
export type Gate=typeof gates[number];
export const noiseLevels=[0,10,25,50] as const;
export type Noise=typeof noiseLevels[number];
export const maxGates=6;
export const presets=[{name:"Superposition",gates:["H"]},{name:"Return to zero",gates:["H","H"]},{name:"Phase interference",gates:["H","Z","H"]}] as const;
export function state(sequence:readonly Gate[]){
 let a=1,b=0;
 for(const gate of sequence){
  if(gate==="H"){[a,b]=[(a+b)/Math.SQRT2,(a-b)/Math.SQRT2];}
  if(gate==="X"){[a,b]=[b,a];}
  if(gate==="Z"){b=-b;}
 }
 return {a,b,x:2*a*b,z:a*a-b*b};
}
export function probabilities(sequence:readonly Gate[],noise:Noise){
 const s=state(sequence);
 // A classical mixture of the ideal outcome and an unbiased random result.
 const p1=Math.min(1,Math.max(0,(1-noise/100)*s.b*s.b+noise/200));
 return {...s,p0:1-p1,p1};
}
export function sample(p1:number,seed:number,shots=100){
 let rng=seed>>>0,ones=0;
 for(let i=0;i<shots;i++){rng=(Math.imul(rng,1664525)+1013904223)>>>0;if(rng/4294967296<p1)ones++;}
 return {zeros:shots-ones,ones};
}
