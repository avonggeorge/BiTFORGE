import catalog from "./films.json";
export type Film=typeof catalog[number];
export const films:Film[]=catalog;
export const filmPath=(slug:string)=>"/resources/videos/"+slug;
export const filmAsset=(slug:string,ext:"mp4"|"webp")=>"/resources/videos/"+slug+"."+ext;
export const getFilm=(slug:string)=>films.find(f=>f.slug===slug);
export const timecode=(seconds:number)=>Math.floor(seconds/60)+":"+String(Math.floor(seconds%60)).padStart(2,"0");
export function searchFilms(query:string,topic="All films"){
 const terms=query.trim().toLowerCase().split(/\s+/).filter(Boolean);
 return films.filter(f=>(topic==="All films"||f.topic===topic)&&terms.every(t=>[f.title,f.topic,f.description,...f.keywords,...f.chapters.map(c=>c.transcript)].join(" ").toLowerCase().includes(t)));
}
