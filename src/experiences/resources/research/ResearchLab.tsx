"use client";
import {useState} from "react";
import {runStudy,toCsv,type ModelResult} from "./models";
import type {Study} from "./studies";
export function ResultChart({chart}:{chart:ModelResult["chart"]}){
 return <figure className="rs-chart" aria-label={chart.title}><figcaption><h3>{chart.title}</h3><span>{chart.unit} · zero-based scale to {chart.max}</span></figcaption><div className="rs-legend"><span><i className="rs-a"/>{chart.aLabel}</span><span><i className="rs-b"/>{chart.bLabel}</span></div><div className="rs-chart-rows">{chart.rows.map(row=><div className="rs-chart-row" key={row.label}><span className="rs-axis-label">{row.label}</span><div className="rs-pair"><div className="rs-bar-line"><div className="rs-track"><span className="rs-a" style={{width:100*row.a/chart.max+"%"}}/></div><span>{row.a}</span></div><div className="rs-bar-line"><div className="rs-track"><span className="rs-b" style={{width:100*row.b/chart.max+"%"}}/></div><span>{row.b}</span></div></div></div>)}</div></figure>;
}
export default function ResearchLab({study}:{study:Study}){
 const [a,setA]=useState<number>((study.controls[0].values[study.controls[0].initial]??study.controls[0].values[0]));
 const [b,setB]=useState<number>((study.controls[1].values[study.controls[1].initial]??study.controls[1].values[0]));
 const [exported,setExported]=useState(false);
 const result=runStudy(study.id,a,b);
 function reset(){setA((study.controls[0].values[study.controls[0].initial]??study.controls[0].values[0]));setB((study.controls[1].values[study.controls[1].initial]??study.controls[1].values[0]));setExported(false);}
 function download(){const blob=new Blob([toCsv(result)],{type:"text/csv;charset=utf-8"});const url=URL.createObjectURL(blob);const link=document.createElement("a");link.href=url;link.download="bitforge-"+study.slug+"-"+a+"-"+b+".csv";document.body.appendChild(link);link.click();link.remove();window.setTimeout(()=>URL.revokeObjectURL(url),1000);setExported(true);}
 return <section className="rs-section rs-lab" id="experiment" aria-labelledby="rs-lab-title"><div className="rs-section-head"><div><p className="rs-kicker">Interactive experiment</p><h2 id="rs-lab-title">Test the hypothesis.</h2></div><p>Adjust the parameters to recompute the deterministic model. Results are generated in your browser from the stated synthetic inputs.</p></div>
 <div className="rs-console"><div className="rs-controls">{study.controls.map((c,i)=><fieldset key={c.label}><legend>{c.label}</legend><div>{c.values.map((v,j)=><button key={v} type="button" aria-pressed={(i===0?a:b)===v} onClick={()=>{(i===0?setA:setB)(v);setExported(false);}}>{c.labels[j]}</button>)}</div></fieldset>)}<button className="rs-reset" type="button" onClick={reset}>Reset experiment ↺</button></div>
 <div className="rs-metrics" aria-live="polite">{result.metrics.map(m=><article key={m.label}><p>{m.label}</p><strong>{m.value}</strong><span>{m.detail}</span></article>)}</div>
 <div className="rs-result-layout"><ResultChart chart={result.chart}/><div className="rs-finding" aria-live="polite"><p className="rs-kicker">Modeled result</p><h3>What this run shows.</h3><p>{result.finding}</p><p>{study.interpretation}</p><button type="button" className="rs-download" onClick={download}>Download current run CSV ↓</button><p className="rs-export-note" role="status">{exported?"CSV download requested.":"CSV includes synthetic run records and selected parameters."}</p></div></div>
 <div className="rs-table-section"><div className="rs-table-head"><h3>Results table</h3><p>Values in the chart and underlying run are reproducible.</p></div><div className="rs-table-scroll" tabIndex={0} role="region" aria-label="Experimental results table"><table><thead><tr>{result.headers.map(h=><th scope="col" key={h}>{h}</th>)}</tr></thead><tbody>{result.rows.map((row,i)=><tr key={i}>{row.map((v,j)=>j===0?<th scope="row" key={j}>{v}</th>:<td key={j}>{v}</td>)}</tr>)}</tbody></table></div></div>
 <div className="rs-limit"><h3>Limitations</h3><p>{study.limits}</p></div></div></section>;
}
