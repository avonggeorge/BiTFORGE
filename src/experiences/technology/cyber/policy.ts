// Fictional access gateway. No network traffic is sent.
export const roles = [
  {id:"guest",name:"Guest"},
  {id:"staff",name:"Staff"},
  {id:"admin",name:"Network admin"}
] as const;
export const resources = [
  {id:"internet",name:"Internet",detail:"Public web access"},
  {id:"portal",name:"Learning portal",detail:"Public learning resources"},
  {id:"records",name:"Staff records",detail:"Restricted personnel data"},
  {id:"console",name:"Network console",detail:"Infrastructure administration"}
] as const;
export type Role = typeof roles[number]["id"];
export type Resource = typeof resources[number]["id"];
export type Controls = {segment:boolean; roleAccess:boolean; verify:boolean};
export const controls = [
  {id:"segment",label:"Separate guest traffic",detail:"Deny guests access to both private resources."},
  {id:"roleAccess",label:"Enforce resource roles",detail:"Permit staff records only for staff and the console only for network admins."},
  {id:"verify",label:"Require verified sessions",detail:"Deny private resource requests from unverified sessions."}
] as const;
export const defaults = {policy:{segment:true,roleAccess:false,verify:false},verified:true,role:"staff" as Role,resource:"console" as Resource};
export function isPrivate(resource:Resource) {return resource==="records"||resource==="console";}
export function roleMatches(role:Role,resource:Resource) {
  return resource==="records"?role==="staff":resource==="console"?role==="admin":true;
}
export function expected(role:Role,resource:Resource,verified:boolean) {
  return !isPrivate(resource)||(verified&&roleMatches(role,resource));
}
export function evaluate(policy:Controls,role:Role,resource:Resource,verified:boolean) {
  const rules= [
    {id:"segment",label:"Guest separation",blocked:policy.segment&&role==="guest"&&isPrivate(resource)},
    {id:"role",label:"Resource role",blocked:policy.roleAccess&&!roleMatches(role,resource)},
    {id:"verify",label:"Session verification",blocked:policy.verify&&!verified&&isPrivate(resource)}
  ];
  const allowed=!rules.some(rule=>rule.blocked);
  const target=expected(role,resource,verified);
  return {allowed,target,rules,outcome:allowed===target?"match":allowed?"excess":"disrupted"};
}
export function inspect(policy:Controls,verified:boolean) {
  const cells=roles.flatMap(role=>resources.map(resource=>({role:role.id,resource:resource.id,...evaluate(policy,role.id,resource.id,verified)})));
  return {cells,excess:cells.filter(c=>c.outcome==="excess").length,disrupted:cells.filter(c=>c.outcome==="disrupted").length,matched:cells.filter(c=>c.outcome==="match").length};
}
