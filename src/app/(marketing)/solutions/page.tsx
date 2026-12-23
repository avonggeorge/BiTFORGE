import Link from "next/link";
import type { CSSProperties } from "react";
import { getSolutions } from "@/experiences/solutions/catalog";
import { SolutionFinder, SolutionIcon, Globe } from "@/experiences/solutions/SolutionFinder";
import "@/experiences/services/services.css";
import "@/experiences/solutions/solutions.css";

export const metadata = {
  title: "Solutions",
  description: "Explore six BiTFORGE solutions for enterprises, startups, government, cities, industry and infrastructure. Choose a challenge to find a practical first project.",
};

export default function Solutions() {
  const solutions = getSolutions();
  return <div className="bf-services bf-solutions">
    <section className="bf-s-hero" aria-labelledby="solutions-title">
      <div className="bf-s-hero-inner">
        <div className="bf-s-copy">
          <div className="bf-s-crumbs" role="navigation" aria-label="Breadcrumb">
            <Link href="/">Home</Link><span aria-hidden="true">/</span>
            <span aria-current="page">Solutions</span>
          </div>
          <h1 id="solutions-title">Connected <em>solutions.</em></h1>
          <p>From launching a product to linking city services, find the software, networks and support your project needs.</p>
          <div className="bf-s-actions">
            <a className="bf-s-primary" href="#finder">Find a solution <span aria-hidden="true">↓</span></a>
            <a className="bf-s-secondary" href="#directory">All solutions <span aria-hidden="true">↓</span></a>
          </div>
        </div>
        <Globe/>
      </div>
    </section>
    <SolutionFinder solutions={solutions}>
      <section className="bf-s-block" id="directory" aria-labelledby="directory-title">
        <div className="sol-directory-head">
          <h2 id="directory-title">All solutions</h2>
          <Link className="bf-s-secondary" href="/services">Explore services <span aria-hidden="true">↗</span></Link>
        </div>
        <div className="bf-s-cards">
          {solutions.map(item =>
            <Link href={item.path} key={item.path} prefetch={false} style={{"--tone":item.colour} as CSSProperties}>
              <div className="bf-s-symbols" aria-hidden="true">
                <SolutionIcon slug={item.slug}/><span>↗</span>
              </div>
              <h3>{item.title}</h3><p>{item.summary}</p>
            </Link>)}
        </div>
      </section>
    </SolutionFinder>
  </div>;
}
