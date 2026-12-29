import {z} from "zod";

export const sections = [
 {label:"Start here",items:[
  {id:"quickstart",title:"Quickstart",description:"Run the BiTFORGE platform locally and verify the web service responds.",keywords:"install node npm next local development environment health check setup",steps:[
   {title:"Prepare your environment",body:"Use the Node.js version supported by your installed Next.js release and the project's lockfile. Keep environment secrets on the server. Install dependencies using the lockfile when available."},
   {title:"Run the development server",body:"From the project root, run the development script. Open the local URL shown by Next.js. The examples below assume port 3000."},
   {title:"Check basic availability",body:"The health endpoint returns a small JSON response. This confirms the route responds; it does not check database, cache or downstream dependencies."}],language:"shell",code:"npm ci\nnpm run dev\n# In a second terminal:\ncurl -i http://localhost:3000/api/health",related:"/resources/case-studies",relatedLabel:"Explore engineering case studies"},
  {id:"architecture",title:"Platform architecture",description:"Understand the current website boundaries and how requests reach services.",keywords:"next app router react server client component database prisma redis request system diagram",steps:[
   {title:"Presentation layer",body:"Next.js App Router renders marketing pages. Client components own interactive experiences; isolate browser-only logic from server code."},
   {title:"Application boundary",body:"Route handlers provide liveness, readiness and contact endpoints. The contact route validates input before atomically persisting an inquiry and its notification intent."},
   {title:"Dependencies",body:"The contact route uses a rate-limit helper and a Prisma database client. Validate dependency configuration in the target environment. A successful health response alone does not establish contact readiness."}],language:"text",code:"Browser\n  → Next.js App Router → Marketing pages\n  → GET /api/health → JSON response\n  → POST /api/v1/contact\n      → Rate-limit helper\n      → Input validation\n      → Prisma inquiry persistence and notification outbox",related:"/services/software-engineering",relatedLabel:"Explore software engineering"}
 ]},
 {label:"API reference",items:[
  {id:"health",title:"Health endpoint",description:"Check basic HTTP responsiveness with GET /api/health.",keywords:"get endpoint status availability monitoring json liveness curl api",steps:[
   {title:"Request",body:"Send a GET request to /api/health. The current handler does not perform authentication or accept request-body parameters."},
   {title:"Response",body:"The implemented handler returns HTTP 200 with a JSON object containing status: ok. Infrastructure failures may prevent the handler from responding at all."},
   {title:"Interpretation",body:"This is a basic liveness signal, not a readiness or uptime guarantee. Use GET /api/ready for a separate database, schema and Redis connectivity check. Neither endpoint is an uptime guarantee."}],language:"shell",code:"curl -i http://localhost:3000/api/health",related:"/services/managed-services",relatedLabel:"Explore managed services"},
  {id:"contact",title:"Contact endpoint",description:"Understand the inquiry contract, validation rules and response behavior.",keywords:"post contact inquiry name email category message validation json response error rate limit prisma",steps:[
   {title:"Request contract",body:"POST /api/v1/contact accepts JSON with name (1–120 characters after trimming), email (valid format, at most 254 characters), category (string, at most 100 characters), and message (10–4000 characters after trimming). The raw request is limited to 12,000 JavaScript string code units."},
   {title:"Processing order",body:"Submission is disabled until explicitly enabled. The enabled handler checks its rate limiter, streams and bounds the JSON body (48,000 bytes and 12,000 code units), validates it, then records the inquiry and notification intent together. Malformed JSON returns 400."},
   {title:"Responses",body:"201: inquiry recorded; notification delivery is separate. 400: invalid input. 413: raw body too large. 429: rate limited. 503: disabled intake or dependency failure. For safe retries, send the same UUID v4 Idempotency-Key header and the same payload. The keyed receipt includes a reference. Reusing that key with different data returns 409."}],language:"json",code:JSON.stringify({name:"Example Developer",email:"developer@example.com",category:"software-engineering",message:"This is an illustrative documentation payload."},null,2),related:"/contact/contact-us",relatedLabel:"Go to the contact page"}
 ]},
 {label:"Engineering guides",items:[
  {id:"deployment",title:"Deployment readiness",description:"Build, configure and validate a release before moving traffic.",keywords:"production build deploy ci cd environment secrets rollback database migration readiness",steps:[
   {title:"Build and validate",body:"Run TypeScript checks and the optimized Next.js build from a clean checkout. Review build output and verify the routes relevant to your deployment."},
   {title:"Configure dependencies",body:"Provision the database and rate-limit dependencies for your environment. Review the Prisma schema, migration strategy and environment configuration before applying changes; never commit secrets."},
   {title:"Release with evidence",body:"Verify the health endpoint, inspect logs, run a controlled inquiry test in staging and document rollback conditions. Confirm the contact submission is actually persisted before accepting a production release."}],language:"shell",code:"npm run typecheck\nnpm run build\nnpm run start",related:"/services/cloud-infrastructure",relatedLabel:"Explore cloud infrastructure"},
  {id:"reliability",title:"Integration & reliability",description:"Handle API responses, retries and operational boundaries responsibly.",keywords:"error handling retries timeout observability idempotency security integration resilience monitoring",steps:[
   {title:"Handle explicit outcomes",body:"Check HTTP status before treating a request as successful. Distinguish validation errors and rate limiting from service unavailability. Avoid displaying raw secrets or stack traces."},
   {title:"Design for recovery",body:"A timed-out POST may have succeeded. Do not blindly retry writes; verify the state first. The current contact handler does not expose an idempotency-key contract."},
   {title:"Improve the boundary",body:"For future integrations, consider scoped credentials, explicit contracts, distributed tracing, dependency health and documented lifecycle policies. These are design recommendations, not implemented product features."}],language:"typescript",code:"const res = await fetch('/api/health', { cache: 'no-store' });\nif (!res.ok) throw new Error('Health check failed');\nconst data = await res.json();\nconsole.log(data.status);",related:"/technology/cybersecurity",relatedLabel:"Explore cybersecurity technology"}
 ]}
] as const;
export const guides=sections.flatMap(s=>[...s.items]);
export type Guide=typeof guides[number];
export type GuideId=Guide["id"];
export function searchGuides(query:string){const terms=query.trim().toLowerCase().split(/\s+/).filter(Boolean);return guides.filter(g=>terms.every(t=>[g.title,g.description,g.keywords,g.code,...g.steps.map(s=>s.title+" "+s.body)].join(" ").toLowerCase().includes(t)));}
export const exampleBody=JSON.stringify({name:"Example Developer",email:"developer@example.com",category:"software-engineering",message:"This is an illustrative documentation payload."},null,2);
export const presets=[
 {id:"valid",label:"Valid example",body:exampleBody,condition:"normal"},
 {id:"invalid",label:"Invalid fields",body:JSON.stringify({name:"",email:"not-an-email",category:"example",message:"short"},null,2),condition:"normal"},
 {id:"malformed",label:"Malformed JSON",body:'{"name":',condition:"normal"},
 {id:"limited",label:"Rate limited",body:exampleBody,condition:"limited"},
 {id:"unavailable",label:"Unavailable",body:exampleBody,condition:"unavailable"}
] as const;
export type Condition="normal"|"limited"|"unavailable";
export type ApiResult={status:number;body:Record<string,unknown>};
const contactSchema=z.object({name:z.string().trim().min(1).max(120),email:z.string().email().max(254),category:z.string().max(100),message:z.string().trim().min(10).max(4000)});
export function simulateContact(raw:string,condition:Condition):ApiResult{
 if(condition==="limited")return {status:429,body:{error:"Rate limited"}};
 if(raw.length>12000)return {status:413,body:{error:"Too large"}};
 try{
  if(!contactSchema.safeParse(JSON.parse(raw)).success)return {status:400,body:{error:"Invalid input"}};
  if(condition==="unavailable")return {status:503,body:{error:"Unable to submit"}};
  return {status:201,body:{ok:true}};
 }catch{return {status:400,body:{error:"Invalid input"}};}
}
export const responses=[
 {status:201,meaning:"Created (simulated)"},{status:400,meaning:"Invalid input"},{status:413,meaning:"Too large"},{status:429,meaning:"Rate limited"},{status:503,meaning:"Unable to submit"}
] as const;
