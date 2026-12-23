import { ServiceHero, ProjectBrief } from "@/experiences/services/Shared";
import NetworkExamples from "@/experiences/services/NetworkExamples";
import { getPage } from "@/lib/pages";
import "@/experiences/services/services.css";

const network = getPage("/services/network-infrastructure");
export const metadata = { title: network.title, description: network.summary };

const capabilities = [
  ["Routing and switching", "We plan IP addressing, separate users and devices into VLANs and configure routing between sites. You receive a network diagram, an address plan and a documented switch port map."],
  ["Enterprise Wi-Fi", "We survey the site, estimate capacity at busy times and position access points around walls, interference and user density. We then test coverage, roaming and guest access."],
  ["Fibre and structured cabling", "We map cable routes, specify fibre or copper for each run and plan rack layouts, patch panels and spare capacity. We label and test each installed link for handover."],
  ["Branch and WAN connectivity", "We compare available fibre, radio and satellite connections, set up secure links between sites and test how traffic moves to a backup connection when a provider goes offline."],
  ["Monitoring and support", "We agree on critical devices, alert thresholds and escalation contacts. We configure monitoring, back up device settings and provide recovery steps for your IT team."],
];

const process = [
  ["Survey", "We review your floor plans, current equipment, user demand and power availability."],
  ["Design", "We agree on a topology, equipment list, budget and a migration plan with a rollback option."],
  ["Deploy", "We install and configure the equipment, then move users in stages during agreed maintenance windows."],
  ["Test and hand over", "We verify coverage, throughput and failover, then share the results and walk your team through the network."],
];

export default function NetworkInfrastructure() {
  return <div className="bf-services bf-network">
    <ServiceHero network />
    <NetworkExamples />
    <section className="bf-s-block bf-s-split" aria-labelledby="cap-title">
      <div><p className="bf-s-label">Capabilities</p><h2 id="cap-title">What we deliver</h2></div>
      <div className="bf-s-details">{capabilities.map(([name,copy],i)=>
        <details key={name} open={i===0}><summary>{name}</summary><p>{copy}</p></details>
      )}</div>
    </section>
    <section className="bf-s-block" aria-labelledby="delivery-title">
      <p className="bf-s-label">Our approach</p>
      <h2 id="delivery-title">From site survey to handover</h2>
      <ol className="bf-s-process">{process.map(([name,copy])=>
        <li key={name}><h3>{name}</h3><p>{copy}</p></li>
      )}</ol>
    </section>
    <ProjectBrief network />
  </div>;
}
