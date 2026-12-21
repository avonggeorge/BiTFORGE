/** Chapter-space scroll is the normalized page progress multiplied by five. */
export const INVITATION_START=4.32;
export const INVITATION_LOCK=4.96;
export function invitationEase(p:number,start:number,end:number){
 const t=Math.max(0,Math.min(1,(p-start)/(end-start)));return t*t*(3-2*t);
}
export function invitationVisibility(p:number){return invitationEase(p,INVITATION_START,4.53);}
export function invitationConvergence(p:number){return invitationEase(p,4.36,4.86);}
export function invitationVortex(p:number){return invitationEase(p,4.43,4.88);}
export function invitationLogo(p:number){return invitationEase(p,4.73,INVITATION_LOCK);}
export function invitationCopy(p:number){return invitationEase(p,4.71,4.95);}
export function invitationParticleVeil(p:number){return invitationEase(p,4.37,4.77);}
/** Brightness from scroll, not an autoplay timeline; it reverses cleanly. */
export function invitationIgnition(p:number){return invitationEase(p,4.81,4.93);}
