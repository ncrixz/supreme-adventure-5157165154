import { useState, useRef } from "react";

const BASE = "https://zyla-marketplace.s3.amazonaws.com/api-exercise/exercise_";
const G = (id) => `${BASE}${id}.gif`;

const EXERCISES = [
  {
    key: "jumping-jacks",
    name: "Jumping Jacks",
    gif: G(841),
    reps: "40 sec", tags: ["Cardio"],
    days: ["day1","day5"],
    tip: "Keep arms straight. Land softly on balls of feet. Pace yourself.",
  },
  {
    key: "high-knees",
    name: "High Knees",
    gif: G(2400),
    reps: "30 sec", tags: ["Belly","Cardio"],
    days: ["day1"],
    tip: "Drive knees to hip height. March instead if you get breathless.",
  },
  {
    key: "burpee",
    name: "Burpee (No Jump)",
    gif: G(3621),
    reps: "30 sec", tags: ["Full Body"],
    days: ["day1","day5"],
    tip: "Step feet back one at a time — no jumping needed. Beginner safe.",
  },
  {
    key: "mountain-climber",
    name: "Mountain Climbers",
    gif: G(1397),
    reps: "30 sec", tags: ["Belly"],
    days: ["day1"],
    tip: "Keep hips level with shoulders. Drive knees fast alternately to chest.",
  },
  {
    key: "crunch",
    name: "Crunches",
    gif: G(3297),
    reps: "15 reps", tags: ["Belly"],
    days: ["day1"],
    tip: "Don't pull your neck. Press lower back flat into mat. Curl chest up.",
  },
  {
    key: "bicycle-crunch",
    name: "Bicycle Crunches",
    gif: G(3748),
    reps: "20 reps", tags: ["Belly"],
    days: ["day1","day5"],
    tip: "Best exercise for belly fat. Go slow — feel the burn on the sides.",
  },
  {
    key: "leg-raise",
    name: "Leg Raises",
    gif: G(3269),
    reps: "12 reps", tags: ["Lower Belly"],
    days: ["day1"],
    tip: "Keep lower back flat on mat. Lower legs slowly — don't drop them.",
  },
  {
    key: "plank",
    name: "Plank Hold",
    gif: G(1409),
    reps: "20–40 sec", tags: ["Core"],
    days: ["day1","day5"],
    tip: "Elbows under shoulders. Body straight like a board. Breathe steadily.",
  },
  {
    key: "russian-twist",
    name: "Russian Twists",
    gif: G(2355),
    reps: "20 twists", tags: ["Belly Sides"],
    days: ["day1"],
    tip: "Lean back 45°. Rotate shoulder-to-shoulder, not just arms.",
  },
  {
    key: "push-up",
    name: "Push-Ups",
    gif: G(1476),
    reps: "10–15 reps", tags: ["Chest"],
    days: ["day2","day5"],
    tip: "Knees-down push-ups are fine to start. Keep body in a straight line.",
  },
  {
    key: "wide-push-up",
    name: "Wide Push-Ups",
    gif: G(1477),
    reps: "10 reps", tags: ["Chest","Underarm"],
    days: ["day2"],
    tip: "Hands wider than shoulders. Targets outer chest and armpit fat.",
  },
  {
    key: "tricep-dip",
    name: "Tricep Dips",
    gif: G(2261),
    reps: "12 reps", tags: ["Underarm"],
    days: ["day2"],
    tip: "Fingers forward, elbows go straight back. Best exercise for underarm fat.",
  },
  {
    key: "arm-circle",
    name: "Arm Circles",
    gif: G(3665),
    reps: "40 total", tags: ["Shoulder"],
    days: ["day2"],
    tip: "20 forward big circles, 20 backward. Arms fully extended the whole time.",
  },
  {
    key: "superman",
    name: "Superman Hold",
    gif: G(2867),
    reps: "10 reps", tags: ["Back"],
    days: ["day2"],
    tip: "Lie face down. Lift arms and legs off mat. Hold 2–3 sec each rep.",
  },
  {
    key: "squat",
    name: "Squats",
    gif: G(1454),
    reps: "15 reps", tags: ["Full Body"],
    days: ["day5"],
    tip: "Feet shoulder-width. Sit back like into a chair. Knees over toes.",
  },
];

const DAYS = {
  day1: { label:"Day 1 & 3", sub:"Cardio + Core", icon:"🔥",
    sections:[
      { title:"🔥 Cardio Burst", badge:"3 Rounds · 30–40 sec each",
        keys:["jumping-jacks","high-knees","burpee","mountain-climber"] },
      { title:"💥 Core Attack", badge:"3 Rounds · Belly Focus",
        keys:["crunch","bicycle-crunch","leg-raise","plank","russian-twist"] },
    ]},
  day2: { label:"Day 2", sub:"Chest + Arms", icon:"💪",
    sections:[
      { title:"💪 Chest & Arms", badge:"3 Rounds · 60 sec rest",
        keys:["push-up","wide-push-up","tricep-dip","arm-circle","superman"] },
    ]},
  day5: { label:"Friday", sub:"Full Body", icon:"⚡",
    sections:[
      { title:"⚡ Full Body Circuit", badge:"3 Rounds · Max Burn",
        keys:["jumping-jacks","squat","push-up","bicycle-crunch","burpee","plank"] },
    ]},
};

const TAGS = {
  Belly:{bg:"rgba(239,68,68,.15)",color:"#fca5a5",border:"rgba(239,68,68,.3)"},
  "Lower Belly":{bg:"rgba(239,68,68,.15)",color:"#fca5a5",border:"rgba(239,68,68,.3)"},
  "Belly Sides":{bg:"rgba(239,68,68,.15)",color:"#fca5a5",border:"rgba(239,68,68,.3)"},
  Chest:{bg:"rgba(59,130,246,.15)",color:"#93c5fd",border:"rgba(59,130,246,.3)"},
  Underarm:{bg:"rgba(59,130,246,.15)",color:"#93c5fd",border:"rgba(59,130,246,.3)"},
  Cardio:{bg:"rgba(249,115,22,.15)",color:"#fdba74",border:"rgba(249,115,22,.3)"},
  "Full Body":{bg:"rgba(34,197,94,.12)",color:"#86efac",border:"rgba(34,197,94,.25)"},
  Core:{bg:"rgba(34,197,94,.12)",color:"#86efac",border:"rgba(34,197,94,.25)"},
  Back:{bg:"rgba(168,85,247,.12)",color:"#c4b5fd",border:"rgba(168,85,247,.25)"},
  Shoulder:{bg:"rgba(234,179,8,.12)",color:"#fde68a",border:"rgba(234,179,8,.25)"},
};

function Tag({ label }) {
  const s = TAGS[label] || TAGS.Core;
  return (
    <span style={{display:"inline-block",fontSize:9,fontWeight:800,letterSpacing:.5,textTransform:"uppercase",padding:"2px 7px",borderRadius:20,marginRight:4,background:s.bg,color:s.color,border:`1px solid ${s.border}`}}>
      {label}
    </span>
  );
}

function GifCard({ ex }) {
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState(false);
  const [open, setOpen] = useState(false);

  const steps = [
    "Set your position and brace your core before the first rep.",
    `Perform ${ex.reps} using controlled tempo and full range of motion.`,
    "Exhale on effort, inhale on return, and keep your neck relaxed.",
    "Rest 20–40 seconds, then repeat for the next round.",
  ];

  const precautions = [
    "Stop immediately if you feel sharp pain, dizziness, or joint instability.",
    "Keep spine neutral and avoid jerky momentum-based reps.",
    "Scale down (slower pace / fewer reps) if your form starts breaking.",
    "Sip water between rounds and avoid holding your breath.",
  ];

  return (
    <div style={{borderBottom:"1px solid rgba(42,51,72,.5)",background:open?"rgba(249,115,22,.03)":"transparent"}}>
      <div style={{display:"flex",gap:12,alignItems:"flex-start",padding:"12px 14px"}}>
        <button
          onClick={() => setOpen(o => !o)}
          style={{width:110,height:110,borderRadius:12,flexShrink:0,background:"#0d0f14",border:"1px solid #2a3348",overflow:"hidden",position:"relative",display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",padding:0}}
          aria-label={`Toggle full view for ${ex.name}`}
        >
          {!loaded && !error && (
            <div style={{display:"flex",flexDirection:"column",alignItems:"center",gap:6}}>
              <div style={{width:22,height:22,border:"3px solid #2a3348",borderTop:"3px solid #f97316",borderRadius:"50%",animation:"spin 0.8s linear infinite"}}/>
              <span style={{fontSize:9,color:"#64748b"}}>Loading...</span>
            </div>
          )}
          {error && (
            <div style={{textAlign:"center",padding:8}}>
              <div style={{fontSize:30}}>🏋️</div>
              <div style={{fontSize:9,color:"#64748b",marginTop:4}}>{ex.name}</div>
            </div>
          )}
          <img
            src={ex.gif}
            alt={ex.name}
            onLoad={() => setLoaded(true)}
            onError={() => setError(true)}
            style={{position:"absolute",inset:0,width:"100%",height:"100%",objectFit:"cover",display:loaded?"block":"none"}}
          />
        </button>
        <div style={{flex:1,minWidth:0}}>
          <div style={{display:"flex",alignItems:"flex-start",justifyContent:"space-between",gap:4,marginBottom:6}}>
            <span style={{fontWeight:700,color:"#fff",fontSize:14,lineHeight:1.3}}>{ex.name}</span>
            <button
              onClick={() => setOpen(o => !o)}
              style={{fontSize:12,color:"#94a3b8",flexShrink:0,marginTop:1,background:"transparent",border:"1px solid #2a3348",borderRadius:7,padding:"3px 8px",cursor:"pointer"}}
            >
              {open ? "Hide details" : "Show details"}
            </button>
          </div>
          <div style={{marginBottom:7,flexWrap:"wrap"}}>{ex.tags.map(t => <Tag key={t} label={t}/>)}</div>
          <span style={{display:"inline-block",background:"rgba(249,115,22,.12)",border:"1px solid rgba(249,115,22,.3)",color:"#f97316",borderRadius:8,padding:"4px 12px",fontSize:13,fontWeight:800}}>{ex.reps}</span>
        </div>
      </div>
      {open && (
        <div style={{margin:"0 14px 14px",background:"rgba(249,115,22,.07)",border:"1px solid rgba(249,115,22,.2)",borderRadius:10,padding:12}}>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))",gap:14,alignItems:"start"}}>
            <div style={{height:220,borderRadius:10,overflow:"hidden",border:"1px solid #2a3348",background:"#0d0f14"}}>
              <img src={ex.gif} alt={`${ex.name} full view`} style={{width:"100%",height:"100%",objectFit:"cover"}} />
            </div>
            <div style={{display:"grid",gap:10}}>
              <div style={{fontSize:13,color:"#fdba74",lineHeight:1.6}}>
                💡 <strong style={{color:"#fb923c"}}>Form tip:</strong> {ex.tip}
              </div>
              <div>
                <div style={{fontSize:11,fontWeight:800,letterSpacing:.8,textTransform:"uppercase",color:"#fb923c",marginBottom:6}}>Steps</div>
                <ol style={{paddingLeft:18,color:"#e2e8f0",fontSize:12,lineHeight:1.6}}>
                  {steps.map((step, idx) => <li key={idx}>{step}</li>)}
                </ol>
              </div>
              <div>
                <div style={{fontSize:11,fontWeight:800,letterSpacing:.8,textTransform:"uppercase",color:"#fb923c",marginBottom:6}}>Precautions</div>
                <ul style={{paddingLeft:18,color:"#cbd5e1",fontSize:12,lineHeight:1.6}}>
                  {precautions.map((point, idx) => <li key={idx}>{point}</li>)}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function WorkoutSection({ section }) {
  const list = EXERCISES.filter(e => section.keys.includes(e.key));
  return (
    <div>
      <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"12px 14px",background:"linear-gradient(90deg,rgba(249,115,22,.1),transparent)",borderBottom:"1px solid #2a3348"}}>
        <span style={{fontWeight:800,color:"#f97316",fontSize:14}}>{section.title}</span>
        <span style={{fontSize:9,fontWeight:700,letterSpacing:.5,textTransform:"uppercase",background:"rgba(249,115,22,.1)",border:"1px solid rgba(249,115,22,.25)",color:"#fb923c",padding:"3px 9px",borderRadius:20,whiteSpace:"nowrap"}}>{section.badge}</span>
      </div>
      {list.map((ex, i) => <GifCard key={i} ex={ex}/>)}
    </div>
  );
}

function Timer() {
  const [pre, setPre] = useState(40);
  const [rem, setRem] = useState(40);
  const [run, setRun] = useState(false);
  const [done, setDone] = useState(false);
  const ref = useRef(null);
  const fmt = s => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
  const pick = s => { clearInterval(ref.current); setRun(false); setDone(false); setPre(s); setRem(s); };
  const go = () => {
    if (run) { clearInterval(ref.current); setRun(false); return; }
    if (done) { setRem(pre); setDone(false); }
    setRun(true);
    ref.current = setInterval(() => setRem(p => {
      if (p <= 1) { clearInterval(ref.current); setRun(false); setDone(true); return 0; }
      return p - 1;
    }), 1000);
  };
  const reset = () => { clearInterval(ref.current); setRun(false); setDone(false); setRem(pre); };
  const circ = 2 * Math.PI * 30;
  return (
    <div style={{background:"#1c2130",border:"1px solid #2a3348",borderRadius:14,padding:"16px 14px",marginBottom:14}}>
      <div style={{fontSize:10,letterSpacing:2,textTransform:"uppercase",color:"#64748b",fontWeight:700,marginBottom:12}}>⏱ Workout Timer</div>
      <div style={{display:"flex",alignItems:"center",gap:16}}>
        <div style={{position:"relative",width:72,height:72,flexShrink:0}}>
          <svg viewBox="0 0 72 72" style={{position:"absolute",inset:0,transform:"rotate(-90deg)"}}>
            <circle cx="36" cy="36" r="30" fill="none" stroke="#2a3348" strokeWidth="6"/>
            <circle cx="36" cy="36" r="30" fill="none" stroke={done?"#22c55e":"#f97316"} strokeWidth="6"
              strokeDasharray={circ} strokeDashoffset={circ * (rem / pre)} strokeLinecap="round"
              style={{transition:"stroke-dashoffset 1s linear"}}/>
          </svg>
          <div style={{position:"absolute",inset:0,display:"flex",alignItems:"center",justifyContent:"center"}}>
            <span style={{fontSize:14,fontWeight:900,color:done?"#22c55e":"#f97316"}}>{fmt(rem)}</span>
          </div>
        </div>
        <div style={{flex:1}}>
          <div style={{display:"flex",gap:5,flexWrap:"wrap",marginBottom:10}}>
            {[30,40,45,60,90].map(s => (
              <button key={s} onClick={() => pick(s)} style={{padding:"4px 10px",borderRadius:7,fontSize:11,fontWeight:700,cursor:"pointer",border:`1px solid ${pre===s?"rgba(249,115,22,.5)":"#2a3348"}`,background:pre===s?"rgba(249,115,22,.15)":"#2a3348",color:pre===s?"#f97316":"#94a3b8"}}>
                {s < 60 ? `${s}s` : "1m"}
              </button>
            ))}
          </div>
          <div style={{display:"flex",gap:8}}>
            <button onClick={go} style={{padding:"8px 20px",borderRadius:8,border:"none",background:done?"#22c55e":"#f97316",color:"#fff",fontWeight:800,fontSize:13,cursor:"pointer"}}>
              {run ? "⏸ Pause" : done ? "↺ Again" : "▶ Start"}
            </button>
            <button onClick={reset} style={{padding:"8px 14px",borderRadius:8,border:"1px solid #2a3348",background:"#2a3348",color:"#94a3b8",fontWeight:700,fontSize:13,cursor:"pointer"}}>Reset</button>
          </div>
        </div>
      </div>
      {done && <div style={{marginTop:10,textAlign:"center",color:"#22c55e",fontWeight:700,fontSize:13}}>✅ Done! Rest now.</div>}
    </div>
  );
}

const WEEK = [
  {n:"Mon",i:"🔥",l:"Cardio+Core",a:true},
  {n:"Tue",i:"💪",l:"Chest+Arms",a:true},
  {n:"Wed",i:"😴",l:"Rest",a:false},
  {n:"Thu",i:"🔥",l:"Cardio+Core",a:true},
  {n:"Fri",i:"⚡",l:"Full Body",a:true},
  {n:"Sat",i:"🚶",l:"Walk 20m",a:false},
  {n:"Sun",i:"😴",l:"Rest",a:false},
];

export default function App() {
  const [tab, setTab] = useState("day1");
  const W = DAYS[tab];
  return (
    <div style={{background:"#0d0f14",minHeight:"100vh",color:"#e2e8f0",fontFamily:"system-ui,sans-serif"}}>
      <style>{`*{box-sizing:border-box;margin:0;padding:0} @keyframes spin{to{transform:rotate(360deg)}}`}</style>

      <div style={{background:"linear-gradient(160deg,#0d0f14,#1a2035,#0d0f14)",borderBottom:"1px solid #2a3348",padding:"26px 16px 20px",textAlign:"center"}}>
        <div style={{fontSize:10,letterSpacing:3,textTransform:"uppercase",color:"#f97316",fontWeight:700,marginBottom:7}}>Home Fat Loss · Lahore · Age 31</div>
        <div style={{fontSize:"clamp(26px,8vw,46px)",fontWeight:900,color:"#fff",lineHeight:1,marginBottom:8}}>BURN THE <span style={{color:"#f97316"}}>FAT</span></div>
        <div style={{color:"#64748b",fontSize:12}}>Real people GIFs for every exercise. Tap any card for a form tip.</div>
      </div>

      <div style={{maxWidth:640,margin:"0 auto",padding:"12px 12px 60px"}}>

        <div style={{display:"grid",gridTemplateColumns:"repeat(7,1fr)",gap:5,marginBottom:12}}>
          {WEEK.map(d => (
            <div key={d.n} style={{background:d.a?"rgba(249,115,22,.07)":"#1c2130",border:`1px solid ${d.a?"rgba(249,115,22,.3)":"#2a3348"}`,borderRadius:10,padding:"7px 2px",textAlign:"center",opacity:d.a?1:.5}}>
              <div style={{fontSize:8,letterSpacing:1,color:"#64748b",fontWeight:700,textTransform:"uppercase",marginBottom:3}}>{d.n}</div>
              <div style={{fontSize:15,marginBottom:3}}>{d.i}</div>
              <div style={{fontSize:8,color:d.a?"#f97316":"#64748b",fontWeight:600,lineHeight:1.3}}>{d.l}</div>
            </div>
          ))}
        </div>

        <Timer/>

        <div style={{display:"flex",gap:7,marginBottom:12,flexWrap:"wrap"}}>
          {Object.entries(DAYS).map(([k, w]) => (
            <button key={k} onClick={() => setTab(k)} style={{padding:"9px 14px",borderRadius:10,cursor:"pointer",textAlign:"left",border:`1px solid ${tab===k?"rgba(249,115,22,.5)":"#2a3348"}`,background:tab===k?"rgba(249,115,22,.12)":"#1c2130",color:tab===k?"#f97316":"#94a3b8",fontWeight:700,fontSize:12,lineHeight:1.4}}>
              {w.icon} {w.label}<br/><span style={{fontSize:10,opacity:.7}}>{w.sub}</span>
            </button>
          ))}
        </div>

        <div style={{background:"#1c2130",border:"1px solid #2a3348",borderRadius:14,overflow:"hidden",marginBottom:14}}>
          {W.sections.map((s, i) => <WorkoutSection key={i} section={s}/>)}
        </div>

        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8,marginBottom:14}}>
          {[
            {e:"💧",t:"3+ liters water",s:"Before & after every session"},
            {e:"😴",t:"Sleep 7–8 hrs",s:"Bad sleep = more belly fat"},
            {e:"🚬",t:"Cut cigarettes",s:"Smoking slows fat burning"},
            {e:"🥤",t:"No cold drinks",s:"One Pepsi = 200 empty calories"},
          ].map(tip => (
            <div key={tip.t} style={{background:"#1c2130",border:"1px solid #2a3348",borderRadius:12,padding:"11px 12px",display:"flex",gap:10,alignItems:"flex-start"}}>
              <span style={{fontSize:18,flexShrink:0}}>{tip.e}</span>
              <div>
                <div style={{fontWeight:700,color:"#e2e8f0",fontSize:12}}>{tip.t}</div>
                <div style={{color:"#64748b",fontSize:11,marginTop:2}}>{tip.s}</div>
              </div>
            </div>
          ))}
        </div>

        <div style={{textAlign:"center",padding:"22px 16px",background:"#1c2130",border:"1px solid #2a3348",borderRadius:14}}>
          <div style={{fontSize:"clamp(16px,4.5vw,22px)",fontWeight:900,color:"#fff",lineHeight:1.3,marginBottom:7}}>
            THE ONLY BAD WORKOUT IS<br/><span style={{color:"#f97316"}}>THE ONE YOU DIDN'T DO</span>
          </div>
          <div style={{color:"#64748b",fontSize:12}}>4 days/week · 3 months · بس شروع کریں۔</div>
        </div>

      </div>
    </div>
  );
}
