// Public examples only. No credentials, connections or writes to external systems.
export const samples = {
  network: {
    label:"Abuja outage", source:"Network monitor", ticket:"NET-042",
    event:{event_id:"evt-abuja-0908", type:"link.down", asset:"Abuja fibre", time_wat:"09:08",
      detail:"12 staff cannot open the order system.", internal_note:"Check carrier maintenance notes."},
  },
  cloud: {
    label:"Cloud costs", source:"Cloud billing", ticket:"QA-016",
    event:{event_id:"evt-qa-1005", type:"usage.increase", asset:"QA servers", time_wat:"10:05",
      detail:"Weekly compute rose from 120 to 240 server hours.", internal_note:"Review the test deployment log."},
  },
} as const;

export type Source = keyof typeof samples;
export const tests = {
  normal:"Normal delivery",
  expired:"Expired access",
  lost:"Lost response",
} as const;
export type Test = keyof typeof tests;
type EventData = typeof samples[Source]["event"];

export function mapEvent(event:EventData) {
  const network = event.type==="link.down";
  return {
    external_id:event.event_id,
    summary:network ? event.asset+" unavailable" : "Weekly usage doubled for "+event.asset,
    queue:network?"Network operations":"Cloud operations",
    reported_at:event.time_wat+" WAT",
    description:event.detail,
  };
}

type Phase = "ready" | "blocked" | "renewed" | "unknown" | "created" | "matched";
export type Run = {
  source:Source;
  test:Test;
  phase:Phase;
  attempts:number;
  ticket:{id:string; fields:ReturnType<typeof mapEvent>} | null;
  history:string[];
};
export function begin(source:Source,test:Test):Run {
  return {source,test,phase:"ready",attempts:0,ticket:null,history:[]};
}

export function advance(run:Run):Run {
  const {phase,test,source}=run;
  if (phase==="matched") return run;
  const log=(message:string)=>[...run.history,message];
  if (phase==="blocked") {
    return {...run,phase:"renewed",history:log("Renewed access for this simulation.")};
  }
  const attempts=run.attempts+1;
  if (phase==="ready" && test==="expired") {
    return {...run,phase:"blocked",attempts,history:log("401 · Access expired. The desk refused the request.")};
  }
  const sample=samples[source];
  const fields=mapEvent(sample.event);
  // A lost reply affects the sender's view, not the ticket already stored by the desk.
  if (run.ticket?.fields.external_id===fields.external_id) {
    return {...run,phase:"matched",attempts,history:log("200 · Matched "+run.ticket.id+" by event ID.")};
  }
  const ticket={id:sample.ticket,fields};
  if (phase==="ready" && test==="lost") {
    return {...run,phase:"unknown",ticket,attempts,history:log("Timeout · The sender received no confirmation.")};
  }
  return {...run,phase:"created",ticket,attempts,history:log("201 · Created "+ticket.id+" for "+fields.queue+".")};
}

export const guidance:Record<Phase,{title:string; text:string; action:string; api:string}>={
  ready:{title:"Ready to send",text:"Send the sample event to create a service desk ticket.",action:"Send event",api:"Ready"},
  blocked:{title:"Access expired",text:"The API rejected the request before it reached the desk. Renew the simulated access first.",action:"Renew access",api:"401 · Rejected"},
  renewed:{title:"Access renewed",text:"The alert is still waiting. Retry it with the original event ID.",action:"Retry delivery",api:"Ready to retry"},
  unknown:{title:"Confirmation lost",text:"The desk saved the ticket, but the sender timed out. Retry with the same event ID so the desk can find its first copy.",action:"Retry delivery",api:"No reply"},
  created:{title:"Ticket created",text:"The desk confirmed delivery. Send the same event again to see how it handles a duplicate.",action:"Send again",api:"201 · Created"},
  matched:{title:"Existing ticket found",text:"The desk recognised the event ID and returned the existing ticket. The team has one task to handle.",action:"Run again",api:"200 · Matched"},
};
