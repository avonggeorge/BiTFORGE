"use client";
import {profileText,type RoleProfile} from "./positions";
export default function ProfileDownload({profile}:{profile:RoleProfile}){
 function download(){const url=URL.createObjectURL(new Blob([profileText(profile)],{type:"text/plain;charset=utf-8"}));const a=document.createElement("a");a.href=url;a.download=profile.slug+"-illustrative-profile.txt";document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);}
 return <button type="button" className="tg-secondary" onClick={download}>Download role profile ↓</button>;
}
