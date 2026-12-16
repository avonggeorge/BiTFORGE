import data from "@/content/pages.json";
export const pages=data; export type Page=typeof pages[number];
export function getPage(path:string){const page=pages.find(p=>p.path===path); if(!page) throw new Error(`Unknown route ${path}`); return page;}
export function related(page:Page){return pages.filter(p=>p.group===page.group&&p.path!==page.path).slice(0,8);}
