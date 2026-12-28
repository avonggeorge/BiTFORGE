import type {Family,Level,RoleFilter} from "./positions";
import {families,levels} from "./positions";

// This is an explicitly reviewed publication catalog, not an ATS or a demonstration feed.
// Leave empty until the owner supplies approved job descriptions and verified application destinations.
export type Vacancy={id:string;title:string;family:Family;level:Level;location:string;employmentType:string;description:string;responsibilities:readonly string[];requirements:readonly string[];applicationUrl:string;status:"draft"|"published"|"closed";approved:boolean};
export const vacancies:readonly Vacancy[]=[];
export function isPublishable(v:Vacancy){
 if(!v.approved||v.status!=="published"||!v.id.trim()||!v.title.trim()||!v.location.trim()||!v.employmentType.trim()||!v.description.trim()||!families.includes(v.family)||!levels.includes(v.level)||!v.responsibilities.length||!v.requirements.length||v.responsibilities.some(x=>!x.trim())||v.requirements.some(x=>!x.trim()))return false;
 try{const url=new URL(v.applicationUrl);return url.protocol==="https:"&&!url.username&&!url.password&&!!url.hostname;}
 catch{return false;}
}
export function publishedVacancies(records:readonly Vacancy[]=vacancies){return records.filter(isPublishable);}
export function searchVacancies(filters:RoleFilter,records:readonly Vacancy[]=vacancies){const terms=filters.query.trim().toLowerCase().split(/\s+/).filter(Boolean);return publishedVacancies(records).filter(v=>(filters.family==="All disciplines"||v.family===filters.family)&&(filters.level==="All levels"||v.level===filters.level)&&terms.every(t=>[v.title,v.family,v.level,v.location,v.employmentType,v.description,...v.responsibilities,...v.requirements].join(" ").toLowerCase().includes(t)));}
