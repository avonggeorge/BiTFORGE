/** Chapter-space position is normalized home-page scroll progress multiplied by five. */
export type EcosystemView = 'africa' | 'world';
export const ECOSYSTEM_START = 2.48;
export const ECOSYSTEM_LOCK = 2.96;
export const ECOSYSTEM_HOLD_END = 3.30;
export const ECOSYSTEM_END = 3.58;
export function ecosystemEase(p:number,a:number,b:number){
  const t=Math.max(0,Math.min(1,(p-a)/(b-a)));return t*t*(3-2*t);
}
export function ecosystemVisibility(p:number){
  return ecosystemEase(p,ECOSYSTEM_START,2.73)*(1-ecosystemEase(p,ECOSYSTEM_HOLD_END,ECOSYSTEM_END));
}
export function ecosystemFormation(p:number){return ecosystemEase(p,2.49,2.81);}
export function ecosystemLinks(p:number,index:number){return ecosystemEase(p,2.62+index*.009,2.83+index*.009);}
export function ecosystemOrbit(p:number){return ecosystemEase(p,2.65,ECOSYSTEM_LOCK);}
export function ecosystemParticleVeil(p:number){return ecosystemEase(p,2.49,2.88)*(1-ecosystemEase(p,3.33,ECOSYSTEM_END));}
export function ecosystemCopy(p:number){return ecosystemEase(p,2.65,ECOSYSTEM_LOCK);}
