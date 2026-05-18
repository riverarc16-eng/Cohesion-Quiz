"use client";
import { useState, useRef } from "react";

const sections = [
  { name: "Emotional Bonding", questions: [
    "We feel emotionally connected and loyal to each other.",
    "I feel free to have emotional experiences independently.",
    "Disagreements do not threaten our connection.",
    "I feel pressured to prioritize the relationship above everything else."
  ]},
  { name: "Time & Space", questions: [
    "We balance time together and apart well.",
    "I have guilt-free alone time.",
    "Personal space is respected.",
    "Time apart causes discomfort."
  ]},
  { name: "Social Life", questions: [
    "I maintain friendships outside the relationship.",
    "We share meaningful activities.",
    "I pursue hobbies independently.",
    "Our social life revolves mostly around each other."
  ]},
  { name: "Decision-Making", questions: [
    "We make decisions collaboratively.",
    "I can make decisions independently.",
    "My preferences are respected.",
    "I tend to defer to my partner."
  ]},
  { name: "Identity", questions: [
    "I have a clear sense of self outside the relationship.",
    "I know my own needs and preferences.",
    "I feel influenced but not lost.",
    "My identity feels dependent on my partner."
  ]}
];

export default function CohesionQuiz() {
  const totalQuestions = sections.flatMap(s => s.questions);
  const [answers, setAnswers] = useState(Array(totalQuestions.length).fill(4));
  const [submitted, setSubmitted] = useState(false);
  const svgRef = useRef(null);

  const handleChange = (i, v) => {
    const copy = [...answers];
    copy[i] = Number(v);
    setAnswers(copy);
  };

  const avg = arr => arr.reduce((a,b)=>a+b,0)/arr.length;
  const overallAvg = avg(answers);

  let idx=0;
  const sectionScores = sections.map(s=>{
    const vals=s.questions.map(()=>answers[idx++]);
    return avg(vals);
  });

  const radius = 100;
  const center = 120;

  const toPoint = (value, index) => {
    const angle = (Math.PI*2/sections.length)*index;
    const r = (value/8)*radius;
    return {
      x: center + r*Math.cos(angle - Math.PI/2),
      y: center + r*Math.sin(angle - Math.PI/2)
    };
  };

  const points = sectionScores.map((v,i)=> toPoint(v,i));
  const polygonPoints = points.map(p=>`${p.x},${p.y}`).join(" ");

  const generatePDF = () => {
    const svg = svgRef.current?.outerHTML || "";
    const win = window.open("");
    win.document.write(`<h1>Report</h1>${svg}`);
    win.print();
  };

  return (
    <div style={{ maxWidth: 600, margin: "auto" }}>

      <h1>Cohesion Spectrum Assessment</h1>

      {!submitted && (
        <div>
          {totalQuestions.map((q,i)=>(
            <div key={i}>
              <p>{q}</p>
              <input
                type="range"
                min="1"
                max="8"
                value={answers[i]}
                onChange={(e)=>handleChange(i,e.target.value)}
              />
              <p>{answers[i]}</p>
            </div>
          ))}
          <button onClick={()=>setSubmitted(true)}>See Results</button>
        </div>
      )}

      {submitted && (
        <div>
          <h2>Score: {overallAvg.toFixed(2)}</h2>

          <svg ref={svgRef} width="260" height="260">
            <polygon points={polygonPoints} fill="green" opacity="0.4"/>
            {points.map((p,i)=>(
              <circle key={i} cx={p.x} cy={p.y} r="4"/>
            ))}
          </svg>

          <button onClick={generatePDF}>Download Report</button>
          <button onClick={()=>setSubmitted(false)}>Retake</button>
        </div>
      )}
    </div>
  );
}
``
