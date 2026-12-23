export type Threshold = 2 | 3;
export type Decisions = Partial<Record<string, boolean>>;

type Report = {
  id: string;
  room: string;
  minute: number;
  branch: "A" | "B";
  symptom: "Offline" | "Login failed";
  note: string;
  linked: boolean;
  finding: string;
};

export const reports: Report[] = [
  { id: "B02", room: "Archives", minute: 1, branch: "B", symptom: "Offline",
    note: "The access point stopped responding. It still has power, and the monitoring log shows no restart.",
    linked: true, finding: "B02 came back when the engineer restored switch B’s uplink." },
  { id: "B03", room: "Study hall", minute: 4, branch: "B", symptom: "Offline",
    note: "The access point has no lights. A technician found that its power injector was unplugged.",
    linked: false, finding: "B03 stayed offline after the uplink repair. Reconnecting its power injector restored service." },
  { id: "B04", room: "Media lab", minute: 7, branch: "B", symptom: "Offline",
    note: "Staff only just filed this report. Their local log shows that connectivity dropped at 09:00.",
    linked: true, finding: "B04 lost connectivity at the same time as B01. Both recovered after the uplink repair." },
  { id: "A02", room: "Admin office", minute: 2, branch: "A", symptom: "Login failed",
    note: "One student cannot sign in. Other students are online through the same access point.",
    linked: false, finding: "The student’s voucher had expired. A new voucher fixed the sign-in problem." }
];

// Each row represents a pair of past reports with a known outcome.
// Fields are minutes apart, same switch, same symptom, confirmed shared fault.
type Example = readonly [number, boolean, boolean, boolean];
export const examples: Example[] = [
  [1,true,true,true], [2,true,true,true], [3,true,true,true],
  [5,true,true,false], [6,true,true,true], [9,true,true,false], [11,true,true,false],
  [1,false,false,false], [3,false,false,false], [6,false,false,false],
  [2,true,false,false], [3,false,true,false]
];

export function neighbours(report: Report) {
  return examples.map(([gap, sameSwitch, sameSymptom, linked], index) => ({
    gap, sameSwitch, sameSymptom, linked, index,
    distance: Math.abs(gap - report.minute)
      + (sameSwitch === (report.branch === "B") ? 0 : 10)
      + (sameSymptom === (report.symptom === "Offline") ? 0 : 10)
  })).sort((a,b) => a.distance - b.distance || a.index - b.index).slice(0,3);
}

export function review(threshold: Threshold, decisions: Decisions) {
  return reports.map(report => {
    const matches = neighbours(report);
    const votes = matches.filter(item => item.linked).length;
    const suggested = votes >= threshold;
    const grouped = decisions[report.id] ?? suggested;
    return { ...report, matches, votes, suggested, grouped,
      manual: decisions[report.id] !== undefined, correct: grouped === report.linked };
  });
}
