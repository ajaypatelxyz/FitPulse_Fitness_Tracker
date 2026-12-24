import React, { useState } from "react";
import { today, date } from "../assets/data";
import LogPage from "../components/LogPage";
import { useFitness } from "../context/FitnessContext";
import {
  Moon,
  Sun,
  Star,
  Clock,
  TrendingUp,
  Zap,
  Award,
  AlarmClock,
  BedDouble,
  Wind,
  BarChart2,
} from "lucide-react";

/* ── helpers ──────────────────────────────────────────────── */
const SLEEP_GOAL = 8; // hours

const timeToMins = (t) => {
  if (!t) return null;
  const [h, m] = t.split(":").map(Number);
  return h * 60 + (m || 0);
};

const minsToHHMM = (m) => {
  if (m == null) return "—";
  const h = Math.floor(m / 60) % 24;
  const mm = m % 60;
  return `${String(h).padStart(2, "0")}:${String(mm).padStart(2, "0")}`;
};

const sleepDuration = (bedtime, wake) => {
  const b = timeToMins(bedtime);
  const w = timeToMins(wake);
  if (b == null || w == null) return null;
  let d = w - b;
  if (d < 0) d += 24 * 60; // past midnight
  return +(d / 60).toFixed(2);
};

const qualityColor = { Good: "#10b981", Fair: "#f59e0b", Poor: "#ef4444" };
const qualityBg    = { Good: "#dcfce7", Fair: "#fef9c3", Poor: "#fee2e2" };
const qualityEmoji = { Good: "😴", Fair: "😐", Poor: "😩" };

const SLEEP_TIPS = [
  "Keep a consistent bedtime, even on weekends.",
  "Avoid screens 30 minutes before bed.",
  "Keep your bedroom cool and dark.",
  "Avoid caffeine after 2 PM.",
  "A short walk in the evening can improve sleep.",
  "Deep breathing for 5 minutes helps you fall asleep faster.",
  "Write a quick journal entry to clear your mind before bed.",
];

/* ── component ────────────────────────────────────────────── */
export default function SleepTracker() {
  const { p, list, save } = useFitness();

  const [bedtime, setBedtime] = useState("22:30");
  const [wake,    setWake   ] = useState("06:30");
  const [quality, setQuality] = useState("Good");

  const rows = list(p); // all Sleep entries, sorted newest first

  // today's latest entry
  const todayEntry = rows.find((r) => r.Date === today);
  const todayHours = todayEntry
    ? sleepDuration(todayEntry.Bedtime, todayEntry.Wake)
    : null;

  // 7-day history
  const history = Array.from({ length: 7 }, (_, i) => {
    const dStr  = date(i - 6);
    const entry = rows.find((r) => r.Date === dStr);
    const hrs   = entry ? sleepDuration(entry.Bedtime, entry.Wake) : 0;
    return {
      dStr,
      label:   new Date(dStr).toLocaleDateString("en", { weekday: "short" }),
      isToday: dStr === today,
      hrs:     hrs || 0,
      quality: entry?.Quality || null,
      bedtime: entry?.Bedtime || null,
      wake:    entry?.Wake    || null,
    };
  });

  const avgHrs = (() => {
    const filled = history.filter((h) => h.hrs > 0);
    return filled.length ? +(filled.reduce((s, h) => s + h.hrs, 0) / filled.length).toFixed(1) : 0;
  })();

  const goalDays = history.filter((h) => h.hrs >= SLEEP_GOAL).length;
  const maxHrs   = Math.max(...history.map((h) => h.hrs), SLEEP_GOAL);

  // streak
  let streak = 0;
  for (let i = 6; i >= 0; i--) {
    if (history[i].hrs >= SLEEP_GOAL) streak++;
    else break;
  }

  const logSleep = () => {
    if (!bedtime || !wake) return;
    save({ Date: today, type: p, Bedtime: bedtime, Wake: wake, Quality: quality });
  };

  const hrs    = sleepDuration(bedtime, wake) || 0;
  const pct    = Math.min(100, Math.round((hrs / SLEEP_GOAL) * 100));
  const tip    = SLEEP_TIPS[new Date().getDay() % SLEEP_TIPS.length];

  // quality distribution
  const qDist = { Good: 0, Fair: 0, Poor: 0 };
  history.forEach((h) => { if (h.quality) qDist[h.quality]++; });

  return (
    <LogPage>
      <div className="slp-page">

        {/* ── Hero ──────────────────────────────────────── */}
        <div className="slp-hero">

          {/* Left: tonight's logger */}
          <div className="slp-hero-left">
            <div className="slp-hero-title">
              <Moon size={18} /> Tonight's Sleep
            </div>

            <div className="slp-time-row">
              <div className="slp-time-block">
                <BedDouble size={15} />
                <span>Bedtime</span>
                <input
                  type="time"
                  value={bedtime}
                  onChange={(e) => setBedtime(e.target.value)}
                  className="slp-time-input"
                />
              </div>
              <div className="slp-time-sep">→</div>
              <div className="slp-time-block">
                <Sun size={15} />
                <span>Wake up</span>
                <input
                  type="time"
                  value={wake}
                  onChange={(e) => setWake(e.target.value)}
                  className="slp-time-input"
                />
              </div>
            </div>

            <div className="slp-quality-row">
              {["Good", "Fair", "Poor"].map((q) => (
                <button
                  key={q}
                  className={"slp-quality-btn" + (quality === q ? " active" : "")}
                  style={quality === q
                    ? { background: qualityBg[q], color: qualityColor[q], borderColor: qualityColor[q] }
                    : {}}
                  onClick={() => setQuality(q)}
                >
                  {qualityEmoji[q]} {q}
                </button>
              ))}
            </div>

            <button className="slp-log-btn on" onClick={logSleep}>
              <Moon size={15} /> Log Sleep
            </button>
          </div>

          {/* Centre: duration display */}
          <div className="slp-hero-centre">
            <div className="slp-moon-orb">
              <span>🌙</span>
            </div>
            <div className="slp-duration">
              <b>{hrs.toFixed(1)}</b>
              <span>hrs preview</span>
            </div>
            {/* arc ring */}
            <svg viewBox="0 0 100 100" className="slp-arc-svg">
              <defs>
                <linearGradient id="slpGrad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#818cf8" />
                  <stop offset="1" stopColor="#c084fc" />
                </linearGradient>
              </defs>
              <circle cx="50" cy="50" r="40" fill="none" stroke="#e0e7ff" strokeWidth="8" />
              <circle
                cx="50" cy="50" r="40"
                fill="none"
                stroke="url(#slpGrad)"
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray={2 * Math.PI * 40}
                strokeDashoffset={2 * Math.PI * 40 * (1 - pct / 100)}
                transform="rotate(-90 50 50)"
                style={{ transition: "stroke-dashoffset 0.8s ease" }}
              />
              <text x="50" y="47" textAnchor="middle" fontSize="13" fontWeight="800" fill="#6366f1">{pct}%</text>
              <text x="50" y="58" textAnchor="middle" fontSize="7" fill="#6b7280" fontWeight="500">of goal</text>
            </svg>
          </div>

          {/* Right: today's stats + tip */}
          <div className="slp-hero-right">
            <div className="slp-stat-stack">
              <div className="slp-stat-item">
                <div className="slp-stat-icon" style={{ background: "#ede9fe", color: "#7c3aed" }}>
                  <Clock size={15} />
                </div>
                <div>
                  <span>Last night</span>
                  <b>{todayHours != null ? todayHours.toFixed(1) + " hrs" : "—"}</b>
                </div>
              </div>
              <div className="slp-stat-item">
                <div className="slp-stat-icon" style={{ background: "#fce7f3", color: "#db2777" }}>
                  <TrendingUp size={15} />
                </div>
                <div>
                  <span>7-day avg</span>
                  <b>{avgHrs} hrs</b>
                </div>
              </div>
              <div className="slp-stat-item">
                <div className="slp-stat-icon" style={{ background: "#fef9c3", color: "#d97706" }}>
                  <Award size={15} />
                </div>
                <div>
                  <span>Streak</span>
                  <b>{streak} day{streak !== 1 ? "s" : ""}</b>
                </div>
              </div>
              <div className="slp-stat-item">
                <div className="slp-stat-icon" style={{ background: "#dcfce7", color: "#15803d" }}>
                  <Star size={15} />
                </div>
                <div>
                  <span>Goal days</span>
                  <b>{goalDays} / 7</b>
                </div>
              </div>
            </div>
            <div className="slp-tip">
              <Wind size={13} />
              <p>{tip}</p>
            </div>
          </div>
        </div>

        {/* ── 4 mini-metric cards ───────────────────────── */}
        <div className="slp-metrics">
          {[
            { label: "Avg Sleep",    val: avgHrs + " hrs", icon: Moon,       color: "#6366f1", bg: "#eef2ff", sub: `Goal: ${SLEEP_GOAL} hrs`              },
            { label: "Best Night",   val: Math.max(...history.map((h) => h.hrs)).toFixed(1) + " hrs", icon: Star, color: "#f59e0b", bg: "#fffbeb", sub: "Past 7 days" },
            { label: "Goal Met",     val: goalDays + " / 7", icon: Award,    color: "#10b981", bg: "#f0fdf4", sub: "Nights ≥ 8 hrs"                        },
            { label: "Sleep Debt",   val: Math.max(0, SLEEP_GOAL * 7 - history.reduce((s, h) => s + h.hrs, 0)).toFixed(1) + " hrs",
              icon: AlarmClock,      color: "#ef4444", bg: "#fef2f2", sub: "This week"                                                                    },
          ].map(({ label, val, icon: Icon, color, bg, sub }) => (
            <div className="slp-metric-card" key={label}>
              <div className="slp-metric-icon" style={{ background: bg, color }}>
                <Icon size={18} />
              </div>
              <div className="slp-metric-body">
                <span className="slp-metric-label">{label}</span>
                <b className="slp-metric-val" style={{ color }}>{val}</b>
                <span className="slp-metric-sub">{sub}</span>
              </div>
            </div>
          ))}
        </div>

        {/* ── Bottom: chart + quality + history ────────── */}
        <div className="slp-bottom">

          {/* 7-day bar chart */}
          <div className="slp-chart-card">
            <div className="slp-section-head">
              <BarChart2 size={15} /> <span>7-day sleep duration</span>
            </div>
            <div className="slp-chart-bars">
              {history.map((h) => {
                const hPct = Math.max(4, Math.round((h.hrs / maxHrs) * 100));
                const met  = h.hrs >= SLEEP_GOAL;
                return (
                  <div className="slp-chart-col" key={h.dStr}>
                    <span className="slp-chart-val">{h.hrs > 0 ? h.hrs.toFixed(1) : ""}</span>
                    <div className="slp-chart-bar-wrap">
                      <div
                        className={"slp-chart-bar" + (h.isToday ? " today" : "") + (met ? " met" : "")}
                        style={{ height: hPct + "%" }}
                      />
                    </div>
                    <span className={"slp-chart-day" + (h.isToday ? " today" : "")}>{h.label}</span>
                    {h.quality && (
                      <span
                        className="slp-chart-dot"
                        style={{ background: qualityColor[h.quality] }}
                        title={h.quality}
                      />
                    )}
                  </div>
                );
              })}
            </div>
            <div className="slp-chart-legend">
              <span className="slp-legend-dot indigo" /> Today
              <span className="slp-legend-dot green" /> ≥ 8 hrs
              <span className="slp-chart-goal-line-label">— 8 hr goal</span>
            </div>
          </div>

          {/* Right column */}
          <div className="slp-right-col">

            {/* Quality distribution */}
            <div className="slp-quality-card">
              <div className="slp-section-head">
                <Star size={14} /> <span>Quality breakdown</span>
                <small style={{ marginLeft: "auto", opacity: 0.45, fontSize: 11 }}>7 days</small>
              </div>
              <div className="slp-quality-dist">
                {Object.entries(qDist).map(([q, count]) => (
                  <div className="slp-qdist-row" key={q}>
                    <span className="slp-qdist-emoji">{qualityEmoji[q]}</span>
                    <span className="slp-qdist-label">{q}</span>
                    <div className="slp-qdist-bar-wrap">
                      <div
                        className="slp-qdist-bar"
                        style={{
                          width: (count / 7) * 100 + "%",
                          background: qualityColor[q],
                        }}
                      />
                    </div>
                    <span className="slp-qdist-count">{count}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent log */}
            <div className="slp-log-card">
              <div className="slp-section-head">
                <Moon size={14} /> <span>Recent nights</span>
              </div>
              <div className="slp-log-list">
                {history.slice().reverse().filter((h) => h.hrs > 0).slice(0, 4).map((h) => (
                  <div className="slp-log-row" key={h.dStr}>
                    <div
                      className="slp-log-icon"
                      style={{ background: h.quality ? qualityBg[h.quality] : "#f1f5f9" }}
                    >
                      <span>{h.quality ? qualityEmoji[h.quality] : "😴"}</span>
                    </div>
                    <div className="slp-log-meta">
                      <b>{h.isToday ? "Today" : h.label}</b>
                      <span>{minsToHHMM(timeToMins(h.bedtime))} → {minsToHHMM(timeToMins(h.wake))}</span>
                    </div>
                    <div className="slp-log-hrs" style={{ color: h.hrs >= SLEEP_GOAL ? "#10b981" : "#f59e0b" }}>
                      {h.hrs.toFixed(1)}<small>h</small>
                    </div>
                  </div>
                ))}
                {history.filter((h) => h.hrs > 0).length === 0 && (
                  <p className="slp-log-empty">No sleep logged yet — use the form above.</p>
                )}
              </div>
            </div>

          </div>
        </div>

      </div>
    </LogPage>
  );
}
