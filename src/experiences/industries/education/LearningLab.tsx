"use client";
import { useState } from "react";
import { lessons, areaUnits, areaRatio, response, advance } from "./learning";

export default function LearningLab() {
  const [index,setIndex] = useState(0);
  const [radius,setRadius] = useState<number>(2);
  const [choice,setChoice] = useState<number|null>(null);
  const [submitted,setSubmitted] = useState(false);
  const [hint,setHint] = useState(false);
  const [assisted,setAssisted] = useState(false);
  const lesson = lessons[Math.min(index, lessons.length-1)];
  const complete = index === lessons.length;
  const result = submitted ? response(lesson,choice) : "unanswered";
  const ratio = areaRatio(radius,lesson.base);
  const reset = () => {setIndex(0);setRadius(lessons[0].base);setChoice(null);setSubmitted(false);setHint(false);setAssisted(false);};
  const next = () => {
    const n = advance(index,result);
    if(n===index) return;
    setIndex(n);setChoice(null);setSubmitted(false);setHint(false);
    setRadius(lessons[Math.min(n,lessons.length-1)].base);
  };
  return <section id="learning-lab" className="bf-s-block edu-lab" aria-labelledby="learning-title">
    <p className="bf-s-label">Interactive virtual observatory</p>
    <h2 id="learning-title">Learn by experimenting.</h2>
    <p className="edu-intro">Explore the geometry of a telescope aperture. Change its radius, see the area respond, and work through three challenges with adaptive, rule-based feedback.</p>
    <div className="edu-workbench">
      <div className="edu-model">
        <div className="edu-panel-head"><h3>Aperture simulator</h3><span>Circle geometry</span></div>
        <div className="edu-observatory" aria-hidden="true"><div className="edu-sky-grid"/><div className="edu-disk edu-reference" style={{width:`${lesson.base/8*62}%`}}/><div className="edu-disk edu-current" style={{width:`${radius/8*62}%`}}/><div className="edu-cross"/><span className="edu-radius-tag">r = {radius}</span></div>
        <div className="edu-legend"><span><i/>Current aperture</span><span><i/>Reference radius {lesson.base}</span></div>
        <label className="edu-slider">Aperture radius <strong>{radius} units</strong><input type="range" min={1} max={8} step={1} value={radius} onChange={e=>setRadius(Number(e.target.value))}/></label>
        <div className="edu-metrics" aria-live="polite"><div><span>Reference area</span><strong>{areaUnits(lesson.base)}π</strong></div><div><span>Current area</span><strong>{areaUnits(radius)}π</strong></div><div><span>Area ratio</span><strong>{Number(ratio.toFixed(2))}×</strong></div></div>
        <p className="edu-small">Area = πr² · Dimensions are illustrative units. This model explores geometry, not optical performance.</p>
      </div>
      <div className="edu-tutor">
        <div className="edu-panel-head"><h3>Learning pathway</h3><span>{complete ? "Complete" : `Challenge ${index+1} of ${lessons.length}`}</span></div>
        <ol className="edu-progress" aria-label="Challenge progress">{lessons.map((l,i)=><li key={l.title} data-state={i<index?"done":i===index?"active":"pending"} aria-current={i===index?"step":undefined}><span>{i<index?"✓":i+1}</span>{l.title}</li>)}</ol>
        {complete ? <div className="edu-complete" role="status"><h3>Exploration complete.</h3><p>You solved all three questions in this session. Review the steps with your educator, or try again to reinforce the relationship between radius and area.</p><p>{assisted?"You used optional learning support.":"You completed the questions without opening a hint."} Hints do not affect access to the next challenge.</p><button className="edu-primary" onClick={reset}>Restart lab</button></div> : <>
          <h3 className="edu-question">{lesson.prompt}</h3>
          <fieldset className="edu-choices"><legend className="sr-only">Select your answer</legend>{lesson.choices.map(v=><label key={v} data-selected={choice===v}><input type="radio" name="orbit-answer" checked={choice===v} onChange={()=>{setChoice(v);setSubmitted(false);}} disabled={result==="correct"}/>{v}{index===2?" units":"×"}</label>)}</fieldset>
          <div className="edu-actions"><button className="edu-primary" disabled={choice===null||result==="correct"} onClick={()=>setSubmitted(true)}>Check answer</button><button onClick={()=>{setHint(v=>!v);setAssisted(true);}} aria-expanded={hint}> {hint?"Hide hint":"Show hint"}</button></div>
          {hint&&<p className="edu-hint">{lesson.hint}</p>}
          <div className="edu-feedback" data-result={result} role="status">{result==="correct"?<><strong>Correct.</strong><p>{lesson.explanation}</p></>:result==="retry"?<><strong>Try another approach.</strong><p>{lesson.hint} Change the radius in the model, then select a new answer.</p></>:<p>Use the simulator to test your prediction, then check an answer.</p>}</div>
          <div className="edu-actions"><button className="edu-primary" onClick={next} disabled={result!=="correct"}>{index===lessons.length-1?"Finish exploration":"Next challenge"} →</button><button onClick={reset}>Reset lab</button></div>
        </>}
      </div>
    </div>
    <p className="edu-note">This local educational demonstration uses fixed questions and transparent rules; it does not use a live AI tutor, collect student records, grade learners or certify mastery.</p>
  </section>;
}
