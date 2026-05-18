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

// 📄 REPLACE your generatePDF function with this improved version

const generatePDF = () => {
  const svgContent = svgRef.current?.outerHTML || "";

  // Build narrative insights
  const summaries = sectionScores.map(s => {
    if (s < 4) return `<p><strong>${sections[sectionScores.indexOf(s)].name}:</strong> Lower range suggests potential distance or under-engagement in this domain.</p>`;
    if (s > 6) return `<p><strong>${sections[sectionScores.indexOf(s)].name}:</strong> Elevated range suggests possible over-involvement or enmeshment tendencies.</p>`;
    return `<p><strong>${sections[sectionScores.indexOf(s)].name}:</strong> Balanced functioning in this area.</p>`;
  }).join("");

  // Overall interpretation
  let overallText = "";
  if (overallAvg < 4) {
    overallText = "Overall pattern suggests relational distance or under-connection across multiple domains.";
  } else if (overallAvg > 6) {
    overallText = "Overall pattern suggests high fusion or possible enmeshment across domains.";
  } else {
    overallText = "Overall pattern falls within a balanced, flexible range of connection and individuality.";
  }

  const html = `
    <html>
    <head>
      <title>Cohesion Spectrum Report</title>
      <style>
        body { font-family: Arial; line-height: 1.5; padding: 20px; }
        h1 { margin-bottom: 10px; }
        h2 { margin-top: 20px; }
        hr { margin: 20px 0; }
      </style>
    </head>
    <body>

      <h1>Cohesion Spectrum Assessment Report</h1>

      <h2>Overall Score</h2>
      <p><strong>${overallAvg.toFixed(2)}</strong></p>
      <p>${overallText}</p>

      <hr/>

      <h2>Relationship Profile Visualization</h2>
      ${svgContent}

      <p><strong>Legend:</strong></p>
      <p>Green shape = Your profile</p>
      <p>Blue range = Healthy balance zone (4–6)</p>

      <hr/>

      <h2>Domain Insights</h2>
      ${summaries}

      <hr/>

      <h2>Flagged Areas</h2>
      ${flags.length
        ? flags.map(f => `<p>${f}</p>`).join("")
        : "<p>No significant risks detected. Functioning appears balanced.</p>"
      }

      <hr/>

      <h2>Identity Erosion Risk</h2>
      <p>${erosionScore} responses in high-risk range (7–8).</p>
      <p>
        Higher scores here may indicate a tendency toward identity loss within the relationship,
        where personal needs, preferences, or independence may be overshadowed by the partnership.
      </p>

      <hr/>

      <h2>Summary Interpretation</h2>
      <p>
        This assessment reflects patterns of connection, independence, and identity balance.
        Healthy relationships typically demonstrate flexibility — allowing both closeness and
        autonomy depending on situational needs.
      </p>

      <p>
        Consider using this profile as a reflective tool rather than a fixed diagnosis.
        Areas outside the balanced range highlight opportunities for awareness,
        communication, and potential growth.
      </p>

    </body>
    </html>
  `;

  const win = window.open("", "_blank");
  win.document.write(html);
  win.document.close();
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
