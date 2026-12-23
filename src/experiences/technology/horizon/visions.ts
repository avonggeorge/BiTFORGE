type Scenario={title:string;domain:string;story:string;stages:[string,string,string];constraint:string};
type Vision={headline:string;intro:string;scenarios:[Scenario,Scenario,Scenario]};
export const visions={
 "artificial-intelligence":{
  headline:"Intelligence beyond the interface.",intro:"A 2036 design vision: AI systems that perceive, plan and collaborate across complex environments, with people retaining authority over consequential decisions.",
  scenarios:[
   {title:"Autonomous research",domain:"Scientific discovery",story:"A research agent reads literature, proposes testable hypotheses and coordinates robotic experiments. A scientist reviews evidence and approves costly or irreversible work.",stages:["Observe evidence","Plan experiments","Human validation"],constraint:"Evidence provenance, reproducible experiments and independent review remain essential."},
   {title:"Adaptive robotics",domain:"Physical intelligence",story:"An embodied model combines vision, language and sensor feedback to adapt to unfamiliar tasks in a changing workplace.",stages:["Perceive environment","Plan movement","Safety controller"],constraint:"Physical actions need verified limits, emergency stops and testing outside the training distribution."},
   {title:"Collaborative agents",domain:"Enterprise intelligence",story:"Specialized agents coordinate scheduling, logistics and analysis while a policy layer restricts tools and escalates uncertain decisions.",stages:["Interpret objective","Coordinate agents","Review decisions"],constraint:"Permission boundaries, accountability and human override cannot be inferred from model fluency."}
  ]},
 "machine-learning":{
  headline:"Systems that learn as the world changes.",intro:"A 2036 design vision: predictive models that adapt responsibly to shifting environments, learn from distributed data and make uncertainty visible.",
  scenarios:[
   {title:"Predictive maintenance",domain:"Autonomous industry",story:"Equipment models learn changing vibration and thermal patterns to estimate which assets require inspection before a breakdown.",stages:["Sensor histories","Predict degradation","Schedule inspection"],constraint:"Validate on unseen machines and quantify uncertainty before replacing components."},
   {title:"Federated learning",domain:"Privacy-aware collaboration",story:"Organizations contribute model updates from their own devices, allowing selected shared patterns to improve without pooling all raw records.",stages:["Train locally","Aggregate updates","Evaluate globally"],constraint:"Model updates can leak information; privacy, poisoning defenses and consent need explicit design."},
   {title:"Adaptive forecasting",domain:"Energy intelligence",story:"A grid demand model detects changing weather and consumption patterns, compares challenger models and retrains under review.",stages:["Detect drift","Validate new model","Controlled release"],constraint:"Distribution changes and rare events require holdout tests, monitoring and rollback."}
  ]},
 "generative-ai":{
  headline:"From prompts to creative worlds.",intro:"A 2036 design vision: multimodal creation across text, video, sound, spatial experiences and engineering concepts, with transparent source and rights controls.",
  scenarios:[
   {title:"Immersive world design",domain:"Spatial creativity",story:"A designer describes an environment and iteratively generates navigable spaces, lighting, materials and soundscapes with editable scene assets.",stages:["Creative direction","Generate assets","Artist refinement"],constraint:"Originality, asset rights, accessibility and visual consistency require review."},
   {title:"Generative engineering",domain:"Product design",story:"A system proposes alternative shapes for a component, respecting input constraints before engineers run structural simulation and prototype tests.",stages:["Specify constraints","Generate variants","Validate design"],constraint:"Generated geometry is not a certified engineering result; materials and failure modes need testing."},
   {title:"Personalized knowledge",domain:"Multimodal education",story:"A tutor transforms approved material into interactive explanations, illustrations and practice adapted to a learner’s questions.",stages:["Retrieve sources","Generate lesson","Check understanding"],constraint:"Grounding, citations and educator review matter when lessons contain factual or consequential guidance."}
  ]},
 "cloud-computing":{
  headline:"A programmable planet of compute.",intro:"A 2036 design vision: cloud infrastructure spanning regions, specialized accelerators and distributed execution, orchestrated against resilience, governance and energy constraints.",
  scenarios:[
   {title:"Adaptive compute fabric",domain:"High-performance infrastructure",story:"A platform places AI training and simulation workloads across compatible accelerator pools and shifts eligible jobs as capacity changes.",stages:["Analyze workload","Place compute","Observe and rebalance"],constraint:"Data locality, hardware compatibility and transfer cost can limit migration."},
   {title:"Sovereign cloud",domain:"Trusted data infrastructure",story:"A policy-aware service chooses approved execution regions and encryption boundaries for workloads subject to data residency requirements.",stages:["Classify data","Enforce placement","Audit access"],constraint:"Compliance depends on applicable rules, legal review and verified operational controls."},
   {title:"Energy-aware workloads",domain:"Sustainable computing",story:"Flexible batch tasks are scheduled when electricity supply and resource capacity align, while latency-sensitive workloads retain dedicated capacity.",stages:["Estimate demand","Schedule flexible work","Measure resource use"],constraint:"Carbon signals and energy estimates vary; publish measurement methods rather than unverified sustainability claims."}
  ]},
 "cybersecurity":{
  headline:"Defend at machine speed. Preserve human control.",intro:"A 2036 design vision: continuously verified digital identities, autonomous defensive analysis and cryptographic systems designed to evolve with emerging risks.",
  scenarios:[
   {title:"Autonomous cyber defense",domain:"Adaptive security operations",story:"Defensive agents correlate endpoint, identity and workload signals, propose incident containment and request approval for disruptive actions.",stages:["Observe telemetry","Assess anomalies","Approve containment"],constraint:"False positives, compromised sensors and business disruption require safe controls and audit trails."},
   {title:"Post-quantum readiness",domain:"Cryptographic resilience",story:"Organizations inventory cryptographic dependencies, identify migration priorities and test interchangeable algorithms before phased rollout.",stages:["Inventory assets","Test migration","Verify interoperability"],constraint:"Avoid claiming quantum immunity. Validate the implemented algorithms, key lifecycle and interoperability."},
   {title:"Machine identity",domain:"Zero-trust ecosystems",story:"Autonomous workloads request short-lived, narrowly scoped credentials; access decisions incorporate verified identity, context and policy.",stages:["Verify identity","Evaluate policy","Record decision"],constraint:"Trusted issuance, revocation, independent monitoring and recovery paths remain critical."}
  ]},
 "edge-computing":{
  headline:"Intelligence embedded in the physical world.",intro:"A 2036 design vision: local computation in machines, vehicles and distributed environments, cooperating with central systems without relying on every round trip.",
  scenarios:[
   {title:"Intelligent manufacturing",domain:"Industrial automation",story:"Local accelerators inspect product images and classify defects before high-level summaries reach the production control platform.",stages:["Capture sensor data","Infer on device","Route inspection result"],constraint:"Safety-critical controls require separately validated deterministic systems."},
   {title:"Distributed mobility",domain:"Connected transportation",story:"Roadside systems aggregate local observations to support traffic planning, with each vehicle retaining its own certified control functions.",stages:["Observe local conditions","Compute nearby","Share bounded insights"],constraint:"Coverage, latency and sensor reliability vary; local autonomy needs safe fallback behavior."},
   {title:"Remote field intelligence",domain:"Environmental monitoring",story:"Solar-powered stations analyze environmental signals locally, sending selected summaries over intermittent connections.",stages:["Sample locally","Filter and summarize","Sync when available"],constraint:"Power limits, storage retention, calibration and delayed reporting need explicit budgets."}
  ]},
 "digital-twins":{
  headline:"Simulate tomorrow before it happens.",intro:"A 2036 design vision: continuously updated digital representations of physical systems that let teams evaluate operational decisions before changing the real environment.",
  scenarios:[
   {title:"Living city replica",domain:"Urban systems",story:"A city twin combines transport, energy and environmental models to compare proposed infrastructure changes under multiple demand scenarios.",stages:["Observe city systems","Simulate alternatives","Review impacts"],constraint:"Models need calibration, privacy protections and public accountability; predictions remain uncertain."},
   {title:"Factory orchestration",domain:"Industrial engineering",story:"A production twin predicts equipment behavior and evaluates alternative schedules against throughput, energy and maintenance constraints.",stages:["Synchronize telemetry","Run what-if models","Approve intervention"],constraint:"Simulation-to-reality differences and sensor failure can invalidate recommendations."},
   {title:"Climate-resilient assets",domain:"Built environment",story:"A building or infrastructure twin explores how changing environmental conditions affect resource use and future maintenance planning.",stages:["Capture asset state","Stress-test scenarios","Prioritize upgrades"],constraint:"Scenario assumptions, model validation and engineering assessment matter more than visual fidelity."}
  ]},
 "quantum-research":{
  headline:"Explore a different way to compute.",intro:"A 2036 research vision: hybrid quantum-classical experiments exploring new approaches to simulation, information processing and reliable quantum control.",
  scenarios:[
   {title:"Quantum materials",domain:"Scientific simulation",story:"Researchers test quantum circuits that approximate selected molecular or material properties alongside classical simulation, comparing results to laboratory measurements.",stages:["Encode a model","Run hybrid experiment","Validate predictions"],constraint:"Useful scale and accuracy depend on hardware, algorithms and error correction; advantage is not guaranteed."},
   {title:"Reliable logical qubits",domain:"Fault-tolerant computing",story:"Experimental systems organize physical qubits into encoded logical states, using repeated error syndrome measurements and classical decoding.",stages:["Encode states","Detect errors","Correct and verify"],constraint:"Error correction incurs physical resource and time overhead; the path to large fault-tolerant systems is uncertain."},
   {title:"Quantum-assisted search",domain:"Hybrid algorithms",story:"A research workflow evaluates small quantum subroutines alongside classical heuristics on clearly defined optimization instances.",stages:["Define problem","Compare algorithms","Benchmark fairly"],constraint:"Report total cost, data encoding and strong classical baselines. Quantum acceleration is not universal."}
  ]}
} satisfies Record<string,Vision>;
export type Topic=keyof typeof visions;
