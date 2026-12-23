import Link from "next/link";
import Inquiry from "@/features/contact/Inquiry";
import SignalArt from "./SignalArt";

type Props = {network?: boolean};

export function ServiceHero({network=false}: Props) {
  return <section className="bf-s-hero" aria-labelledby="service-title">
    <div className="bf-s-hero-inner">
      <div className="bf-s-copy">
        <div className="bf-s-crumbs" role="navigation" aria-label="Breadcrumb">
          <Link href="/">Home</Link><span aria-hidden="true">/</span>
          {network ? <><Link href="/services">Services</Link><span aria-hidden="true">/</span>
            <span aria-current="page">Network infrastructure</span></> :
            <span aria-current="page">Services</span>}
        </div>
        <h1 id="service-title">{network ? "Network" : "Engineering"}{" "}
          <em>{network ? "infrastructure." : "services."}</em>
        </h1>
        <p>{network
          ? "Connect your offices, campuses and branches with reliable Wi-Fi, fibre and secure links between sites."
          : "We design networks, build software and keep the systems your business depends on running."}</p>
        <div className="bf-s-actions">
          <a className="bf-s-primary" href={network?"#examples":"#services"}>
            {network?"View designs":"Explore services"} <span aria-hidden="true">↓</span>
          </a>
          <a className="bf-s-secondary" href="#project">Start a project <span aria-hidden="true">↗</span></a>
        </div>
      </div>
      <SignalArt network={network}/>
    </div>
  </section>;
}

export function ProjectBrief({network=false}:Props) {
  return <section className="bf-s-block bf-s-split bf-s-project" id="project" aria-labelledby="project-title">
    <div>
      <p className="bf-s-label">Start a project</p>
      <h2 id="project-title">{network?"Plan your network":"What are you building?"}</h2>
      <p>{network
        ? "Tell us where your sites are, how many people need access and what you want to improve. Leave out passwords and private network details."
        : "Tell us what you want to build or improve, who will use it and when you need it."}</p>
      <a className="bf-s-secondary" href="mailto:info@bitforge.com">info@bitforge.com <span aria-hidden="true">↗</span></a>
    </div>
    <Inquiry category={network?"Network Infrastructure":"Services"} />
  </section>;
}
