import data from "./papers.json";
export const papers=data;
export type Paper=typeof papers[number];
export const paperPath=(slug:string)=>"/resources/white-papers/"+slug;
export const pdfPath=(slug:string)=>"/resources/white-papers/"+slug+".pdf";
export const coverPath=(slug:string)=>"/resources/white-papers/"+slug+"-cover.webp";
export const getPaper=(slug:string)=>papers.find(p=>p.slug===slug);
export const topics=["All topics",...papers.map(p=>p.topic)];
export const paperPages=4;
export function readMinutes(p:Paper){return Math.max(1,Math.ceil([p.title,p.subtitle,p.abstract,p.thesis,...p.sections.flatMap(s=>[s.heading,...s.paragraphs,s.callout])].join(" ").trim().split(/\s+/).length/210));}
export function filterPapers(query:string,topic:string="All topics"){const terms=query.trim().toLowerCase().split(/\s+/).filter(Boolean);return papers.filter(p=>(topic==="All topics"||p.topic===topic)&&terms.every(t=>[p.title,p.subtitle,p.abstract,p.topic,...p.keywords,...p.sections.flatMap(s=>[s.heading,...s.paragraphs,s.callout])].join(" ").toLowerCase().includes(t)));}
