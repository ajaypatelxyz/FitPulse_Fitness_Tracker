import React, { useState } from "react";
import { today } from "../assets/data";
import LogPage from "../components/LogPage";
import { useFitness } from "../context/FitnessContext";
import {
  Target,
  Trophy,
  Flame,
  Footprints,
  Clock,
  Droplets,
  Dumbbell,
  MapPin,
  CheckCircle,
  Circle,
  TrendingUp,
  Zap,
  Star,
  Plus,
  ChevronRight,
  Award,
} from "lucide-react";

/* ── helpers ──────────────────────────────────────────── */
const METRIC_META = {
  Steps:    { icon: Footprints, color: "#6366f1", bg: "#eef2ff",  unit: "steps" },
  Minutes:  { icon: Clock,     color: "#0ea5e9", bg: "#e0f2fe",  unit: "min"   },
  Ml:       { icon: Droplets,  color: "#10b981", bg: "#f0fdf4",  unit: "ml"    },
  Workouts: { icon: Dumbbell,  color: "#f97316", bg: "#fff7ed",  unit: ""      },
  Km:       { icon: MapPin,    color: "#ec4899", bg: "#fdf2f8",  unit: "km"    },
};

const QUICK_GOALS = [
  { Goal: "10k steps daily",     Metric: "Steps",    Target: 10000, days: 30 },
  { Goal: "60 min active daily", Metric: "Minutes",  Target: 60,    days: 30 },
  { Goal: "2.5 L water daily",   Metric: "Ml",       Target: 2500,  days: 30 },
  { Goal: "20 workouts",         Metric: "Workouts", Target: 20,    days: 60 },
  { Goal: "50 km distance",      Metric: "Km",       Target: 50,    days: 60 },
  { Goal: "30 min daily walk",   Metric: "Minutes",  Target: 30,    days: 14 },
];

const TIPS = [
  "Break big goals into weekly milestones.",
  "Track progress daily — small wins compound.",
  "Tell a friend your goal for accountability.",
  "Visualise completing your goal every morning.",
  "Review your goals every Sunday to stay on track.",
];

const daysLeft = (deadline) => {
  if (!deadline) return null;
  const diff = Math.ceil((new Date(deadline) - new Date(today)) / 86400000);
  return diff;
};

const datePlusDays = (n) => {
  const d = new Date();
  d.setDate(d.getDate() + n);
  return d.toISOString().slice(0, 10);
};

/* ── component ────────────────────────────────────────── */
export default function Goals() {
  const { p, list, add, sum, save } = useFitness();

  const goals = list(p); // sorted newest first

  /* live progress for each goal */
  const withProgress = goals.map((g) => {
    const target = +g.Target || 1;
    const metric = g.Metric;
    // sum from Date of creation to deadline (or today)
    const from  = g.Date     || today;
    const to    = g.Deadline || today;
    const actual = sum(metric, from > today ? today : from, to > today ? today : to);
    const pct    = Math.min(100, Math.round((actual / target) * 100));
    const done   = pct >= 100;
    const dl     = daysLeft(g.Deadline);
    return { ...g, actual, pct, done, daysLeft: dl };
  });

  const completed = withProgress.filter((g) => g.done).length;
  const active    = withProgress.filter((g) => !g.done && (g.daysLeft === null || g.daysLeft >= 0)).length;
  const overdue   = withProgress.filter((g) => !g.done && g.daysLeft !== null && g.daysLeft < 0).length;

  const logQuick = (preset) => {
    save({
      Date:     today,
      type:     p,
      Goal:     preset.Goal,
      Metric:   preset.Metric,
      Target:   preset.Target,
      Deadline: datePlusDays(preset.days),
    });
  };

  const tip = TIPS[new Date().getDay() % TIPS.length];

  return (
    <LogPage>
      <div className="gls-page">

        {/* ── Hero ──────────────────────────────────────── */}
        <div className="gls-hero">
          {/* Left: headline */}
          <div className="gls-hero-left">
            <div className="gls-hero-eyebrow">
              <Target size={16} /> Your Goals
            </div>
            <div className="gls-hero-counts">
              <span className="gls-count-num">{goals.length}</span>
              <span className="gls-count-label">goal{goals.length !== 1 ? "s" : ""} set</span>
            </div>
            <div className="gls-hero-chips">
              <div className="gls-chip green">
                <CheckCircle size={12} /> {completed} complete
              </div>
              <div className="gls-chip blue">
                <Zap size={12} /> {active} active
              </div>
              {overdue > 0 && (
                <div className="gls-chip red">
                  <Flame size={12} /> {overdue} overdue
                </div>
              )}
            </div>
            <button className="gls-add-btn on" onClick={() => add(p, { Date: today })}>
              <Plus size={15} /> Set new goal
            </button>
          </div>

          {/* Centre: trophy orb */}
          <div className="gls-hero-orb-wrap">
            <div className="gls-hero-orb">
              <span>🎯</span>
            </div>
            {completed > 0 && (
              <div className="gls-orb-badge">
                <Trophy size={13} /> {completed} done
              </div>
            )}
          </div>

          {/* Right: summary stats + tip */}
          <div className="gls-hero-right">
            <div className="gls-summary-grid">
              <div className="gls-summary-item">
                <div className="gls-summary-icon" style={{ background: "#dcfce7", color: "#15803d" }}>
                  <CheckCircle size={15} />
                </div>
                <div>
                  <span>Completed</span>
                  <b>{completed}</b>
                </div>
              </div>
              <div className="gls-summary-item">
                <div className="gls-summary-icon" style={{ background: "#e0f2fe", color: "#0369a1" }}>
                  <TrendingUp size={15} />
                </div>
                <div>
                  <span>In progress</span>
                  <b>{active}</b>
                </div>
              </div>
              <div className="gls-summary-item">
                <div className="gls-summary-icon" style={{ background: "#fef9c3", color: "#a16207" }}>
                  <Star size={15} />
                </div>
                <div>
                  <span>Avg progress</span>
                  <b>
                    {withProgress.length
                      ? Math.round(withProgress.reduce((s, g) => s + g.pct, 0) / withProgress.length)
                      : 0}%
                  </b>
                </div>
              </div>
              <div className="gls-summary-item">
                <div className="gls-summary-icon" style={{ background: "#ffedd5", color: "#c2410c" }}>
                  <Award size={15} />
                </div>
                <div>
                  <span>Success rate</span>
                  <b>
                    {goals.length
                      ? Math.round((completed / goals.length) * 100) + "%"
                      : "—"}
                  </b>
                </div>
              </div>
            </div>
            <div className="gls-tip">
              <Zap size={13} />
              <p>{tip}</p>
            </div>
          </div>
        </div>

        {/* ── Active goals ──────────────────────────────── */}
        {withProgress.length > 0 && (
          <div className="gls-goals-section">
            <div className="gls-section-head">
              <TrendingUp size={15} /> <span>Active goals</span>
              <small>{withProgress.length} total</small>
            </div>
            <div className="gls-goals-grid">
              {withProgress.map((g) => {
                const meta  = METRIC_META[g.Metric] || METRIC_META.Steps;
                const Icon  = meta.icon;
                const dl    = g.daysLeft;
                const urgent = dl !== null && dl <= 7 && !g.done;
                return (
                  <div
                    key={g.id}
                    className={
                      "gls-goal-card" +
                      (g.done ? " done" : "") +
                      (urgent ? " urgent" : "")
                    }
                  >
                    {/* Header */}
                    <div className="gls-goal-header">
                      <div
                        className="gls-goal-icon"
                        style={{ background: meta.bg, color: meta.color }}
                      >
                        <Icon size={18} />
                      </div>
                      <div className="gls-goal-title">
                        <b>{g.Goal || g.Metric + " goal"}</b>
                        <span>
                          {g.Metric}
                          {g.Target ? " · " + (+g.Target).toLocaleString() + (meta.unit ? " " + meta.unit : "") : ""}
                        </span>
                      </div>
                      {g.done
                        ? <CheckCircle size={18} className="gls-done-icon" />
                        : urgent
                          ? <Flame size={16} className="gls-urgent-icon" />
                          : <Circle size={16} className="gls-pending-icon" />}
                    </div>

                    {/* Progress bar */}
                    <div className="gls-goal-progress">
                      <div className="gls-goal-bar-wrap">
                        <div
                          className={"gls-goal-bar" + (g.done ? " done" : "")}
                          style={{
                            width: g.pct + "%",
                            background: g.done ? "#10b981" : meta.color,
                          }}
                        />
                      </div>
                      <span
                        className="gls-goal-pct"
                        style={{ color: g.done ? "#10b981" : meta.color }}
                      >
                        {g.pct}%
                      </span>
                    </div>

                    {/* Footer */}
                    <div className="gls-goal-footer">
                      <span className="gls-goal-actual">
                        {(+g.actual || 0).toLocaleString()}
                        {meta.unit ? " " + meta.unit : ""} logged
                      </span>
                      {dl !== null && (
                        <span
                          className={
                            "gls-goal-deadline" +
                            (g.done ? " done" : dl < 0 ? " overdue" : dl <= 7 ? " soon" : "")
                          }
                        >
                          {g.done
                            ? "✓ Complete"
                            : dl < 0
                              ? Math.abs(dl) + "d overdue"
                              : dl === 0
                                ? "Due today"
                                : dl + "d left"}
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ── Quick-set goals ───────────────────────────── */}
        <div className="gls-quick-card">
          <div className="gls-section-head">
            <Zap size={15} /> <span>Quick-set goals</span>
            <small>One click to add</small>
          </div>
          <div className="gls-quick-grid">
            {QUICK_GOALS.map((preset, i) => {
              const meta = METRIC_META[preset.Metric];
              const Icon = meta.icon;
              return (
                <button
                  key={i}
                  className="gls-quick-btn"
                  onClick={() => logQuick(preset)}
                >
                  <div className="gls-quick-icon" style={{ background: meta.bg, color: meta.color }}>
                    <Icon size={16} />
                  </div>
                  <div className="gls-quick-info">
                    <b>{preset.Goal}</b>
                    <span>{preset.days}-day challenge</span>
                  </div>
                  <ChevronRight size={14} className="gls-quick-arrow" />
                </button>
              );
            })}
          </div>
        </div>

        {/* ── Empty state ───────────────────────────────── */}
        {goals.length === 0 && (
          <div className="gls-empty">
            <div className="gls-empty-orb">🏆</div>
            <h3>No goals yet</h3>
            <p>Set your first goal above or pick a quick-set challenge to get started.</p>
          </div>
        )}

      </div>
    </LogPage>
  );
}
