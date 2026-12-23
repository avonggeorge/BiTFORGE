"use client";

import Image from "next/image";
import { useState } from "react";
import { forecast, periods, scenarios, toCSV, type Period, type Scenario } from "./forecast";

export function LearningArt() {
  const [run,replay] = useState(0);
  return <div className="bf-s-art" aria-hidden="true"
    onPointerEnter={e=>{if(e.pointerType==="mouse") replay(n=>n+1);}}
    onPointerDown={()=>replay(n=>n+1)}>
    <Image priority unoptimized width={1254} height={1254} src="/technology/machine-learning.webp" alt=""/>
    <svg key={run} viewBox="0 0 1254 1254" fill="none">
      <path pathLength="100" d="M265 719V520"/>
      <path pathLength="100" d="M554 798V682"/>
      <path pathLength="100" d="M860 710V434"/>
      <path pathLength="100" d="M52 547C166 593 218 277 329 315S480 505 600 432S782 155 876 207S1000 456 1200 526"/>
      {[[116,452],[278,274],[478,362],[742,227],[934,171],[1034,312],[1120,443]].map(([cx,cy],i)=>
        <circle key={i} cx={cx} cy={cy} r="9" style={{animationDelay:(i*.175)+"s"}}/>)}
    </svg>
  </div>;
}

type Rows = ReturnType<typeof forecast>["rows"];
const series = ["baseline","predicted","actual"] as const;
const labels = {predicted:"Model",actual:"Actual peak",baseline:"Last week"};
const y = (value:number)=>100-value/4;

function Chart({rows,day,select}:{rows:Rows;day:number;select:(i:number)=>void}) {
  const points=(key:typeof series[number])=>rows.map((row,i)=>(i*100+50)+","+y(row[key])).join(" ");
  return <div className="ml-chart" id="ml-plot">
    <div className="ml-row">
      <h3>Afternoon peak sessions</h3>
      <div className="ml-legend">{series.map(key=><span key={key} className={"ml-"+key}>{labels[key]}</span>)}</div>
    </div>
    <div className="ml-plot">
      {[400,300,200,100,0].map(tick=><div key={tick} className="ml-grid" aria-hidden="true" style={{top:y(tick)+"%"}}><span>{tick}</span></div>)}
      <svg aria-hidden="true" viewBox="0 0 700 100" preserveAspectRatio="none">
        <defs><linearGradient id="ml-fill" x1="0" x2="0" y1="0" y2="1">
          <stop stopColor="#54f5e6" stopOpacity=".18"/><stop offset="1" stopColor="#54f5e6" stopOpacity="0"/>
        </linearGradient></defs>
        <polygon points={"50,100 "+points("actual")+" 650,100"} fill="url(#ml-fill)"/>
        {series.map(key=><polyline className={"ml-"+key} key={key} points={points(key)}
          fill="none" stroke="currentColor" strokeWidth={key==="actual"?2.7:2} vectorEffect="non-scaling-stroke"/>)}
      </svg>
      <div className="ml-days" role="group" aria-label="Inspect a day">
        {rows.map((row,i)=><button key={row.day} aria-pressed={day===i}
          aria-label={row.day+", morning "+row.morning+", forecast "+row.predicted+", actual "+row.actual+", last week "+row.baseline}
          onClick={()=>select(i)}>
          {series.map(key=><i aria-hidden="true" key={key} className={"ml-"+key} style={{top:y(row[key])+"%"}}/>)}
          <span>{row.day.slice(0,3)}</span>
        </button>)}
      </div>
    </div>
    <p className="ml-instruction">Select a day to inspect its forecast.</p>
    <div className="ml-day" aria-live="polite" aria-atomic="true">
      <h4>{rows[day].day}</h4>
      <dl>{(["morning","predicted","actual","baseline"] as const).map(key=>
        <div key={key}><dt>{key==="morning"?"08:00":labels[key]}</dt><dd className={"ml-"+key}>{rows[day][key]}</dd></div>)}</dl>
    </div>
  </div>;
}

export function ForecastLab() {
  const [period,setPeriod]=useState<Period>(4);
  const [scenario,setScenario]=useState<Scenario>("Lecture week");
  const [day,select]=useState(1);
  const result=forecast(period,scenario);
  const {mae,baselineMae,worst}=result;
  const verdict=mae<baselineMae?"The model is closer on average.":"Last week’s peaks are closer on average.";
  return <section className="bf-s-block ml-lab" id="forecast" aria-labelledby="forecast-title">
    <p className="bf-s-label">Forecast lab · Campus Wi-Fi</p>
    <div className="ml-row">
      <h2 id="forecast-title">Can the model beat last week?</h2>
      <button className="ml-reset" onClick={()=>{setPeriod(4);setScenario("Lecture week");select(1);}}>↺ Reset</button>
    </div>
    <p className="ml-prompt">Choose how much history to train on. The model refits instantly. Switch between two fictional test weeks to see how the timetable affects its predictions.</p>
    <div className="ml-controls ml-row">
      <div className="ml-row"><span>Training history</span>
        <div className="bf-s-filters" role="group" aria-label="Training history">
          {periods.map(n=><button key={n} aria-pressed={period===n} onClick={()=>setPeriod(n)}>{n} weeks</button>)}
        </div>
      </div>
      <div className="ml-row"><span>Test week</span>
        <div className="bf-s-filters" role="group" aria-label="Test week">
          {scenarios.map(s=><button key={s} aria-pressed={scenario===s} onClick={()=>setScenario(s)}>{s}</button>)}
        </div>
      </div>
    </div>
    <div className="ml-layout">
      <Chart rows={result.rows} day={day} select={select}/>
      <div className="ml-score" role="status" aria-atomic="true">
        <h3>Mean absolute error</h3>
        <p>Average miss per day in sessions. Lower is better.</p>
        <dl>
          <div><dt>Model</dt><dd className="ml-predicted">{mae.toFixed(1)}</dd></div>
          <div><dt>Last week</dt><dd className="ml-baseline">{baselineMae.toFixed(1)}</dd></div>
        </dl>
        <h3>{verdict}</h3>
        <p>{scenario==="Late starts"?"Classes start later on weekdays. Fewer students are online at 08:00, but afternoon demand stays high.":"Morning activity tracks the afternoon peak more closely than the previous week’s figures do."}</p>
        <button onClick={()=>{select(result.rows.indexOf(worst));document.getElementById("ml-plot")?.scrollIntoView({block:"center"});}}>Inspect the biggest miss <span aria-hidden="true">↗</span></button>
        <p className="ml-miss">On {worst.day}, the model {worst.predicted>worst.actual?"overestimated":"underestimated"} the peak by {worst.modelError} sessions.</p>
      </div>
    </div>
    <div className="ml-data ml-row">
      <details>
        <summary>Inspect the fitted equation</summary>
        <p>Afternoon peak ≈ {result.intercept.toFixed(2)} + {result.slope.toFixed(3)} × morning sessions</p>
        <p>The model uses {result.training.length} training days and keeps all seven test days out of the fit. It uses full precision for the calculation, then rounds each prediction to the nearest session before scoring.</p>
      </details>
      <a className="bf-s-secondary" download={"campus-"+period+"w-"+scenario.toLowerCase().replace(" ","-")+".csv"}
        href={"data:text/csv;charset=utf-8,"+encodeURIComponent(toCSV(period,scenario))}>
        Download data (CSV) <span aria-hidden="true">↓</span>
      </a>
    </div>
    <p className="ml-caption">This browser demo uses fictional session counts. It makes one forecast each morning and does not measure live traffic or bandwidth.</p>
  </section>;
}
