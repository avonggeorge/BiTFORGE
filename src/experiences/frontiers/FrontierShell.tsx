import Image from "next/image";
import Link from "next/link";
import type {ReactNode} from "react";
type Theme = "future" | "lab" | "leadership";
export function FrontierHero({theme,label,title,accent,description,image,alt,caption,action,secondary}:{
 theme:Theme;label:string;title:string;accent:string;description:string;image:string;alt:string;caption:string;action:{label:string;href:string};secondary?:{label:string;href:string}
}) {
 return <section className={"fr-hero fr-hero-"+theme} aria-labelledby="fr-title">
  <div className="fr-hero-copy">
   <nav className="bf-s-crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">{label}</span></nav>
   <p className="fr-eyebrow">{label}</p>
   <h1 id="fr-title">{title} <em>{accent}</em></h1>
   <p className="fr-description">{description}</p>
   <div className="fr-actions"><a href={action.href} className="bf-s-primary">{action.label} <span aria-hidden="true">↓</span></a>{secondary&&<Link className="fr-link" href={secondary.href}>{secondary.label} ↗</Link>}</div>
  </div>
  <figure className="fr-hero-art"><Image src={image} width={1536} height={1024} alt={alt} priority unoptimized/><figcaption>{caption}</figcaption></figure>
 </section>;
}
export function FrontierSection({id,label,title,description,children}:{id:string;label:string;title:string;description?:string;children:ReactNode}){
 return <section className="fr-section" id={id} aria-labelledby={id+"-title"}><div className="fr-section-heading"><div><p className="fr-eyebrow">{label}</p><h2 id={id+"-title"}>{title}</h2></div>{description&&<p>{description}</p>}</div>{children}</section>;
}
export function FrontierFooter({current}:{current:Theme}){
 const links=[{id:"future",label:"Future Vision",href:"/future-vision",text:"A decade of possibility."},{id:"lab",label:"Innovation Lab",href:"/innovation-lab",text:"The discipline of experimentation."},{id:"leadership",label:"Leadership Message",href:"/leadership-message",text:"The principles behind the work."}];
 return <section className="fr-section fr-footer" aria-labelledby="fr-next"><h2 id="fr-next">Continue exploring.</h2><div className="fr-next-grid">{links.filter(l=>l.id!==current).map(l=><Link key={l.id} href={l.href}><span>{l.label} <span aria-hidden="true">↗</span></span><p>{l.text}</p></Link>)}<Link href="/contact/contact-us"><span>Start a conversation <span aria-hidden="true">↗</span></span><p>Bring an idea, question or challenge.</p></Link></div><Link className="fr-link" href="/#forge-5">← Return to The Future chapter</Link></section>;
}
