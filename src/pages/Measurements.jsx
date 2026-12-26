import React, { useState } from "react";
import { today, date } from "../assets/data";
import LogPage from "../components/LogPage";
import { useFitness } from "../context/FitnessContext";
import {
  Scale,
  TrendingDown,
  TrendingUp,
  Minus,
  Ruler,
  Activity,
  Award,
  Target,
  BarChart2,
  Dumbbell,
  Heart,
  Zap,
} from "lucide-react";

/* ── helpers ──────────────────────────────────────────── */
const BMI_CATS = [
  { max: 18.5, label: "Underweight", color: "#3b82f6", bg: "#eff6ff" },
  { max: 25,   label: "Normal",      color: "#10b981", bg: "#f0fdf4" },
  { max: 30,   label: "Overweight",  color: "#f59e0b", bg: "#fffbeb" },
  { max: 999,  label: "Obese",       color: "#ef4444", bg: "#fef2f2" },
];

const bmiCat = (bmi) => BMI_CATS.find((c) => bmi < c.max) || BMI_CATS[3];

const bmi = (kg, cm) =>
  kg && cm ? +((kg / (cm / 100) ** 2).toFixed(1)) : null;

const idealWeight = (cm) =>
  cm ? +(22.5 * (cm / 100) ** 2).toFixed(1) : null;

const bodyFatEst = (bmiVal, age = 30) =>
  bmiVal ? +(1.2 * bmiVal + 0.23 * age - 5.4).toFixed(1) : null;

const delta = (arr, key) => {
  const vals = arr.map((r) => +r[key]).filter(Boolean);
  if (vals.length < 2) return null;
  return +(vals[0] - vals[vals.length - 1]).toFixed(1);
};

/* ── component ────────────────────────────────────────── */
export default function Measurements() {
  const { p, list, d } = useFitness();
  const [activeTab, setActiveTab] = useState("weight"); // weight | measurements

  const rows    = list(p);                        // sorted newest first
  const latest  = rows[0] || {};
  const previous= rows[1] || {};
  const profileH= +d.Height || 175;
  const profileA= +d.Age    || 30;

  const kg     = +latest.Kg     || 0;
  const waist  = +latest.Waist  || 0;
  const chest  = +latest.Chest  || 0;
  const arm    = +latest.Arm    || 0;
  const height = +latest.Height || profileH;

  const bmiVal  = bmi(kg, height);
  const cat     = bmiVal ? bmiCat(bmiVal) : null;
  const ideal   = idealWeight(height);
  const fatPct  = bodyFatEst(bmiVal, profileA);

  // weight change vs previous entry
  const wtDelta = kg && +previous.Kg ? +(kg - +previous.Kg).toFixed(1) : null;

  // 7-month weight history (use last 7 entries)
  const weightHistory = rows
    .filter((r) => r.Kg)
    .slice(0, 7)
    .reverse();

  const wVals   = weightHistory.map((r) => +r.Kg);
  const wMin    = Math.min(...wVals) - 1;
  const wMax    = Math.max(...wVals) + 1;
  const wRange  = wMax - wMin || 1;

  // 7-day chart data (by date)
  const chartData = Array.from({ length: 7 }, (_, i) => {
    const dStr  = date(i - 6);
    const entry = rows.find((r) => r.Date === dStr);
    return {
      dStr,
      label:   new Date(dStr).toLocaleDateString("en", { weekday: "short" }),
      isToday: dStr === today,
      kg:      entry ? +entry.Kg  || 0 : 0,
      waist:   entry ? +entry.Waist || 0 : 0,
    };
  });

  // sparkline points for weight trend (200×80 viewBox)
  const sparkPts = weightHistory.map((r, i) => {
    const x = 10 + (i * 180) / Math.max(1, weightHistory.length - 1);
    const y = 70 - (60 * (+r.Kg - wMin)) / wRange;
    return [x, y];
  });

  const totalLost = delta(rows, "Kg"); // positive = lost weight

  return (
    <LogPage>
      <div className="bdy-page">

        {/* ── Hero ──────────────────────────────────────── */}
        <div className="bdy-hero">
          {/* Left: weight display */}
          <div className="bdy-hero-left">
            <div className="bdy-hero-label">
              <Scale size={16} /> Current Weight
            </div>
            <div className="bdy-hero-weight">
              <span className="bdy-weight-num">{kg || "—"}</span>
              <span className="bdy-weight-unit">kg</span>
              {wtDelta !== null && (
                <span
                  className={"bdy-weight-delta " + (wtDelta < 0 ? "down" : wtDelta > 0 ? "up" : "same")}
                >
                  {wtDelta < 0 ? <TrendingDown size={14} /> : wtDelta > 0 ? <TrendingUp size={14} /> : <Minus size={14} />}
                  {Math.abs(wtDelta)} kg
                </span>
              )}
            </div>
            <div className="bdy-hero-chips">
              {height > 0 && (
                <div className="bdy-chip grey"><Ruler size={12} /> {height} cm</div>
              )}
              {totalLost !== null && (
                <div className={"bdy-chip " + (totalLost > 0 ? "green" : "red")}>
                  {totalLost > 0 ? <TrendingDown size={12} /> : <TrendingUp size={12} />}
                  {Math.abs(totalLost)} kg {totalLost > 0 ? "lost" : "gained"}
                </div>
              )}
              <div className="bdy-chip purple">
                <Activity size={12} /> {rows.length} entries
              </div>
            </div>
          </div>

          {/* Centre: BMI gauge */}
          <div className="bdy-hero-centre">
            <div className="bdy-bmi-label">BMI</div>
            <div className="bdy-bmi-val" style={{ color: cat?.color || "#6b7280" }}>
              {bmiVal ?? "—"}
            </div>
            {cat && (
              <div
                className="bdy-bmi-cat"
                style={{ background: cat.bg, color: cat.color }}
              >
                {cat.label}
              </div>
            )}
            {/* BMI scale bar */}
            <div className="bdy-bmi-scale">
              {BMI_CATS.map((c, i) => (
                <div key={i} className="bdy-bmi-seg" style={{ background: c.color + "55" }} />
              ))}
              {bmiVal && (
                <div
                  className="bdy-bmi-needle"
                  style={{ left: Math.min(96, Math.max(2, ((bmiVal - 15) / 25) * 100)) + "%" }}
                />
              )}
            </div>
            <div className="bdy-bmi-scale-labels">
              <span>15</span><span>18.5</span><span>25</span><span>30</span><span>40</span>
            </div>
          </div>

          {/* Right: body stats */}
          <div className="bdy-hero-right">
            {[
              { label: "Ideal weight", val: ideal ? ideal + " kg" : "—", icon: Target,  color: "#6366f1", bg: "#eef2ff" },
              { label: "Est. body fat", val: fatPct ? fatPct + "%"  : "—", icon: Heart,  color: "#ec4899", bg: "#fdf2f8" },
              { label: "Waist",         val: waist ? waist + " cm"  : "—", icon: Ruler,  color: "#0ea5e9", bg: "#e0f2fe" },
              { label: "Chest",         val: chest ? chest + " cm"  : "—", icon: Dumbbell, color: "#f97316", bg: "#fff7ed" },
            ].map(({ label, val, icon: Icon, color, bg }) => (
              <div className="bdy-stat-pill" key={label}>
                <div className="bdy-stat-pill-icon" style={{ background: bg, color }}>
                  <Icon size={14} />
                </div>
                <span className="bdy-stat-pill-label">{label}</span>
                <b className="bdy-stat-pill-val" style={{ color }}>{val}</b>
              </div>
            ))}
          </div>
        </div>

        {/* ── 4 metric cards ───────────────────────────── */}
        <div className="bdy-metrics">
          {[
            { label: "Current",    val: kg ? kg + " kg"      : "—",             icon: Scale,       color: "#6366f1", bg: "#eef2ff", sub: "Latest entry" },
            { label: "Goal weight",val: ideal ? ideal + " kg": "—",             icon: Target,      color: "#10b981", bg: "#f0fdf4", sub: "BMI 22.5 target" },
            { label: "To goal",    val: ideal && kg ? Math.abs(kg - ideal).toFixed(1) + " kg " + (kg > ideal ? "to lose" : "to gain") : "—",
                                                                                 icon: Zap,         color: "#f97316", bg: "#fff7ed", sub: "From current weight" },
            { label: "BMI",        val: bmiVal ?? "—",                          icon: Activity,    color: cat?.color || "#6b7280", bg: cat?.bg || "#f9f9f9", sub: cat?.label || "No data" },
          ].map(({ label, val, icon: Icon, color, bg, sub }) => (
            <div className="bdy-metric-card" key={label}>
              <div className="bdy-metric-icon" style={{ background: bg, color }}>
                <Icon size={18} />
              </div>
              <div className="bdy-metric-body">
                <span className="bdy-metric-label">{label}</span>
                <b className="bdy-metric-val" style={{ color }}>{val}</b>
                <span className="bdy-metric-sub">{sub}</span>
              </div>
            </div>
          ))}
        </div>

        {/* ── Charts row ───────────────────────────────── */}
        <div className="bdy-bottom">

          {/* Weight trend sparkline */}
          <div className="bdy-trend-card">
            <div className="bdy-chart-top">
              <div className="bdy-section-head">
                <BarChart2 size={15} /> <span>Weight trend</span>
              </div>
              <div className="bdy-tab-row">
                {["weight", "measurements"].map((t) => (
                  <button
                    key={t}
                    className={"bdy-tab" + (activeTab === t ? " active" : "")}
                    onClick={() => setActiveTab(t)}
                  >
                    {t === "weight" ? "Weight" : "Measurements"}
                  </button>
                ))}
              </div>
            </div>

            {activeTab === "weight" ? (
              sparkPts.length > 1 ? (
                <svg viewBox="0 0 200 90" className="bdy-sparkline">
                  <defs>
                    <linearGradient id="bdyGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0" stopColor="#6366f1" stopOpacity="0.35" />
                      <stop offset="1" stopColor="#6366f1" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  {/* Grid lines */}
                  {[0.25, 0.5, 0.75].map((f, i) => (
                    <line key={i} x1="10" y1={10 + f * 60} x2="190" y2={10 + f * 60}
                      stroke="#e0e7ff" strokeWidth="0.5" strokeDasharray="3 3" />
                  ))}
                  {/* Fill */}
                  <polygon
                    points={[
                      [10, 75],
                      ...sparkPts,
                      [sparkPts.at(-1)[0], 75],
                    ].map((p) => p.join(",")).join(" ")}
                    fill="url(#bdyGrad)"
                  />
                  {/* Line */}
                  <polyline
                    points={sparkPts.map((p) => p.join(",")).join(" ")}
                    fill="none"
                    stroke="#6366f1"
                    strokeWidth="2"
                    strokeLinejoin="round"
                  />
                  {/* Dots + labels */}
                  {sparkPts.map(([x, y], i) => (
                    <g key={i}>
                      <circle cx={x} cy={y} r="3.5" fill="#6366f1" />
                      <circle cx={x} cy={y} r="6" fill="#6366f1" fillOpacity="0.15" />
                      <text x={x} y={y - 8} textAnchor="middle" fontSize="7" fill="#6366f1" fontWeight="700">
                        {wVals[i]}
                      </text>
                      <text x={x} y="85" textAnchor="middle" fontSize="7" fill="#94a3b8">
                        {new Date(weightHistory[i].Date).toLocaleDateString("en", { month: "short", day: "numeric" })}
                      </text>
                    </g>
                  ))}
                </svg>
              ) : (
                <div className="bdy-empty-chart">No weight entries yet — add your first measurement.</div>
              )
            ) : (
              <div className="bdy-meas-chart">
                {[
                  { key: "Waist", label: "Waist", color: "#0ea5e9", goal: 80 },
                  { key: "Chest", label: "Chest", color: "#f97316", goal: 95 },
                  { key: "Arm",   label: "Arm",   color: "#10b981", goal: 35 },
                ].map(({ key, label, color, goal }) => {
                  const val = latest[key] ? +latest[key] : 0;
                  const pct = val ? Math.min(100, Math.round((val / goal) * 100)) : 0;
                  return (
                    <div className="bdy-meas-row" key={key}>
                      <span className="bdy-meas-label">{label}</span>
                      <div className="bdy-meas-bar-wrap">
                        <div className="bdy-meas-bar" style={{ width: pct + "%", background: color }} />
                      </div>
                      <span className="bdy-meas-val" style={{ color }}>{val ? val + " cm" : "—"}</span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Right: progress + history */}
          <div className="bdy-right-col">

            {/* Progress to goal */}
            <div className="bdy-goal-card">
              <div className="bdy-section-head">
                <Award size={14} /> <span>Progress to goal</span>
              </div>
              {kg && ideal ? (
                <>
                  <div className="bdy-goal-nums">
                    <span>{kg} kg <small>now</small></span>
                    <span>{ideal} kg <small>goal</small></span>
                  </div>
                  <div className="bdy-goal-track">
                    <div className="bdy-goal-start" />
                    <div className="bdy-goal-bar-wrap">
                      <div
                        className="bdy-goal-bar"
                        style={{
                          width: Math.min(100, Math.max(5,
                            100 - (Math.abs(kg - ideal) / (Math.abs(kg - ideal) + 0.01)) * 100 * 2
                          )) + "%",
                        }}
                      />
                      <div className="bdy-goal-pin" />
                    </div>
                    <div className="bdy-goal-end" />
                  </div>
                  <p className="bdy-goal-hint">
                    {Math.abs(kg - ideal).toFixed(1)} kg {kg > ideal ? "to lose" : "to gain"} to reach ideal weight
                  </p>
                </>
              ) : (
                <p className="bdy-goal-hint">Add weight and height to see your progress.</p>
              )}
            </div>

            {/* Entry history */}
            <div className="bdy-history-card">
              <div className="bdy-section-head">
                <Scale size={14} /> <span>Entry history</span>
              </div>
              <div className="bdy-history-list">
                {rows.filter((r) => r.Date === today).slice(0, 5).map((r) => {
                  const prev = rows[rows.indexOf(r) + 1];
                  const diff = prev?.Kg ? +(+r.Kg - +prev.Kg).toFixed(1) : null;
                  return (
                    <div className="bdy-history-row" key={r.id}>
                      <div className="bdy-history-icon">
                        {diff === null ? "⚖️" : diff < 0 ? "📉" : diff > 0 ? "📈" : "➡️"}
                      </div>
                      <div className="bdy-history-meta">
                        <b>{r.Kg ? r.Kg + " kg" : "—"}</b>
                        <span>{r.Date}</span>
                      </div>
                      {diff !== null && (
                        <span className={"bdy-history-delta " + (diff < 0 ? "green" : diff > 0 ? "red" : "grey")}>
                          {diff > 0 ? "+" : ""}{diff} kg
                        </span>
                      )}
                    </div>
                  );
                })}
                {!rows.filter((r) => r.Date === today).length && (
                  <p className="bdy-history-empty">No entries today.</p>
                )}
              </div>
            </div>

          </div>
        </div>

      </div>
    </LogPage>
  );
}
