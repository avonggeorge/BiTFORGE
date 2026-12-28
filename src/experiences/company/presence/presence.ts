export type Vector = readonly [number, number, number];
export const origin = { name: "Abuja, Nigeria", lat: 9.08, lon: 7.49 };
export const regions = [
 {id:"africa",name:"Africa",city:"Abuja, Nigeria",lat:9.08,lon:7.49,color:"#63efd2",status:"Starting point",title:"Rooted in Nigeria.",description:"Develop locally relevant engineering capability, with an ambition to collaborate across Africa.",priorities:["Local delivery and skills development","Resilient digital infrastructure","Technology adapted to regional needs"],href:"/services/network-infrastructure",link:"Explore infrastructure"},
 {id:"europe",name:"Europe",city:"London, United Kingdom",lat:51.51,lon:-0.13,color:"#9cbaff",status:"Prospective collaboration",title:"Engineering across borders.",description:"Explore opportunities to exchange software engineering expertise and collaborate on standards-aware digital solutions.",priorities:["Software architecture and integration","Privacy-aware engineering","Research and knowledge exchange"],href:"/services/software-engineering",link:"Explore software engineering"},
 {id:"middle-east",name:"Middle East",city:"Dubai, United Arab Emirates",lat:25.2,lon:55.27,color:"#ffce8f",status:"Prospective collaboration",title:"Infrastructure for transformation.",description:"Imagine future collaboration on modern infrastructure and enterprise technology adapted to evolving urban and business environments.",priorities:["Cloud and edge modernization","Secure enterprise integration","Resilient infrastructure design"],href:"/solutions/infrastructure-modernization",link:"Explore infrastructure modernization"},
 {id:"asia-pacific",name:"Asia-Pacific",city:"Singapore",lat:1.35,lon:103.82,color:"#d4a8ff",status:"Prospective collaboration",title:"Connecting innovation ecosystems.",description:"Explore future knowledge exchange around intelligent systems, automation and scalable digital platforms.",priorities:["Applied artificial intelligence","Automation and interoperability","Emerging technology research"],href:"/technology/artificial-intelligence",link:"Explore artificial intelligence"},
 {id:"americas",name:"Americas",city:"Toronto, Canada",lat:43.65,lon:-79.38,color:"#74dfff",status:"Prospective collaboration",title:"Build capability across time zones.",description:"Envision research and delivery relationships that support maintainable software and reliable technology operations.",priorities:["Distributed software delivery","Cloud engineering and operations","Research collaboration"],href:"/services/managed-services",link:"Explore managed services"},
] as const;
export type Region = typeof regions[number];
const DEG=Math.PI/180;
export function direction(lat:number,lon:number):Vector{
 const a=lat*DEG,b=lon*DEG;return [Math.cos(a)*Math.sin(b),Math.sin(a),Math.cos(a)*Math.cos(b)];
}
export function normalize(v:Vector):Vector{const n=Math.hypot(...v);return n>1e-9?[v[0]/n,v[1]/n,v[2]/n]:[0,0,1];}
export function arcPoint(a:Vector,b:Vector,t:number):Vector{
 const dot=Math.max(-1,Math.min(1,a[0]*b[0]+a[1]*b[1]+a[2]*b[2])),angle=Math.acos(dot),s=Math.sin(angle);
 if(s<1e-7)return normalize([a[0]*(1-t)+b[0]*t,a[1]*(1-t)+b[1]*t,a[2]*(1-t)+b[2]*t]);
 const p=Math.sin((1-t)*angle)/s,q=Math.sin(t*angle)/s;
 return normalize([a[0]*p+b[0]*q,a[1]*p+b[1]*q,a[2]*p+b[2]*q]);
}
export function focus(region:Region){const p=arcPoint(direction(origin.lat,origin.lon),direction(region.lat,region.lon),.5);return {lon:Math.atan2(p[0],p[2]),lat:Math.asin(p[1])};}
export function projection(v:Vector,lon:number,lat:number):Vector{
 const x=v[0]*Math.cos(lon)-v[2]*Math.sin(lon),z=v[0]*Math.sin(lon)+v[2]*Math.cos(lon);
 return [x,v[1]*Math.cos(lat)-z*Math.sin(lat),v[1]*Math.sin(lat)+z*Math.cos(lat)];
}
