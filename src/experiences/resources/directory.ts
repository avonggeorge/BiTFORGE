export type Intent = "all" | "learn" | "evaluate" | "connect";
export type ResourceCategory={
 id:string; title:string; description:string; intent:readonly Exclude<Intent,"all">[]; topics:readonly string[]; color:string;
};
export const categories:readonly ResourceCategory[]=[
 {id:"blog",title:"Blog",description:"Engineering perspectives, practical lessons and thoughtful commentary on emerging technology.",intent:["learn"],topics:["insights","software","engineering","infrastructure","operations","artificial intelligence"],color:"#89dcff"},
 {id:"case-studies",title:"Case Studies",description:"A space for approved project stories, engineering decisions and verified outcomes.",intent:["evaluate"],topics:["projects","results","outcomes","delivery","architecture"],color:"#75efd4"},
 {id:"documentation",title:"Documentation",description:"Find the channel for technical guides, reference material and product integration instructions.",intent:["learn","evaluate"],topics:["technical guide","developer","api","integration","setup","reference"],color:"#a8b9ff"},
 {id:"events",title:"Events",description:"Explore proposed talks, workshops and learning sessions; confirmed details will appear after approval.",intent:["learn","connect"],topics:["conference","workshop","training","webinar","community"],color:"#ffd29b"},
 {id:"research-papers",title:"Research Papers",description:"Explore the publication channel for approved research, evidence and technical investigation.",intent:["learn","evaluate"],topics:["research","science","methods","experiments","evidence"],color:"#d3b1ff"},
 {id:"videos",title:"Videos",description:"A dedicated channel for approved demonstrations, explainers and educational media.",intent:["learn"],topics:["demo","tutorial","visual","media","learning"],color:"#8ae2cf"},
 {id:"white-papers",title:"White Papers",description:"Explore the channel for approved strategic technology analysis and technical perspectives.",intent:["evaluate"],topics:["strategy","architecture","analysis","enterprise","technology","decision"],color:"#f6abbf"},
];
export const intents:readonly {id:Intent;label:string}[]=[
 {id:"all",label:"All resources"},{id:"learn",label:"Learn & explore"},{id:"evaluate",label:"Evaluate technology"},{id:"connect",label:"Connect & participate"}
];
export function filterResources(query:string,intent:Intent){
 const words=query.toLowerCase().trim().split(/\s+/).filter(Boolean);
 return categories.filter(c=>{
  if(intent!=="all"&&!c.intent.includes(intent))return false;
  const text=[c.title,c.description,...c.topics].join(" ").toLowerCase();
  return words.every(word=>text.includes(word));
 });
}
export const briefs=[
 {id:"resilient",label:"Infrastructure",title:"Design for failure, not just for scale.",image:"/technology/cloud-computing.webp",alt:"Conceptual futuristic cloud infrastructure",color:"#8ccaff",question:"What happens when a critical dependency becomes unavailable?",paragraphs:["A resilient system begins with an understanding of its dependencies. Map the paths that users, applications and data depend on, and identify which failures would interrupt the most important outcomes.","Define recovery objectives before selecting technologies. Test restoration and failover with realistic scenarios, record what the team learns, and make recovery procedures part of routine operations."],href:"/services/cloud-infrastructure",link:"Explore cloud infrastructure"},
 {id:"intelligence",label:"Intelligent systems",title:"Intelligence needs a reliable foundation.",image:"/technology/artificial-intelligence.webp",alt:"Conceptual intelligent computing architecture",color:"#c9aaff",question:"How will we know that an intelligent system is useful, reliable and accountable?",paragraphs:["Begin with a specific problem and a clear definition of success. Determine which data is appropriate to use, how its quality will be evaluated, and which decisions should remain under human control.","Evaluate a system against realistic examples before broader deployment. Monitor the quality of outputs, document limitations and create an escalation path for uncertain or sensitive decisions."],href:"/technology/artificial-intelligence",link:"Explore artificial intelligence"},
 {id:"secure",label:"Cybersecurity",title:"Make trust part of the architecture.",image:"/technology/cybersecurity.webp",alt:"Conceptual secure digital systems",color:"#f9c783",question:"What would make a technology system worthy of trust?",paragraphs:["Security decisions belong in the design process, not only at the end of implementation. Identify sensitive information, access boundaries and the responsibilities of people and systems before connecting components.","Plan how permissions will be reviewed, how changes will be tracked and how recovery will be tested. Document assumptions and revisit them as the operating environment changes."],href:"/services/cybersecurity",link:"Explore cybersecurity"},
] as const;
