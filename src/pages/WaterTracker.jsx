import React, { useState } from "react";
import { today, date } from "../assets/data";
import LogPage from "../components/LogPage";
import { useFitness } from "../context/FitnessContext";
import sipitApk from "../assets/SipIt.apk?url";
import {
  Droplets,
  Plus,
  Minus,
  TrendingUp,
  Award,
  Zap,
  Coffee,
  Wine,
  GlassWater,
  Waves,
  Download,
} from "lucide-react";

const GOAL_DEFAULT = 2500;

const QUICK_AMOUNTS = [
  { label: "Sip",    ml: 50,  icon: Droplets  },
  { label: "Cup",    ml: 150, icon: Coffee     },
  { label: "Glass",  ml: 250, icon: GlassWater },
  { label: "Bottle", ml: 500, icon: Wine       },
  { label: "Large",  ml: 750, icon: Waves      },
];

const TIPS = [
  "Drink a glass of water first thing in the morning.",
  "Carry a reusable bottle to stay reminded.",
  "Eat water-rich foods like cucumber and watermelon.",
  "Set hourly reminders to take a sip.",
  "Drink a glass before every meal.",
];

export default function WaterTracker() {
  const { d, p, save, sum, list } = useFitness();
  const goal = d.Ml || GOAL_DEFAULT;
  const intakeToday = sum("Ml");
  const pct = Math.min(1, intakeToday / goal);
  const remaining = Math.max(0, goal - intakeToday);

  const [custom, setCustom] = useState(250);

  const log = (ml) =>
    save({ Date: today, type: p, Ml: ml });

  // 7-day history
  const history = Array.from({ length: 7 }, (_, i) => {
    const d2 = date(i - 6);
    const dayRows = list(p).filter((r) => r.Date === d2);
    const ml = dayRows.reduce((s, r) => s + (+r.Ml || 0), 0);
    const label = new Date(d2).toLocaleDateString("en", { weekday: "short" });
    const isToday = d2 === today;
    return { d2, ml, label, isToday };
  });
  const maxDay = Math.max(...history.map((h) => h.ml), goal);

  // streak: consecutive days meeting goal
  let streak = 0;
  for (let i = 6; i >= 0; i--) {
    if (history[i].ml >= goal) streak++;
    else break;
  }

  // fill level for wave animation (0–100)
  const fillPct = Math.round(pct * 100);

  // tip of the day
  const tip = TIPS[new Date().getDay() % TIPS.length];

  return (
    <LogPage>
      <div className="water-page">

        {/* ── Companion app download (top-right) ────────── */}
        <div className="water-app-card">
          <div className="water-app-icon">💧</div>
          <div className="water-app-info">
            <div className="water-app-title">
              SipIt
              <span className="water-app-badge">Android only</span>
            </div>
            <p className="water-app-note">⚠️ Not available for Apple / iOS.</p>
          </div>
          <a className="water-app-btn" href={sipitApk} download="SipIt.apk">
            <Download size={15} /> Download
          </a>
        </div>

        {/* ── Hero bottle card ──────────────────────────── */}
        <div className="water-hero">

          {/* Left: stats */}
          <div className="water-hero-stats">
            <div className="water-intake-label">
              <span className="water-intake-num">{(intakeToday / 1000).toFixed(2)}</span>
              <span className="water-intake-unit">L</span>
            </div>
            <div className="water-goal-line">of {(goal / 1000).toFixed(1)} L daily goal</div>

            <div className="water-pct-row">
              <div className="water-pct-bar-wrap">
                <div
                  className="water-pct-bar"
                  style={{ width: fillPct + "%" }}
                />
              </div>
              <span className="water-pct-num">{fillPct}%</span>
            </div>

            <div className="water-status-chips">
              <div className="water-chip blue">
                <Droplets size={13} />
                {(remaining / 1000).toFixed(2)} L left
              </div>
              <div className={"water-chip " + (streak > 0 ? "gold" : "grey")}>
                <Award size={13} />
                {streak} day streak
              </div>
              {pct >= 1 && (
                <div className="water-chip green">
                  <Zap size={13} /> Goal met!
                </div>
              )}
            </div>
          </div>

          {/* Centre: animated bottle */}
          <div className="water-bottle-wrap">
            <div className="water-bottle">
              <div
                className="water-fill"
                style={{ height: fillPct + "%" }}
              >
                <div className="water-wave" />
              </div>
              <div className="water-bottle-pct">{fillPct}%</div>
            </div>
          </div>

          {/* Right: quick-add */}
          <div className="water-quick-col">
            <span className="water-quick-title">Quick add</span>
            {QUICK_AMOUNTS.map(({ label, ml, icon: Icon }) => (
              <button
                key={ml}
                className="water-quick-btn"
                onClick={() => log(ml)}
              >
                <span className="water-quick-icon"><Icon size={15} /></span>
                <span className="water-quick-label">{label}</span>
                <span className="water-quick-ml">{ml} ml</span>
              </button>
            ))}
          </div>
        </div>

        {/* ── Custom amount ─────────────────────────────── */}
        <div className="water-custom-card">
          <span className="water-custom-label">Custom amount</span>
          <div className="water-custom-row">
            <button
              className="water-custom-stepper"
              onClick={() => setCustom((v) => Math.max(50, v - 50))}
            >
              <Minus size={15} />
            </button>
            <div className="water-custom-val">
              <input
                type="number"
                min="50"
                max="2000"
                step="50"
                value={custom}
                onChange={(e) => setCustom(Math.max(50, +e.target.value))}
              />
              <span>ml</span>
            </div>
            <button
              className="water-custom-stepper"
              onClick={() => setCustom((v) => Math.min(2000, v + 50))}
            >
              <Plus size={15} />
            </button>
            <button className="water-custom-add on" onClick={() => log(custom)}>
              <Plus size={15} /> Add {custom} ml
            </button>
          </div>
        </div>

        {/* ── 7-day chart + streak card ─────────────────── */}
        <div className="water-bottom">

          <div className="water-chart-card">
            <div className="water-chart-head">
              <TrendingUp size={15} />
              <span>7-day history</span>
            </div>
            <div className="water-chart-bars">
              {history.map(({ d2, ml, label, isToday }) => {
                const h = Math.max(4, Math.round((ml / maxDay) * 100));
                const metGoal = ml >= goal;
                return (
                  <div className="water-chart-col" key={d2}>
                    <span className="water-chart-val">
                      {ml > 0 ? (ml / 1000).toFixed(1) : ""}
                    </span>
                    <div className="water-chart-bar-wrap">
                      <div
                        className={
                          "water-chart-bar" +
                          (isToday ? " today" : "") +
                          (metGoal ? " met" : "")
                        }
                        style={{ height: h + "%" }}
                      />
                      {metGoal && (
                        <div className="water-chart-goal-dot" />
                      )}
                    </div>
                    <span className={"water-chart-day" + (isToday ? " today" : "")}>
                      {label}
                    </span>
                  </div>
                );
              })}
            </div>
            <div className="water-chart-legend">
              <span className="water-legend-dot blue" /> Today
              <span className="water-legend-dot teal" /> Goal met
            </div>
          </div>

          {/* Streak + tip */}
          <div className="water-side-col">
            <div className="water-streak-card">
              <div className="water-streak-icon">🔥</div>
              <div className="water-streak-info">
                <b>{streak}</b>
                <span>day{streak !== 1 ? "s" : ""} streak</span>
              </div>
              <div className="water-streak-dots">
                {history.map((h, i) => (
                  <div
                    key={i}
                    className={"water-streak-dot" + (h.ml >= goal ? " filled" : "")}
                    title={h.label}
                  />
                ))}
              </div>
            </div>

            <div className="water-tip-card">
              <div className="water-tip-head">
                <Zap size={14} /> Hydration tip
              </div>
              <p className="water-tip-text">{tip}</p>
            </div>

            <div className="water-mini-stats">
              <div className="water-mini-stat">
                <span>Avg / day</span>
                <b>
                  {(
                    history.reduce((s, h) => s + h.ml, 0) /
                    7 /
                    1000
                  ).toFixed(1)} L
                </b>
              </div>
              <div className="water-mini-stat">
                <span>Best day</span>
                <b>{(Math.max(...history.map((h) => h.ml)) / 1000).toFixed(1)} L</b>
              </div>
              <div className="water-mini-stat">
                <span>Goal days</span>
                <b>{history.filter((h) => h.ml >= goal).length} / 7</b>
              </div>
            </div>
          </div>
        </div>

      </div>
    </LogPage>
  );
}
