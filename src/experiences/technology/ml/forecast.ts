export const periods = [2,4,6] as const;
export type Period = typeof periods[number];
export const scenarios = ["Lecture week", "Late starts"] as const;
export type Scenario = typeof scenarios[number];
export const days = ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"] as const;

// Fictional daily pairs of concurrent sessions at 08:00 and the peak from noon to 18:00.
type Pair = readonly [morning: number, peak: number];
export const history: readonly (readonly Pair[])[] = [
  [[110,265],[130,325],[94,225],[119,290],[80,202],[42,128],[26,84]],
  [[118,278],[105,260],[136,315],[102,261],[91,220],[36,102],[29,99]],
  [[104,225],[139,292],[122,269],[96,210],[82,189],[41,106],[36,100]],
  [[145,310],[119,254],[101,220],[134,281],[90,200],[60,143],[40,104]],
  [[110,216],[151,300],[135,275],[123,245],[95,202],[68,142],[43,102]],
  [[136,270],[111,225],[138,280],[155,309],[81,170],[48,113],[39,90]]
];
// Alternative seventh weeks. Neither is included in training or the baseline.
export const samples: Record<Scenario, readonly Pair[]> = {
  "Lecture week": [[103,216],[165,322],[108,228],[148,279],[127,255],[67,145],[36,81]],
  "Late starts": [[59,265],[48,239],[81,286],[73,315],[52,190],[50,109],[37,89]]
};

export function fit(rows: readonly Pair[]) {
  const meanX = rows.reduce((sum,[x])=>sum+x,0)/rows.length;
  const meanY = rows.reduce((sum,[,y])=>sum+y,0)/rows.length;
  let covariance=0, variance=0;
  for(const [x,y] of rows) {
    covariance += (x-meanX)*(y-meanY);
    variance += (x-meanX)**2;
  }
  const slope = variance ? covariance/variance : 0;
  return {slope, intercept:meanY-slope*meanX};
}

export function forecast(period: Period, scenario: Scenario) {
  const training = history.slice(-period).flat();
  const {slope,intercept} = fit(training);
  const rows = samples[scenario].map(([morning,actual],i)=>{
    const predicted = Math.round(intercept+slope*morning);
    const baseline = history[history.length-1][i][1];
    return {day:days[i], morning, predicted, baseline, actual,
      modelError:Math.abs(predicted-actual), baselineError:Math.abs(baseline-actual)};
  });
  const mae = rows.reduce((sum,row)=>sum+row.modelError,0)/rows.length;
  const baselineMae = rows.reduce((sum,row)=>sum+row.baselineError,0)/rows.length;
  const worst = rows.reduce((a,b)=>a.modelError>=b.modelError?a:b);
  return {training, slope, intercept, rows, mae, baselineMae, worst};
}

export function toCSV(period: Period, scenario: Scenario) {
  const {training,rows}=forecast(period,scenario);
  return [
    "Split,Week,Day,08:00 sessions,Afternoon peak,Model,Previous week,Model absolute error,Baseline absolute error",
    ...training.map(([x,y],i)=>["Training",history.length-period+1+Math.floor(i/7),days[i%7],x,y,"","","",""].join(",")),
    ...rows.map(r=>[scenario,7,r.day,r.morning,r.actual,r.predicted,r.baseline,r.modelError,r.baselineError].join(","))
  ].join("\r\n")+"\r\n";
}
