export const groups = ["All", "AI & data", "Infrastructure", "Modelling & research"] as const;

type Topic = {
  slug:string;
  group:Exclude<typeof groups[number],"All">;
  colour:string;
  description:string;
  icon:string;
};

export const topics:Topic[] = [
  { slug:"artificial-intelligence", group:"AI & data", colour:"#bcabff",
    description:"Explore future AI systems, autonomous research, robotics and human-governed agents.",
    icon:"M20 3 35 12v16L20 37 5 28V12Z M20 20 5 12 M20 20l15-8 M20 20v17 M13 8l14 8v16 M27 8l-14 8v16" },
  { slug:"machine-learning", group:"AI & data", colour:"#71e5ff",
    description:"Explore future adaptive learning, federated models and predictive maintenance.",
    icon:"M5 5v30h31 M10 28l8-10 6 5 10-15 M28 8h6v6 M14 11h.1 M25 30h.1 M32 20h.1" },
  { slug:"generative-ai", group:"AI & data", colour:"#f2aeff",
    description:"Explore future multimodal generative systems, creative design and source-grounded knowledge.",
    icon:"M16 6Q17 20 30 21Q17 22 16 36Q15 22 2 21Q15 20 16 6Z M30 2Q31 9 37 10Q31 11 30 18Q29 11 23 10Q29 9 30 2Z M31 27v8m-4-4h8" },
  { slug:"cloud-computing", group:"Infrastructure", colour:"#8abaff",
    description:"Explore future programmable cloud infrastructure, sovereign execution and energy-aware computing.",
    icon:"M12 30a8 8 0 0 1-1-16 11 11 0 0 1 21 3 7 7 0 0 1-1 13Z M20 34V17 M14 23l6-6 6 6" },
  { slug:"cybersecurity", group:"Infrastructure", colour:"#ffd18c",
    description:"Explore future autonomous cyber defense, post-quantum readiness and machine identity.",
    icon:"M20 3 35 9v9q0 12-15 19Q5 30 5 18V9Z M13 19l5 5 10-11" },
  { slug:"digital-twins", group:"Modelling & research", colour:"#83f2d1",
    description:"Explore future digital twins for cities, factories and resilient infrastructure.",
    icon:"M3 13l10-6 10 6v12l-10 6-10-6Z M3 13l10 6 10-6 M13 19v12 M18 10l9-5 10 6v12l-10 6-4-2 M37 11l-10 6-4-2 M27 17v12" },
  { slug:"edge-computing", group:"Infrastructure", colour:"#91e5ff",
    description:"Explore future distributed edge intelligence, industrial sensing and local inference.",
    icon:"M14 14h12v12H14Z M4 4h8v8H4Z M28 4h8v8h-8Z M4 28h8v8H4Z M28 28h8v8h-8Z M12 12l2 2 M26 14l2-2 M12 28l2-2 M26 26l2 2" },
  { slug:"quantum-research", group:"Modelling & research", colour:"#acaaff",
    description:"Explore hybrid quantum-classical experiments, logical qubits and quantum information.",
    icon:"M2 20a18 7 0 1 0 36 0 18 7 0 1 0-36 0 M11 4a18 7 60 1 0 18 32 18 7 60 1 0-18-32 M29 4a18 7 120 1 0-18 32 18 7 120 1 0 18-32 M18 20a2 2 0 1 0 4 0 2 2 0 1 0-4 0" },
];

export function filterTopics(group:typeof groups[number]) {
  return topics.filter(topic=>group==="All" || topic.group===group);
}

export const defaults = { primary:true, backup:false, switchB:true };
export type Settings = typeof defaults;
export const perSwitch = 5;

export function simulate(settings:Settings) {
  const {primary, backup, switchB}=settings;
  const route = primary ? "Primary" : backup ? "Backup" : "Offline";
  const local = switchB ? 2*perSwitch : perSwitch;
  const internet = route==="Offline" ? 0 : local;
  const insight = !switchB ? {
    title:"Five access points have lost their uplink.",
    note:"Check power and cabling at switch B. Changing the internet route cannot reconnect those five access points.",
    topic:"digital-twins",
  } : !primary && !backup ? {
    title:"The campus library still works.",
    note:"The local server stays reachable through the router. Enable the backup link to restore internet access.",
    topic:"edge-computing",
  } : !primary ? {
    title:"The backup link carries internet traffic.",
    note:"Both switches can reach the cloud again. Check the backup link’s capacity before relying on it during peak hours.",
    topic:"cloud-computing",
  } : backup ? {
    title:"The backup link is on standby.",
    note:"The router still uses the primary link. Turn that link off to test automatic failover.",
    topic:"cloud-computing",
  } : {
    title:"Both buildings are connected.",
    note:"Turn off the primary link to compare what happens to an online learning platform and a library hosted on campus.",
    topic:"digital-twins",
  };
  return {route,local,internet,insight};
}
