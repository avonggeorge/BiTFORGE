// Each passage has its own tiny word model. Keep unrelated policies separate.
export const guides = {
  limit: {
    label: "Voucher limits", code: "V01",
    text: "Only one device may be signed in with a voucher at any given time.",
    examples: [
      "You can use your voucher on one device at a time.",
      "You may use your voucher on a single device at a time."
    ]
  },
  swap: {
    label: "Changing devices", code: "V02",
    text: "End the phone session before starting a new session on the laptop.",
    examples: [
      "Sign out from your phone before you sign in on your laptop.",
      "Log out from your phone before signing in on your laptop."
    ]
  },
  portal: {
    label: "Opening the portal", code: "W01",
    text: "If the login page does not appear, reconnect to Campus Wi-Fi and open a browser.",
    examples: [
      "Reconnect to the Campus Wi-Fi network and open a browser.",
      "Rejoin the Campus Wi-Fi network and launch a browser."
    ]
  },
  report: {
    label: "Reporting a fault", code: "W02",
    text: "For a persistent portal issue, give the help desk your building and device type.",
    examples: [
      "If the page still won’t load, tell the help desk your building and device type.",
      "If the portal still won’t load, give the help desk your building and device type."
    ]
  },
  payment: {
    label: "Duplicate payments", code: "P01",
    text: "For two charges on one purchase, provide both transaction references to the billing desk. Never include a PIN.",
    examples: [
      "Give the billing desk both transaction references and leave out your PIN.",
      "Send the billing desk both transaction references and never include your PIN."
    ]
  }
} as const;

type GuideKey = keyof typeof guides;
type Ticket = { label:string; question:string; sources:GuideKey[]; missing?:string };

export const tickets: Ticket[] = [
  { label:"Changing devices", question:"Can I use the same voucher on my phone and laptop? How do I switch?",
    sources:["limit","swap"] },
  { label:"Missing sign-in page", question:"The Wi-Fi sign-in page isn’t opening. What should I try, and what should I report if it still fails?",
    sources:["portal","report"] },
  { label:"Double charge", question:"I paid twice for one voucher. What should I send to billing, and when will I get my refund?",
    sources:["payment"], missing:"The guide has no refund timeline. Ask the billing team to confirm it." },
  { label:"Outage update", question:"The library Wi-Fi is down. What time will it be back?",
    sources:[], missing:"There is no repair estimate in the guides. Ask network operations for a verified update." }
];

export type Line = {words:string[]; choices:string[][]};
const start = "<start>";
const end = "<end>";

// Collect possible next words after each two-word context. Enumerate complete
// paths for this small, closed vocabulary so the visitor can replay each one.
export function continuations(examples: readonly string[]): Line[] {
  const transitions = new Map<string,Set<string>>();
  const context = (a:string,b:string)=>a+" "+b;
  for(const example of examples) {
    const tokens=[start,start,...example.split(" "),end];
    for(let i=2;i<tokens.length;i++) {
      const key=context(tokens[i-2],tokens[i-1]);
      if(!transitions.has(key)) transitions.set(key,new Set());
      transitions.get(key)!.add(tokens[i]);
    }
  }
  const lines:Line[]=[];
  function walk(previous:string, last:string, words:string[], choices:string[][], seen=new Set<string>()) {
    if(words.length>32 || lines.length>=32) return;
    const key=context(previous,last);
    if(seen.has(key)) return;
    const options=Array.from(transitions.get(key)??[]);
    for(const word of options) {
      if(word===end) lines.push({words,choices});
      else walk(last,word,[...words,word],[...choices,options],new Set(seen).add(key));
    }
  }
  walk(start,start,[],[]);
  return lines;
}

export function compose(ticket: Ticket, versions:readonly number[]) {
  return ticket.sources.map((key,i)=>{
    const guide=guides[key];
    const lines=continuations(guide.examples);
    const line=lines[(versions[i]??0)%lines.length];
    let branch=line.choices.length-1;
    while(branch>0 && line.choices[branch].length<2) branch--;
    return {guide, variants:lines.length, number:i+1, text:line.words.join(" "), prefix:line.words.slice(0,branch).join(" "),
      options:line.choices[branch], selected:line.words[branch],
      versions:line.choices[branch].map(word=>lines.findIndex(candidate=>
        candidate.words[branch]===word && candidate.words.slice(0,branch).join(" ")===line.words.slice(0,branch).join(" ")))};
  });
}

export function canExport(ticket:Ticket, checked:readonly number[]) {
  return !ticket.missing && ticket.sources.length>0 && ticket.sources.every((_,i)=>checked.includes(i+1));
}

export function exportReview(ticket:Ticket, versions:readonly number[], checked:readonly number[]) {
  if(!canExport(ticket,checked)) return "";
  const lines=compose(ticket,versions);
  return [
    "BiTFORGE | Fictional campus help desk exercise", "", "Student question", ticket.question, "",
    "Reviewed reply", ...lines.map(line=>line.text+" ["+line.number+"]"), "",
    "Guide excerpts", ...lines.map(({guide,number})=>"["+number+"] "+guide.code+" · "+guide.label+" — "+guide.text)
  ].join("\n");
}
