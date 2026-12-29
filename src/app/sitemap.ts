import {siteConfig} from "@/lib/site-config";
import type {MetadataRoute} from "next";
import {pages} from "@/lib/pages";
import {articlePath,articles} from "@/experiences/resources/blog/articles";
import {paperPath,papers} from "@/experiences/resources/whitepapers/papers";
import {researchPath,studies} from "@/experiences/resources/research/studies";
import {films,filmPath} from "@/experiences/resources/videos/films";
import {events,eventPath} from "@/experiences/resources/events/events";
import {roleProfiles,profilePath} from "@/experiences/careers/positions";
export default function sitemap():MetadataRoute.Sitemap{
 const base=siteConfig().origin;
 return [...pages.map(p=>p.path),...articles.map(a=>articlePath(a.slug)),...papers.map(p=>paperPath(p.slug)),...studies.map(s=>researchPath(s.slug)),...films.map(f=>filmPath(f.slug)),...events.map(e=>eventPath(e.slug)),...roleProfiles.map(p=>profilePath(p.slug))].map(path=>({url:new URL(path,base).href}));
}
