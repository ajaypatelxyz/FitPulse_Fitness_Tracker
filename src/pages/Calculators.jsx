import React, { useState } from "react";
import LogPage from "../components/LogPage";
import { useFitness } from "../context/FitnessContext";
import {
  Calculator,
  Scale,
  Ruler,
  User,
  MapPin,
  Clock,
  Dumbbell,
  Flame,
  Heart,
  Zap,
  TrendingUp,
  Droplets,
  Activity,
  ChevronDown,
  ChevronUp,
  RefreshCw,
} from "lucide-react";

/* ── helpers ──────────────────────────────────────────── */
const bmi      = (kg, cm) => cm ? +((kg / (cm / 100) ** 2).toFixed(1)) : 0;
const bmiCat   = (b) =>
  b < 18.5 ? { label: "Underweight", color: "#3b82f6", bg: "#eff6ff" } :
  b < 25   ? { label: "Normal",      color: "#10b981", bg: "#f0fdf4" } :
  b < 30   ? { label: "Overweight",  color: "#f59e0b", bg: "#fffbeb" } :
             { label: "Obese",       color: "#ef4444", bg: "#fef2f2" };

const bmr = (kg, cm, age) => 10 * kg + 6.25 * cm - 5 * age;

const ACTIVITY_MULTS = [
  { label: "Sedentary",         sub: "Little or no exercise",       mult: 1.2  },
  { label: "Lightly active",    sub: "1–3 days/week",               mult: 1.375},
  { label: "Moderately active", sub: "3–5 days/week",               mult: 1.55 },
  { label: "Very active",       sub: "6–7 days/week",               mult: 1.725},
  { label: "Extra active",      sub: "Hard training + physical job", mult: 1.9  },
];

const GOALS = [
  { label: "Lose weight",    kcalDelta: -500, color: "#3b82f6"  },
  { label: "Maintain",       kcalDelta:  0,   color: "#10b981"  },
  { label: "Gain muscle",    kcalDelta: +300, color: "#f97316"  },
];

const waterNeeds = (kg, actMin) =>
  Math.round((kg * 35 + actMin * 12) / 100) * 100;

const macroSplit = (kcal, goal) => {
  const splits = {
    "Lose weight":  { p: 0.35, c: 0.40, f: 0.25 },
    "Maintain":     { p: 0.30, c: 0.45, f: 0.25 },
    "Gain muscle":  { p: 0.30, c: 0.50, f: 0.20 },
  };
  const s = splits[goal] || splits["Maintain"];
  return {
    protein: Math.round((kcal * s.p) / 4),
    carbs:   Math.round((kcal * s.c) / 4),
    fat:     Math.round((kcal * s.f) / 9),
  };
};

const CALC_CARDS = [
  { id: "bmi",     label: "BMI",          icon: Scale,      color: "#6366f1", bg: "#eef2ff" },
  { id: "bmr",     label: "BMR / TDEE",   icon: Flame,      color: "#f97316", bg: "#fff7ed" },
  { id: "macro",   label: "Macros",       icon: TrendingUp, color: "#10b981", bg: "#f0fdf4" },
  { id: "pace",    label: "Pace",         icon: MapPin,     color: "#0ea5e9", bg: "#e0f2fe" },
  { id: "1rm",     label: "1-Rep Max",    icon: Dumbbell,   color: "#8b5cf6", bg: "#f5f3ff" },
  { id: "water",   label: "Water Needs",  icon: Droplets,   color: "#06b6d4", bg: "#ecfeff" },
  { id: "calories",label: "Kcal Burned",  icon: Activity,   color: "#ec4899", bg: "#fdf2f8" },
  { id: "ideal",   label: "Ideal Weight", icon: Heart,      color: "#14b8a6", bg: "#f0fdfa" },
];

/* ── component ────────────────────────────────────────── */
export default function Calculators() {
  const { calc, C, sum } = useFitness();
  const [kg, cm, age, km, min, reps] = calc;

  const [actIdx,   setActIdx  ] = useState(0);
  const [goalIdx,  setGoalIdx ] = useState(1);
  const [expanded, setExpanded] = useState(null);

  const toggle = (id) => setExpanded((p) => (p === id ? null : id));

  /* computed values */
  const bmiVal  = bmi(kg, cm);
  const cat     = bmiVal ? bmiCat(bmiVal) : null;
  const bmrF    = bmr(kg, cm, age) - 161;  // female
  const bmrM    = bmr(kg, cm, age) + 5;    // male
  const mult    = ACTIVITY_MULTS[actIdx].mult;
  const tdeeF   = Math.round(bmrF * mult);
  const tdeeM   = Math.round(bmrM * mult);
  const goal    = GOALS[goalIdx];
  const kcalTarget = Math.round(((tdeeF + tdeeM) / 2) + goal.kcalDelta);
  const macros  = macroSplit(kcalTarget, goal.label);
  const pace    = km > 0 ? (min / km).toFixed(2) : "—";
  const speed   = km > 0 && min > 0 ? (km / (min / 60)).toFixed(1) : "—";
  const ormVal  = reps > 0 ? (kg * (1 + reps / 30)).toFixed(1) : "—";
  const water   = waterNeeds(kg, min);
  const kcalBurned = km > 0 ? Math.round(kg * km * 0.9) : 0;
  const idealW  = cm > 0 ? +(22.5 * (cm / 100) ** 2).toFixed(1) : "—";
  const steps   = sum("Steps");
  const walkKm  = cm > 0 ? +((steps * cm * 0.00414) / 1000).toFixed(2) : 0;

  const RESULTS = {
    bmi:     { primary: bmiVal, unit: "BMI", sub: cat?.label, subColor: cat?.color, subBg: cat?.bg },
    bmr:     { primary: `${Math.round(bmrF)}–${Math.round(bmrM)}`, unit: "kcal/day", sub: `TDEE ${tdeeF}–${tdeeM} kcal/day` },
    macro:   { primary: macros.protein, unit: "g protein", sub: `${macros.carbs}g carbs · ${macros.fat}g fat` },
    pace:    { primary: pace, unit: "min/km", sub: `${speed} km/h` },
    "1rm":   { primary: ormVal, unit: "kg", sub: `${reps} reps @ ${kg} kg` },
    water:   { primary: (water / 1000).toFixed(1), unit: "L/day", sub: `${water} ml recommended` },
    calories:{ primary: kcalBurned, unit: "kcal", sub: `${km} km run / walk` },
    ideal:   { primary: idealW, unit: "kg", sub: `BMI 22.5 target · ${walkKm} km walked today` },
  };

  const fields = [
    { label: "Weight",  unit: "kg",  icon: Scale,    idx: 0, min: 20,  max: 300 },
    { label: "Height",  unit: "cm",  icon: Ruler,    idx: 1, min: 100, max: 250 },
    { label: "Age",     unit: "yrs", icon: User,     idx: 2, min: 10,  max: 100 },
    { label: "Distance",unit: "km",  icon: MapPin,   idx: 3, min: 0,   max: 500 },
    { label: "Minutes", unit: "min", icon: Clock,    idx: 4, min: 0,   max: 600 },
    { label: "Reps",    unit: "reps",icon: Dumbbell, idx: 5, min: 1,   max: 50  },
  ];

  return (
    <LogPage>
      <div className="calc-page">

        {/* ── Hero ──────────────────────────────────────── */}
        <div className="calc-hero">
          <div className="calc-hero-left">
            <div className="calc-hero-eyebrow">
              <Calculator size={16} /> Fitness Calculators
            </div>
            <p className="calc-hero-desc">
              Enter your stats once and get BMI, BMR, TDEE, macros, hydration needs, pace, and more — all updated instantly.
            </p>
            <div className="calc-hero-badges">
              <span className="calc-hero-badge"><Flame size={12} /> {Math.round(bmrM)} kcal BMR</span>
              <span className="calc-hero-badge"><Activity size={12} /> {tdeeM} kcal TDEE</span>
              {bmiVal > 0 && (
                <span className="calc-hero-badge" style={{ background: cat?.bg, color: cat?.color }}>
                  <Scale size={12} /> BMI {bmiVal} · {cat?.label}
                </span>
              )}
            </div>
          </div>
          <div className="calc-hero-orb">
            <span>🧮</span>
          </div>
        </div>

        {/* ── Input panel ───────────────────────────────── */}
        <div className="calc-inputs-card">
          <div className="calc-inputs-head">
            <Zap size={15} /> <span>Your stats</span>
            <button
              className="calc-reset-btn"
              onClick={() => C([70, 175, 25, 5, 30, 8])}
              title="Reset to defaults"
            >
              <RefreshCw size={13} /> Reset
            </button>
          </div>
          <div className="calc-inputs-grid">
            {fields.map(({ label, unit, icon: Icon, idx, min: mn, max }) => (
              <div className="calc-input-item" key={label}>
                <div className="calc-input-label">
                  <Icon size={14} /> {label}
                </div>
                <div className="calc-input-row">
                  <input
                    type="number"
                    min={mn}
                    max={max}
                    value={calc[idx]}
                    onChange={(e) =>
                      C(calc.map((x, j) => (j === idx ? +e.target.value : x)))
                    }
                    className="calc-input"
                  />
                  <span className="calc-input-unit">{unit}</span>
                </div>
                <input
                  type="range"
                  min={mn}
                  max={max}
                  value={calc[idx]}
                  onChange={(e) =>
                    C(calc.map((x, j) => (j === idx ? +e.target.value : x)))
                  }
                  className="calc-slider"
                />
              </div>
            ))}
          </div>

          {/* Activity level selector */}
          <div className="calc-activity-row">
            <span className="calc-activity-label"><Activity size={13} /> Activity level</span>
            <div className="calc-activity-pills">
              {ACTIVITY_MULTS.map((a, i) => (
                <button
                  key={i}
                  className={"calc-activity-pill" + (actIdx === i ? " active" : "")}
                  onClick={() => setActIdx(i)}
                  title={a.sub}
                >
                  {a.label}
                </button>
              ))}
            </div>
          </div>

          {/* Goal selector */}
          <div className="calc-goal-row">
            <span className="calc-goal-label"><Target size={13} /> Goal</span>
            <div className="calc-goal-pills">
              {GOALS.map((g, i) => (
                <button
                  key={i}
                  className={"calc-goal-pill" + (goalIdx === i ? " active" : "")}
                  style={goalIdx === i ? { background: g.color, borderColor: g.color } : {}}
                  onClick={() => setGoalIdx(i)}
                >
                  {g.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* ── Result cards ──────────────────────────────── */}
        <div className="calc-results-grid">
          {CALC_CARDS.map(({ id, label, icon: Icon, color, bg }) => {
            const r   = RESULTS[id] || {};
            const exp = expanded === id;
            return (
              <div
                key={id}
                className={"calc-result-card" + (exp ? " expanded" : "")}
                style={{ "--crc": color, "--crb": bg }}
                onClick={() => toggle(id)}
              >
                <div className="calc-result-top">
                  <div className="calc-result-icon" style={{ background: bg, color }}>
                    <Icon size={18} />
                  </div>
                  <div className="calc-result-label">{label}</div>
                  {exp ? <ChevronUp size={15} className="calc-result-chevron" /> : <ChevronDown size={15} className="calc-result-chevron" />}
                </div>
                <div className="calc-result-primary">
                  <b style={{ color }}>{r.primary ?? "—"}</b>
                  <span>{r.unit}</span>
                </div>
                {r.sub && (
                  <div
                    className="calc-result-sub"
                    style={r.subBg ? { background: r.subBg, color: r.subColor } : {}}
                  >
                    {r.sub}
                  </div>
                )}

                {/* Expanded detail panels */}
                {exp && id === "bmr" && (
                  <div className="calc-detail">
                    <div className="calc-detail-row">
                      <span>BMR (female)</span><b>{Math.round(bmrF)} kcal</b>
                    </div>
                    <div className="calc-detail-row">
                      <span>BMR (male)</span><b>{Math.round(bmrM)} kcal</b>
                    </div>
                    <div className="calc-detail-row">
                      <span>TDEE (female)</span><b>{tdeeF} kcal</b>
                    </div>
                    <div className="calc-detail-row">
                      <span>TDEE (male)</span><b>{tdeeM} kcal</b>
                    </div>
                    <div className="calc-detail-row">
                      <span>Multiplier</span><b>×{mult}</b>
                    </div>
                  </div>
                )}
                {exp && id === "macro" && (
                  <div className="calc-detail">
                    <div className="calc-detail-row">
                      <span>Target kcal</span><b style={{ color: goal.color }}>{kcalTarget}</b>
                    </div>
                    <div className="calc-detail-row"><span>Protein</span><b>{macros.protein} g</b></div>
                    <div className="calc-detail-row"><span>Carbs</span>  <b>{macros.carbs}   g</b></div>
                    <div className="calc-detail-row"><span>Fat</span>    <b>{macros.fat}     g</b></div>
                    <div className="calc-macro-bars">
                      {[
                        { label: "P", pct: 35, color: "#6366f1" },
                        { label: "C", pct: 45, color: "#f59e0b" },
                        { label: "F", pct: 20, color: "#ec4899" },
                      ].map(({ label: lbl, pct, color: c }) => (
                        <div key={lbl} className="calc-macro-bar-item">
                          <span>{lbl}</span>
                          <div className="calc-macro-bar-wrap">
                            <div className="calc-macro-bar-fill" style={{ width: pct + "%", background: c }} />
                          </div>
                          <span>{pct}%</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                {exp && id === "bmi" && (
                  <div className="calc-detail">
                    <div className="calc-detail-row"><span>Your BMI</span>    <b style={{ color: cat?.color }}>{bmiVal}</b></div>
                    <div className="calc-detail-row"><span>Category</span>    <b style={{ color: cat?.color }}>{cat?.label}</b></div>
                    <div className="calc-detail-row"><span>Ideal weight</span><b>{idealW} kg</b></div>
                    <div className="calc-bmi-scale">
                      {[
                        { label: "Under", color: "#3b82f6", w: "18%" },
                        { label: "Normal",color: "#10b981", w: "26%" },
                        { label: "Over",  color: "#f59e0b", w: "20%" },
                        { label: "Obese", color: "#ef4444", w: "36%" },
                      ].map((s) => (
                        <div key={s.label} className="calc-bmi-seg" style={{ background: s.color + "33", width: s.w }}>
                          <span style={{ color: s.color }}>{s.label}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                {exp && id === "pace" && (
                  <div className="calc-detail">
                    <div className="calc-detail-row"><span>Pace</span>        <b>{pace} min/km</b></div>
                    <div className="calc-detail-row"><span>Speed</span>       <b>{speed} km/h</b></div>
                    <div className="calc-detail-row"><span>Distance</span>    <b>{km} km</b></div>
                    <div className="calc-detail-row"><span>Duration</span>    <b>{min} min</b></div>
                    <div className="calc-detail-row"><span>Kcal burned</span> <b>{kcalBurned} kcal</b></div>
                  </div>
                )}
                {exp && id === "1rm" && (
                  <div className="calc-detail">
                    <div className="calc-detail-row"><span>1RM (Epley)</span> <b>{ormVal} kg</b></div>
                    <div className="calc-detail-row"><span>90% 1RM</span>     <b>{(+ormVal * 0.90).toFixed(1)} kg</b></div>
                    <div className="calc-detail-row"><span>80% 1RM</span>     <b>{(+ormVal * 0.80).toFixed(1)} kg</b></div>
                    <div className="calc-detail-row"><span>70% 1RM</span>     <b>{(+ormVal * 0.70).toFixed(1)} kg</b></div>
                    <div className="calc-detail-row"><span>60% 1RM</span>     <b>{(+ormVal * 0.60).toFixed(1)} kg</b></div>
                  </div>
                )}
                {exp && id === "water" && (
                  <div className="calc-detail">
                    <div className="calc-detail-row"><span>Base need</span>   <b>{Math.round(kg * 35)} ml</b></div>
                    <div className="calc-detail-row"><span>Activity add</span><b>{min * 12} ml</b></div>
                    <div className="calc-detail-row"><span>Total</span>       <b style={{ color }}>{water} ml</b></div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </LogPage>
  );
}

/* tiny Target icon (not in lucide bundle used earlier) */
function Target({ size }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>;
}
