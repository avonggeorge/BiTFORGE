// All entries are fictional and public. This browser preview is not an access control.
export const roles = ["Operations", "Finance", "Audit"] as const;
export type Role = typeof roles[number];

type Entry = {
  time: string;
  title: string;
  owner: string;
  body: string;
  readers: readonly Role[];
};
export type Case = {
  id: string;
  name: string;
  question: string;
  entries: Entry[];
  next: string;
  source: string;
  href: string;
  scope: Record<Role, string>;
};

const review: Role[] = ["Operations", "Audit"];
export const cases: Case[] = [
  {
    id: "NET-042", name: "Abuja outage",
    question: "Can the branch take orders again?",
    entries: [
      {time:"09:08", title:"Incident report", owner:"Service desk", readers:review,
        body:"Twelve staff in Abuja can’t open the order system. Kano and Lagos can still submit orders. The Abuja gateway responds, but its fibre link is down."},
      {time:"09:14", title:"Switch approval", owner:"Network lead", readers:review,
        body:"The backup LTE link reached the order system in 68 ms during an isolated test. The network lead approved a temporary switch for order traffic."},
      {time:"09:17", title:"Routing change", owner:"Network engineer", readers:["Operations"],
        body:"The engineer moved Abuja order traffic from primary fibre to backup LTE. The carrier ticket stays open until the team tests the repaired fibre link."},
      {time:"09:23", title:"Test order", owner:"Abuja branch", readers:review,
        body:"The order system saved test order BF-1042 exactly once over LTE. Staff can take orders again. The test confirms service on the backup link only."},
    ],
    next:"Before switching back, confirm the carrier repair and test the primary fibre link.",
    source:"Trace the outage in BitCore", href:"/products/bitcore",
    scope:{
      Operations:"The network team needs the routing change and the test result before switching the branch back to fibre.",
      Finance:"This incident has no billing records. Finance has no access to this case in the example.",
      Audit:"Reviewers can check who approved the switch and whether it worked. Only Operations sees the routing instructions.",
    },
  },
  {
    id: "QA-016", name: "Cloud costs",
    question: "Why did the weekly compute bill double?",
    entries: [
      {time:"10:05", title:"Usage report", owner:"Cloud analyst", readers:roles,
        body:"Three QA servers ran for 240 hours combined, up from 120. At a fictional ₦200 per server hour, weekly compute rose from ₦24,000 to ₦48,000."},
      {time:"11:20", title:"Schedule approval", owner:"QA lead", readers:roles,
        body:"The QA lead confirmed the weekday testing window runs from 08:00 to 16:00 WAT and approved restoring the afternoon shutdown."},
      {time:"11:36", title:"Job settings", owner:"Platform engineer", readers:["Operations"],
        body:"The engineer restored the weekday stop job for QA-01, QA-02 and QA-03. The job now targets the test environment only. Production stays online."},
      {time:"16:05", title:"Shutdown check", owner:"Cloud analyst", readers:roles,
        body:"All three test servers stopped at 16:00 WAT. Five eight-hour days would total 120 server hours and ₦24,000 in compute. The next bill will show actual usage."},
    ],
    next:"Compare the next full week of compute charges with the ₦24,000 estimate. Storage, transfers and taxes are excluded.",
    source:"Model the bill in BitCloud", href:"/products/bitcloud",
    scope:{
      Operations:"The platform team can inspect the job settings and verify that the correct servers stopped.",
      Finance:"Finance can match the usage report to the approved hours and shutdown check without seeing server names or job settings.",
      Audit:"Reviewers can compare the approved window with the observed shutdown. The job configuration stays with Operations.",
    },
  },
];

// Generate the file from permitted entries only, independently of the selected timeline item.
export function preview(record: Case, role: Role) {
  const entries = record.entries.filter(item => item.readers.includes(role));
  const text = entries.length ? [
    "BiTFORGE · BitVault · FICTIONAL SAMPLE",
    record.id + " · " + record.name + " · " + role + " · WAT",
    ...entries.map(e => e.time + " · " + e.title + " · " + e.owner + "\n" + e.body),
  ].join("\n\n") + "\n" : null;
  return { entries, text };
}
