/** Scroll phases use normalized homepage progress multiplied by five. */
export const FUTURE_START=3.47;
export const FUTURE_LOCK=3.98;
export const FUTURE_HOLD_END=4.30;
export const FUTURE_END=4.59;
export const futurePerspectives=[
  {id:'intelligence',label:'Intelligent systems',color:'#bb99ff',description:'AI, automation and data-driven systems that help people make better decisions.',href:'/technology/artificial-intelligence'},
  {id:'cities',label:'Connected cities',color:'#69dcff',description:'Integrated networks, responsive mobility and infrastructure that connects communities.',href:'/solutions/smart-cities'},
  {id:'energy',label:'Resilient infrastructure',color:'#ffcb7c',description:'Energy-aware engineering and adaptable infrastructure designed for long-term reliability.',href:'/solutions/infrastructure-modernization'},
] as const;
export type FuturePerspective=typeof futurePerspectives[number]['id'];
export function futureEase(p:number,a:number,b:number){const x=Math.max(0,Math.min(1,(p-a)/(b-a)));return x*x*(3-2*x);}
export function futureVisibility(p:number){return futureEase(p,FUTURE_START,3.73)*(1-futureEase(p,FUTURE_HOLD_END,FUTURE_END));}
export function futureFoundation(p:number){return futureEase(p,3.49,3.70);}
export function futureBuilding(p:number,index:number){const drift=(index%9)*.011;return futureEase(p,3.56+drift,3.82+drift);}
export function futureEnergy(p:number){return futureEase(p,3.74,FUTURE_LOCK);}
export function futureCopy(p:number){return futureEase(p,3.78,FUTURE_LOCK);}
export function futureParticleVeil(p:number){return futureEase(p,3.50,3.82)*(1-futureEase(p,4.32,FUTURE_END));}
