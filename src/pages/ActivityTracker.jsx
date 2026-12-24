import React, { useState } from "react";
import { today, date } from "../assets/data";
import LogPage from "../components/LogPage";
import { useFitness } from "../context/FitnessContext";
import {
  Footprints,
  Flame,
  Clock,
  MapPin,
  TrendingUp,
  Zap,
  Award,
  Target,
  Wind,
  Activity,
  ChevronRight,
  Plus,
} from "lucide-react";

const STEP_GOAL   = 10000;
const KM_GOAL     = 8;
const MIN_GOAL    = 60;
const KCAL_GOAL   = 500;

const ACTIVITIES = [
  { label: "Walk",    icon: "🚶", steps: 3000, km: 2.4,  min: 30, kcal: 120 },
  { label: "Run",     icon: "🏃", steps: 6000, km: 4.8,  min: 30, kcal: 280 },
  { label: "Cycle",   icon: "🚴", steps: 0,    km: 10,   min: 35, kcal: 220 },
  { label: "Swim",    icon: "🏊", steps: 0,    km: 1.5,  min: 30, kcal: 240 },
  { label: "HIIT",    icon: "⚡", steps: 2500, km: 1,    min: 25, kcal: 320 },
  { label: "Yoga",    icon: "🧘", steps: 0,    km: 0,    min: 45, kcal: 130 },
];

const TIPS = [
  "Take the stairs instead of the elevator today.",
  "A 10-minute walk after meals adds up fast.",
  "Park further away to sneak in extra steps.",
  "Stand up and stretch every hour.",
  "Morning walks boost focus for the whole day.",
  "Even 20 minutes of movement counts.",
  "Try a lunchtime walk to reset your energy.",
];

const fmt = (n) => (n >= 1000 ? (n / 1000).toFixed(1) + "k" : String(n));

export default function ActivityTracker() {
  const { p, list, add, save, d } = useFitness();
  const [tab, setTab] = useState("today"); // "today" | "week"

  const rows   = list(p);
  const today_ = rows.filter((r) => r.Date === today);

  const sumToday = (key) => today_.reduce((s, r) => s + (+r[key] || 0), 0);
  const steps  = sumToday("Steps");
  const km     = sumToday("Km");
  const mins   = sumToday("Minutes");
  const kcal   = sumToday("Kcal");

  // 7-day history
  const history = Array.from({ length: 7 }, (_, i) => {
    const dStr = date(i - 6);
    const dayRows = rows.filter((r) => r.Date === dStr);
    return {
      dStr,
      label: new Date(dStr).toLocaleDateString("en", { weekday: "short" }),
      isToday: dStr === today,
      steps:   dayRows.reduce((s, r) => s + (+r.Steps   || 0), 0),
      km:      dayRows.reduce((s, r) => s + (+r.Km      || 0), 0),
      mins:    dayRows.reduce((s, r) => s + (+r.Minutes || 0), 0),
      kcal:    dayRows.reduce((s, r) => s + (+r.Kcal    || 0), 0),
    };
  });

  const stepGoal = d.Steps || STEP_GOAL;
  const stepPct  = Math.min(100, Math.round((steps / stepGoal) * 100));
  const maxSteps = Math.max(...history.map((h) => h.steps), stepGoal);

  // streak
  let streak = 0;
  for (let i = 6; i >= 0; i--) {
    if (history[i].steps >= stepGoal) streak++;
    else break;
  }

  // quick-log preset activity
  const logPreset = (preset) => {
    save({
      Date: today,
      type: p,
      Steps:   preset.steps,
      Km:      preset.km,
      Minutes: preset.min,
      Kcal:    preset.kcal,
    });
  };

  const tip = TIPS[new Date().getDay() % TIPS.length];

  const METRICS = [
    { key: "steps", label: "Steps",   icon: Footprints, val: steps,  goal: stepGoal, unit: "",     color: "#6366f1", bg: "#ede9fe" },
    { key: "km",    label: "Distance",icon: MapPin,     val: +km.toFixed(2), goal: KM_GOAL,  unit: "km",   color: "#0ea5e9", bg: "#e0f2fe" },
    { key: "mins",  label: "Active",  icon: Clock,      val: mins,   goal: MIN_GOAL, unit: "min",  color: "#10b981", bg: "#dcfce7" },
    { key: "kcal",  label: "Burned",  icon: Flame,      val: kcal,   goal: KCAL_GOAL,unit: "kcal", color: "#f97316", bg: "#ffedd5" },
  ];

  return (
    <LogPage>
      <div className="act-page">

        {/* ── Hero banner ────────────────────────────────── */}
        <div className="act-hero">
          <div className="act-hero-left">
            <div className="act-hero-title">
              <Activity size={20} />
              <span>Today's Activity</span>
            </div>
            <div className="act-hero-steps">
              <span className="act-steps-num">{fmt(steps)}</span>
              <span className="act-steps-goal">/ {fmt(stepGoal)} steps</span>
            </div>

            {/* Step ring progress */}
            <div className="act-ring-row">
              <svg viewBox="0 0 110 110" className="act-ring-svg">
                <defs>
                  <linearGradient id="actGrad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stopColor="#818cf8" />
                    <stop offset="1" stopColor="#6366f1" />
                  </linearGradient>
                </defs>
                <circle cx="55" cy="55" r="46" fill="none" stroke="#e0e7ff" strokeWidth="10" />
                <circle
                  cx="55" cy="55" r="46"
                  fill="none"
                  stroke="url(#actGrad)"
                  strokeWidth="10"
                  strokeLinecap="round"
                  strokeDasharray={2 * Math.PI * 46}
                  strokeDashoffset={2 * Math.PI * 46 * (1 - stepPct / 100)}
                  transform="rotate(-90 55 55)"
                  style={{ transition: "stroke-dashoffset 0.8s ease" }}
                />
                <text x="55" y="51" textAnchor="middle" fontSize="16" fontWeight="800" fill="#4f46e5">{stepPct}%</text>
                <text x="55" y="65" textAnchor="middle" fontSize="8" fill="#6b7280" fontWeight="500">of goal</text>
              </svg>
              <div className="act-ring-badges">
                <div className="act-badge purple">
                  <Zap size={12} /> {kcal} kcal
                </div>
                <div className="act-badge green">
                  <Clock size={12} /> {mins} min
                </div>
                <div className="act-badge blue">
                  <MapPin size={12} /> {km.toFixed(1)} km
                </div>
                {streak > 0 && (
                  <div className="act-badge gold">
                    <Award size={12} /> {streak}d streak
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right: illustration / quick stats */}
          <div className="act-hero-right">
            <div className="act-hero-orb">
              <span>🏃</span>
            </div>
            <div className="act-hero-quote">
              <Wind size={14} />
              <p>{tip}</p>
            </div>
          </div>
        </div>

        {/* ── 4 metric cards ─────────────────────────────── */}
        <div className="act-metrics">
          {METRICS.map(({ key, label, icon: Icon, val, goal, unit, color, bg }) => {
            const pct = Math.min(100, Math.round((val / goal) * 100));
            return (
              <div className="act-metric-card" key={key}>
                <div className="act-metric-icon" style={{ background: bg, color }}>
                  <Icon size={18} />
                </div>
                <div className="act-metric-body">
                  <span className="act-metric-label">{label}</span>
                  <div className="act-metric-val">
                    <b style={{ color }}>{val}{unit === "km" ? ` ${unit}` : ""}</b>
                    {unit && unit !== "km" && <small>{unit}</small>}
                  </div>
                  <div className="act-metric-bar-wrap">
                    <div className="act-metric-bar" style={{ width: pct + "%", background: color }} />
                  </div>
                  <span className="act-metric-sub">{pct}% of {goal}{unit ? " " + unit : ""}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* ── Quick-log activities ────────────────────────── */}
        <div className="act-quick-card">
          <div className="act-section-head">
            <Target size={15} />
            <span>Quick log</span>
            <small>Tap to log a preset activity</small>
          </div>
          <div className="act-quick-grid">
            {ACTIVITIES.map((a) => (
              <button key={a.label} className="act-quick-btn" onClick={() => logPreset(a)}>
                <span className="act-quick-emoji">{a.icon}</span>
                <span className="act-quick-name">{a.label}</span>
                <span className="act-quick-detail">
                  {a.min}min · {a.kcal}kcal
                </span>
                <ChevronRight size={13} className="act-quick-arrow" />
              </button>
            ))}
          </div>
        </div>

        {/* ── 7-day chart ─────────────────────────────────── */}
        <div className="act-bottom">
          <div className="act-chart-card">
            <div className="act-chart-top">
              <div className="act-section-head">
                <TrendingUp size={15} />
                <span>7-day steps</span>
              </div>
              <div className="act-chart-tabs">
                {["today", "week"].map((t) => (
                  <button
                    key={t}
                    className={"act-tab" + (tab === t ? " active" : "")}
                    onClick={() => setTab(t)}
                  >
                    {t === "today" ? "Steps" : "Calories"}
                  </button>
                ))}
              </div>
            </div>
            <div className="act-chart-bars">
              {history.map((h) => {
                const val  = tab === "today" ? h.steps : h.kcal;
                const max  = tab === "today" ? maxSteps : Math.max(...history.map((x) => x.kcal), KCAL_GOAL);
                const hPct = Math.max(4, Math.round((val / max) * 100));
                const met  = tab === "today" ? h.steps >= stepGoal : h.kcal >= KCAL_GOAL;
                return (
                  <div className="act-chart-col" key={h.dStr}>
                    <span className="act-chart-val">
                      {val > 0 ? (tab === "today" ? fmt(val) : val) : ""}
                    </span>
                    <div className="act-chart-bar-wrap">
                      <div
                        className={"act-chart-bar" + (h.isToday ? " today" : "") + (met ? " met" : "")}
                        style={{ height: hPct + "%" }}
                      />
                    </div>
                    <span className={"act-chart-day" + (h.isToday ? " today" : "")}>{h.label}</span>
                  </div>
                );
              })}
            </div>
            <div className="act-chart-legend">
              <span className="act-legend-dot purple" /> Today
              <span className="act-legend-dot green" /> Goal met
            </div>
          </div>

          {/* Side: streak + weekly summary */}
          <div className="act-side-col">
            <div className="act-streak-card">
              <div className="act-streak-top">
                <span className="act-streak-fire">🔥</span>
                <div>
                  <b>{streak}</b>
                  <span>day streak</span>
                </div>
              </div>
              <div className="act-streak-dots">
                {history.map((h, i) => (
                  <div key={i} className="act-streak-slot" title={h.label}>
                    <div className={"act-streak-dot" + (h.steps >= stepGoal ? " filled" : "")} />
                    <span>{h.label.slice(0, 1)}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="act-weekly-card">
              <div className="act-section-head" style={{ marginBottom: 10 }}>
                <Activity size={14} />
                <span>Week summary</span>
              </div>
              {[
                { label: "Total steps",    val: fmt(history.reduce((s, h) => s + h.steps, 0)),   unit: "" },
                { label: "Total distance", val: history.reduce((s, h) => s + h.km, 0).toFixed(1), unit: "km" },
                { label: "Active mins",    val: history.reduce((s, h) => s + h.mins, 0),          unit: "min" },
                { label: "Calories",       val: history.reduce((s, h) => s + h.kcal, 0),          unit: "kcal" },
              ].map(({ label, val, unit }) => (
                <div className="act-weekly-row" key={label}>
                  <span>{label}</span>
                  <b>{val} <small>{unit}</small></b>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </LogPage>
  );
}
