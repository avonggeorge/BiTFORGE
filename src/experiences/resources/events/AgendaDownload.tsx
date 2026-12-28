"use client";
import {agendaText,type ProposedEvent} from "./events";
export default function AgendaDownload({event}:{event:ProposedEvent}){
 function download(){const blob=new Blob([agendaText(event)],{type:"text/plain;charset=utf-8"});const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download=event.slug+"-draft-agenda.txt";document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);}
 return <button type="button" className="ev-secondary" onClick={download}>Download draft agenda ↓</button>;
}
