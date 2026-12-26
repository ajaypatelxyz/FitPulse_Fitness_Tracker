import React, { useState } from "react";
import {
  Calendar, Clock, Dumbbell, Flame, Plus, Timer,
  TrendingUp, Search, Filter, BarChart2, Zap,
  Award, Target, ChevronRight, Activity,
} from "lucide-react";
import { date, today } from "../assets/data";
import EntryList from "../components/EntryList";
import { useFitness } from "../context/FitnessContext";

/* ── constants ────────────────────────────────────────── */
const QUICK_WORKOUTS = [
  { name: "HIIT Express",   emoji: "⚡", min: 20, kcal: 280, cat: "Cardio"   },
  { name: "Yoga Stretch",   emoji: "🧘", min: 30, kcal: 120, cat: "Flexibility" },
  { name: "Strength",       emoji: "🏋️", min: 45, kcal: 320, cat: "Strength" },
  { name: "Morning Run",    emoji: "🏃", min: 30, kcal: 300, cat: "Cardio"   },
  { name: "Core Blast",     emoji: "🔥", min: 25, kcal: 200, cat: "Strength" },
  { name: "Cycling",        emoji: "🚴", min: 40, kcal: 350, cat: "Cardio"   },
];

const CAT_COLORS = {
  Cardio:      { color: "#ef4444", bg: "#fef2f2" },
  Strength:    { color: "#f97316", bg: "#fff7ed" },
  Flexibility: { color: "#8b5cf6", bg: "#f5f3ff" },
  Other:       { color: "#6366f1", bg: "#eef2ff" },
};

/* ── component ────────────────────────────────────────── */
export default function Workouts() {
  const { nav, add, save, q, Q, list } = useFitness();
  const [showQuick, setShowQuick] = useState(false);
  const [chartView, setChartView] = useState("week"); // week | month

  const workouts = list("Workouts");

  /* ── aggregate stats ──────────────────────────────── */
  const totalSessions = workouts.length;
  const totalMinutes  = workouts.reduce((a, r) => a + (+r.Minutes || 0), 0);
  const totalKcal     = workouts.reduce((a, r) => a + (+r.Kcal    || 0), 0);
  const totalSets     = workouts.reduce((a, r) => a + (+r.Sets    || 0), 0);

  const weekCutoff  = date(-6);
  const monthCutoff = date(-29);
  const weekSessions  = workouts.filter((r) => r.Date >= weekCutoff).length;
  const weekKcal      = workouts.filter((r) => r.Date >= weekCutoff).reduce((a, r) => a + (+r.Kcal || 0), 0);
  const weekMins      = workouts.filter((r) => r.Date >= weekCutoff).reduce((a, r) => a + (+r.Minutes || 0), 0);
  const monthSessions = workouts.filter((r) => r.Date >= monthCutoff).length;

  /* ── streak ───────────────────────────────────────── */
  const workoutDates = [...new Set(workouts.map((r) => r.Date))].sort().reverse();
  let streak = 0;
  let cur = new Date(today);
  for (const d of workoutDates) {
    if (d === cur.toISOString().slice(0, 10)) {
      streak++;
      cur.setDate(cur.getDate() - 1);
    } else break;
  }

  /* ── 7-day bar data ───────────────────────────────── */
  const barDays = Array.from({ length: 7 }, (_, i) => {
    const dStr = date(i - 6);
    const dayW = workouts.filter((r) => r.Date === dStr);
    return {
      label:   new Date(dStr).toLocaleDateString("en", { weekday: "short" }),
      isToday: dStr === today,
      sessions:dayW.length,
      mins:    dayW.reduce((s, r) => s + (+r.Minutes || 0), 0),
      kcal:    dayW.reduce((s, r) => s + (+r.Kcal    || 0), 0),
    };
  });
  const maxBar = Math.max(...barDays.map((d) => d.mins), 1);

  /* ── exercise frequency ───────────────────────────── */
  const exFreq = {};
  workouts.forEach((r) => {
    if (r.Exercise) exFreq[r.Exercise] = (exFreq[r.Exercise] || 0) + 1;
  });
  const topExercises = Object.entries(exFreq)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 4);

  /* ── quick-log ────────────────────────────────────── */
  const logQuick = (preset) => {
    save({
      Date: today, type: "Workouts",
      Exercise: preset.name,
      Minutes:  preset.min,
      Kcal:     preset.kcal,
    });
  };

  /* ── personal bests ───────────────────────────────── */
  const pbMins  = Math.max(...workouts.map((r) => +r.Minutes || 0), 0);
  const pbKcal  = Math.max(...workouts.map((r) => +r.Kcal    || 0), 0);
  const pbSets  = Math.max(...workouts.map((r) => +r.Sets    || 0), 0);

  return (
    <div className="wo-page">

      {/* ── Toolbar ─────────────────────────────────── */}
      <div className="wo-toolbar">
        <div className="wo-search-wrap">
          <Search size={15} className="wo-search-icon" />
          <input
            className="wo-search"
            placeholder="Search workouts…"
            value={q}
            onChange={(e) => Q(e.target.value)}
          />
        </div>
        <div className="wo-toolbar-actions">
          <button className="wo-btn-ghost" onClick={() => setShowQuick((v) => !v)}>
            <Zap size={15} /> Quick log
          </button>
          <button className="wo-btn-ghost" onClick={() => nav("Timer")}>
            <Timer size={15} /> Start timer
          </button>
          <button className="wo-btn-primary on" onClick={() => add("Workouts", { Date: today })}>
            <Plus size={15} /> Add workout
          </button>
        </div>
      </div>

      {/* ── Hero stats ──────────────────────────────── */}
      <div className="wo-hero">
        <div className="wo-hero-main">
          <div className="wo-hero-eyebrow"><Dumbbell size={15} /> All time</div>
          <div className="wo-hero-num">{totalSessions}</div>
          <div className="wo-hero-label">total workouts</div>
          <div className="wo-hero-chips">
            <span className="wo-chip orange"><Flame size={11} /> {totalKcal.toLocaleString()} kcal</span>
            <span className="wo-chip green"><Clock size={11} /> {Math.round(totalMinutes / 60)} hrs</span>
            {streak > 0 && <span className="wo-chip red"><Zap size={11} /> {streak}d streak</span>}
          </div>
        </div>

        <div className="wo-stat-grid">
          {[
            { label: "This week",   val: weekSessions  + " sessions", icon: Calendar,   color: "#6366f1", bg: "#eef2ff"  },
            { label: "Week kcal",   val: weekKcal.toLocaleString() + " kcal", icon: Flame, color: "#ef4444", bg: "#fef2f2" },
            { label: "Week mins",   val: weekMins + " min",           icon: Clock,      color: "#10b981", bg: "#f0fdf4"  },
            { label: "This month",  val: monthSessions + " sessions", icon: TrendingUp, color: "#f59e0b", bg: "#fffbeb"  },
            { label: "Total hours", val: Math.round(totalMinutes / 60) + " hrs", icon: Activity, color: "#0ea5e9", bg: "#e0f2fe" },
            { label: "Best streak", val: streak + " days",           icon: Award,      color: "#8b5cf6", bg: "#f5f3ff"  },
          ].map(({ label, val, icon: Icon, color, bg }) => (
            <div className="wo-stat-tile" key={label}>
              <div className="wo-stat-icon" style={{ background: bg, color }}>
                <Icon size={16} />
              </div>
              <div className="wo-stat-body">
                <span>{label}</span>
                <b style={{ color }}>{val}</b>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Quick log panel ─────────────────────────── */}
      {showQuick && (
        <div className="wo-quick-panel">
          <div className="wo-quick-head">
            <Zap size={14} /> <span>Quick log</span>
            <small>One tap to log a preset workout</small>
          </div>
          <div className="wo-quick-grid">
            {QUICK_WORKOUTS.map((preset) => {
              const cat = CAT_COLORS[preset.cat] || CAT_COLORS.Other;
              return (
                <button key={preset.name} className="wo-quick-btn" onClick={() => logQuick(preset)}>
                  <span className="wo-quick-emoji">{preset.emoji}</span>
                  <div className="wo-quick-info">
                    <b>{preset.name}</b>
                    <span>{preset.min} min · {preset.kcal} kcal</span>
                  </div>
                  <span className="wo-quick-cat" style={{ background: cat.bg, color: cat.color }}>
                    {preset.cat}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* ── Charts + insights row ───────────────────── */}
      <div className="wo-insights">

        {/* 7-day bar chart */}
        <div className="wo-chart-card">
          <div className="wo-chart-head">
            <BarChart2 size={14} /> <span>7-day activity</span>
            <div className="wo-chart-tabs">
              {["week", "month"].map((v) => (
                <button
                  key={v}
                  className={"wo-chart-tab" + (chartView === v ? " active" : "")}
                  onClick={() => setChartView(v)}
                >
                  {v === "week" ? "Minutes" : "Sessions"}
                </button>
              ))}
            </div>
          </div>
          <div className="wo-bars">
            {barDays.map((d) => {
              const val = chartView === "week" ? d.mins : d.sessions;
              const max = chartView === "week" ? maxBar : Math.max(...barDays.map((x) => x.sessions), 1);
              const h   = Math.max(4, Math.round((val / max) * 100));
              return (
                <div className="wo-bar-col" key={d.label}>
                  <span className="wo-bar-val">{val > 0 ? val : ""}</span>
                  <div className="wo-bar-wrap">
                    <div
                      className={"wo-bar" + (d.isToday ? " today" : "") + (d.sessions > 0 ? " active" : "")}
                      style={{ height: h + "%" }}
                    />
                  </div>
                  <span className={"wo-bar-day" + (d.isToday ? " today" : "")}>{d.label}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Top exercises */}
        <div className="wo-top-card">
          <div className="wo-chart-head">
            <Target size={14} /> <span>Top exercises</span>
          </div>
          {topExercises.length > 0 ? (
            <div className="wo-top-list">
              {topExercises.map(([name, count], i) => {
                const pct = Math.round((count / totalSessions) * 100);
                const colors = ["#6366f1", "#f97316", "#10b981", "#0ea5e9"];
                return (
                  <div className="wo-top-row" key={name}>
                    <span className="wo-top-rank" style={{ color: colors[i] }}>#{i + 1}</span>
                    <div className="wo-top-body">
                      <div className="wo-top-name-row">
                        <span>{name}</span>
                        <b>{count}×</b>
                      </div>
                      <div className="wo-top-bar-wrap">
                        <div className="wo-top-bar" style={{ width: pct + "%", background: colors[i] }} />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <p className="wo-empty-hint">Log workouts to see your top exercises.</p>
          )}
        </div>

        {/* Personal bests */}
        <div className="wo-pb-card">
          <div className="wo-chart-head">
            <Award size={14} /> <span>Personal bests</span>
          </div>
          <div className="wo-pb-list">
            {[
              { label: "Longest session", val: pbMins + " min",  icon: Clock,  color: "#6366f1" },
              { label: "Most kcal",       val: pbKcal + " kcal", icon: Flame,  color: "#ef4444" },
              { label: "Most sets",       val: pbSets || "—",    icon: Dumbbell,color:"#f97316" },
              { label: "Total sessions",  val: totalSessions,    icon: Award,  color: "#10b981" },
            ].map(({ label, val, icon: Icon, color }) => (
              <div className="wo-pb-row" key={label}>
                <div className="wo-pb-icon" style={{ background: color + "18", color }}>
                  <Icon size={14} />
                </div>
                <span className="wo-pb-label">{label}</span>
                <b className="wo-pb-val" style={{ color }}>{val}</b>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Entry list ──────────────────────────────── */}
      <div className="wo-list-head">
        <Dumbbell size={14} /> <span>All workouts</span>
        <small>{workouts.filter((r) => r.Date === today).length} today</small>
      </div>
      <EntryList />

    </div>
  );
}
