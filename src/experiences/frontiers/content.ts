export const horizons = [
 {id:"foundation",year:"2026–2029",name:"Foundation",description:"Strengthen the useful systems of today before scaling the systems of tomorrow."},
 {id:"integration",year:"2030–2033",name:"Integration",description:"Connect specialized capabilities into interoperable, accountable ecosystems."},
 {id:"frontier",year:"2034–2036",name:"Frontier",description:"Explore the next generation of technology in real environments, with measurable outcomes."},
] as const;

export const domains = [
 {id:"intelligence",label:"Human-centered intelligence",color:"#c7a6ff",href:"/technology/artificial-intelligence",stages:[
  {title:"Responsible AI foundations",detail:"Integrate assistive models into bounded tasks. Establish evaluation datasets, clear escalation paths and privacy controls.",outcomes:["Evaluate accuracy and failure modes","Keep critical decisions human-led"]},
  {title:"Coordinated intelligent systems",detail:"Imagine specialized agents working with enterprise tools under explicit permissions, traceable actions and human approval.",outcomes:["Interoperable workflows","Auditable automation"]},
  {title:"Intelligence woven into everyday decisions",detail:"Envision context-aware assistants supporting clinicians, educators, operators and creators, with safeguards proportionate to the stakes.",outcomes:["Accessible assistance","Human agency by design"]}]},
 {id:"infrastructure",label:"Adaptive infrastructure",color:"#6ce5ef",href:"/technology/edge-computing",stages:[
  {title:"Dependable digital foundations",detail:"Prioritize reliable computing, software delivery, observability and resilient infrastructure in environments with different resources.",outcomes:["Service continuity","Maintainable architecture"]},
  {title:"Self-observing environments",detail:"Explore edge computing, energy-aware workloads and predictive operations together, with explicit recovery plans when automation fails.",outcomes:["Efficient resource allocation","Tested recovery paths"]},
  {title:"Living digital ecosystems",detail:"Imagine buildings, transport, utilities and local services exchanging useful signals while retaining independent fallbacks and local control.",outcomes:["Resilient services","Lower resource waste"]}]},
 {id:"trust",label:"Trust and digital sovereignty",color:"#ffd29b",href:"/technology/cybersecurity",stages:[
  {title:"Security from the first decision",detail:"Model threats early, minimize privileges, encrypt sensitive information and design recovery procedures.",outcomes:["Usable security controls","Accountable access"]},
  {title:"Continuous assurance",detail:"Explore verifiable software supply chains, privacy-preserving computation and policy enforcement across interconnected services.",outcomes:["Evidence-based assurance","Privacy-conscious sharing"]},
  {title:"Trust that travels with information",detail:"Envision portable credentials, adaptable cryptographic infrastructure and systems designed to limit harm when individual components fail.",outcomes:["User-controlled identity","Cryptographic agility"]}]},
 {id:"society",label:"Inclusive digital opportunity",color:"#81e8b2",href:"/industries/education",stages:[
  {title:"Practical access",detail:"Start with accessible, useful services that respect local constraints, affordability and different levels of digital fluency.",outcomes:["Inclusive user research","Accessible interfaces"]},
  {title:"Learning across boundaries",detail:"Connect institutions through adaptable learning platforms, translation support and local-first collaboration tools.",outcomes:["Relevant skills development","Accessible knowledge"]},
  {title:"Opportunity without geography as a barrier",detail:"Imagine stronger pathways to education, enterprise and public services through resilient, affordable and adaptable digital experiences.",outcomes:["Participation beyond major cities","Local innovation capacity"]}]},
] as const;

export const tracks = [
 {id:"ai",label:"Applied intelligence",color:"#c8a4ff",question:"Can AI assist complex decisions without obscuring responsibility?",prototype:"A bounded decision-support assistant with source evidence, human review and clear uncertainty.",metrics:["Task accuracy against reference answers","Unsupported answer frequency","Human override effectiveness"],risks:"Protect sensitive data; prohibit autonomous high-stakes decisions.",href:"/technology/artificial-intelligence"},
 {id:"twins",label:"Digital twins",color:"#70dcff",question:"Can a digital model make a physical system easier to understand and maintain?",prototype:"A simulated facility twin combining synthetic telemetry, a fault scenario and a prediction comparison.",metrics:["Simulation-to-reference agreement","Fault detection precision","Model update latency"],risks:"Avoid operational use until calibration and sensor quality are validated.",href:"/technology/digital-twins"},
 {id:"robotics",label:"Robotics & automation",color:"#80ebc8",question:"Can a coordinated machine perform repetitive work safely alongside people?",prototype:"A digital workcell with safe states, interruption handling and a manually approved task sequence.",metrics:["Repeatability against a test fixture","Safe-stop response","Recovery after interruption"],risks:"Simulation only until physical safeguards and independent safety assessment.",href:"/services/automation"},
 {id:"trust",label:"Cyber resilience",color:"#ffcb86",question:"Can systems continue providing essential services under disruption?",prototype:"An isolated service environment with fault injection, access controls and recovery rehearsal.",metrics:["Recovery time","Data integrity after recovery","Containment of simulated faults"],risks:"Use synthetic workloads and an isolated authorized environment.",href:"/technology/cybersecurity"},
 {id:"compute",label:"Next-generation computing",color:"#9cafff",question:"Which advanced compute approaches offer practical benefits for a defined workload?",prototype:"A controlled comparison of conventional, accelerator and simulated alternative computing approaches.",metrics:["Correctness against reference computation","Energy per completed task","Cost and time per workload"],risks:"Do not infer practical quantum advantage without reproducible evidence.",href:"/technology/quantum-research"},
] as const;
export const phases = [
 {id:"hypothesis",label:"Frame",description:"Describe the problem, audience, baseline, hypothesis and acceptance threshold before building."},
 {id:"prototype",label:"Prototype",description:"Build the smallest reversible version in an isolated environment with synthetic or authorized data."},
 {id:"evaluate",label:"Evaluate",description:"Measure repeatable outcomes against the baseline; document weaknesses and unexpected failures."},
 {id:"review",label:"Review",description:"Decide whether to refine, pause or propose a controlled pilot. Record evidence, risks and approvals."},
] as const;
export const contexts = [
 {id:"simulation",label:"Simulation",scope:"Synthetic inputs, repeatable scenarios and no live integrations."},
 {id:"sandbox",label:"Isolated sandbox",scope:"Authorized test devices and datasets, restricted access and resettable state."},
 {id:"pilot",label:"Pilot planning",scope:"Draft a pilot plan only. Require consent, safety review, rollback, monitoring and explicit authorization."},
] as const;

export const messages = [
 {id:"direction",label:"Strategic direction",subtitle:"Building for the long term",title:"Technology is forged through purpose.",intro:"A statement of direction for BiTFORGE, informed by the intersection of network engineering, software engineering and IT operations.",paragraphs:[
  "Every useful digital experience begins with a real problem. Infrastructure makes it possible, software makes it usable, and operations keep it dependable. When these disciplines are designed together, technology becomes more than a collection of tools.",
  "The direction for BiTFORGE is to build deliberately, bit by bit: understand the environment, choose the right architecture, test assumptions and take responsibility for what happens after delivery. The goal is not to pursue complexity for its own sake, but to create systems that continue to serve people as needs change.",
  "Looking toward 2036, the aspiration is to contribute to a future where intelligent software, resilient infrastructure and accessible digital services work together. That future depends as much on sound judgment and continuous learning as it does on new technology."
 ],commitment:"Make reliability, security and usefulness part of the design from the beginning.",href:"/future-vision",link:"Explore Future Vision"},
 {id:"innovation",label:"Innovation philosophy",subtitle:"Curiosity with discipline",title:"Experiment boldly. Evaluate honestly.",intro:"A proposed position on responsible research, iteration and the practical limits of emerging technologies.",paragraphs:[
  "Innovation begins with curiosity, but meaningful progress requires a question that can be tested. A compelling demonstration is not the same as a working system, and novelty alone does not justify deployment.",
  "BiTFORGE’s proposed research direction focuses on small experiments, transparent evaluation and evidence before scaling. Teams should be able to challenge assumptions, share findings and identify where a promising idea does not yet meet the needs of its users.",
  "As emerging technologies become more capable, the responsibility to evaluate them grows. Human oversight, privacy, security and the ability to recover from failure should remain central to engineering decisions."
 ],commitment:"Let evidence guide the transition from concept to implementation.",href:"/innovation-lab",link:"Explore the Innovation Lab"},
 {id:"people",label:"People & partnership",subtitle:"Opportunity through collaboration",title:"Build a future that more people can shape.",intro:"A proposed leadership perspective on collaboration, education and inclusive technology.",paragraphs:[
  "Technology creates lasting value when more people can understand it, use it and help shape it. The experience of communities and organizations matters just as much as the capabilities of the technology itself.",
  "From Nigeria to the wider technology ecosystem, the ambition is to support learning, practical engineering and partnerships that respect local conditions. Different backgrounds, disciplines and perspectives make it possible to ask better questions and create stronger solutions.",
  "A future worth building is one where progress is shared. That means being transparent about what is ready today, what remains experimental and what needs to be learned together."
 ],commitment:"Design with people, not merely for them.",href:"/company/partnerships",link:"Explore partnership pathways"},
] as const;

export function buildExperimentBrief(track:number,phase:number,context:number):string{
 if(!Number.isInteger(track)||!Number.isInteger(phase)||!Number.isInteger(context))throw new RangeError("Invalid experiment selection");
 const t=tracks[track],p=phases[phase],c=contexts[context];
 if(!t||!p||!c)throw new RangeError("Invalid experiment selection");
 return ["BiTFORGE · Proposed experiment brief","Research track: "+t.label,"Question: "+t.question,"Prototype: "+t.prototype,"Environment: "+c.label+" — "+c.scope,"Stage: "+p.label+" — "+p.description,"Evaluation: "+t.metrics.join("; "),"Safeguard: "+t.risks,"Status: Planning concept; no experiment has been run."].join("\n");
}
