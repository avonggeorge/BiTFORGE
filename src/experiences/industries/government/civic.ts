export type Settings={
 channel:"digital"|"assisted";
 permission:boolean;
 evidence:"verified"|"missing"|"revoked";
 attendees:12|36;
 slot:"open"|"occupied";
};
export const defaults:Settings={channel:"digital",permission:true,evidence:"verified",attendees:12,slot:"open"};
export const capacity=30;
export const presets:{label:string;settings:Settings}[]=[
 {label:"Standard request",settings:defaults},
 {label:"Assisted service",settings:{...defaults,channel:"assisted"}},
 {label:"Missing evidence",settings:{...defaults,evidence:"missing"}},
 {label:"Revoked evidence",settings:{...defaults,evidence:"revoked"}},
 {label:"Capacity exceeded",settings:{...defaults,attendees:36}},
 {label:"Slot occupied",settings:{...defaults,slot:"occupied"}},
 {label:"Permission withheld",settings:{...defaults,permission:false}},
];
type Outcome="Ready"|"Paused"|"Needs evidence"|"Needs revision"|"Waitlisted"|"Received";
type Step={name:string;status:"Passed"|"Stopped"|"Not run";detail:string};
const names=["Processing permission","Evidence verification","Published capacity rule","Slot availability"];
export function evaluate(s:Settings):{steps:Step[];outcome:Outcome}{
 const steps:Step[]=[];
 let outcome:Outcome="Ready";
 const pass=(i:number,detail:string)=>steps.push({name:names[i],status:"Passed",detail});
 const stop=(i:number,detail:string,next:Outcome)=>{steps.push({name:names[i],status:"Stopped",detail});outcome=next;};
 if(!s.permission) stop(0,"No permission to process this demo request. Pause and offer an assisted information channel.","Paused");
 else{
  pass(0,"Permission recorded for this fictional facility request only.");
  if(s.evidence!=="verified") stop(1,s.evidence==="missing"?"The required demo contact attestation is missing. Ask for corrected evidence or an assisted check.":"The source attestation is revoked. A new verified attestation is required.","Needs evidence");
  else{
   pass(1,s.channel==="digital"?"The sample contact attestation is marked verified.":"A fictional staff-assisted verification is recorded; the same service rules apply.");
   if(s.attendees>capacity) stop(2,"Requested "+s.attendees+" places exceeds the fictional room capacity of "+capacity+".","Needs revision");
   else{
    pass(2,s.attendees+" requested places fits the published demo capacity of "+capacity+".");
    if(s.slot==="occupied") stop(3,"The selected slot is occupied. The request may join the fictional waitlist.","Waitlisted");
    else{pass(3,"The slot is marked open in the example. The request can be received for confirmation.");outcome="Received";}
   }
  }
 }
 return {steps,outcome};
}
export function snapshot(s:Settings,submitted:boolean,review:boolean){
 const result=evaluate(s);
 const outcome=submitted?result.outcome:"Ready";
 const canReview=submitted&&s.permission&&["Needs evidence","Needs revision","Waitlisted"].includes(outcome);
 const reviewed=canReview&&review;
 const steps:Step[]=names.map((name,i)=>submitted&&result.steps[i]?result.steps[i]:{name,status:"Not run",detail:submitted?"Not reached because an earlier rule stopped processing.":"Awaiting submission."});
 return {steps,outcome,canReview,reviewed};
}
