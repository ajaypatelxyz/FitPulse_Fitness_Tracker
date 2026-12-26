import React, { useState } from "react";
import { today } from "../assets/data";
import LogPage from "../components/LogPage";
import { useFitness } from "../context/FitnessContext";
import {
  User, Scale, Ruler, Calendar, Dumbbell, Flame,
  Footprints, Droplets, Clock, Target, TrendingUp,
  TrendingDown, Award, Star, Edit3, Check, X,
  Heart, Zap, Activity, Moon,
} from "lucide-react";

/* ── helpers ──────────────────────────────────────────── */
const bmi = (kg, cm) => kg && cm ? +((kg / (cm / 100) ** 2).toFixed(1)) : null;
const bmiCat = (b) =>
  !b ? null :
  b < 18.5 ? { label: "Underweight", color: "#3b82f6", bg: "#eff6ff" } :
  b < 25   ? { label: "Normal",      color: "#10b981", bg: "#dcfce7" } :
  b < 30   ? { label: "Overweight",  color: "#f59e0b", bg: "#fef9c3" } :
             { label: "Obese",       color: "#ef4444", bg: "#fee2e2" };

const initials = (name) =>
  (name || "?").split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();

const EXPERIENCE_META = {
  Beginner:     { color: "#10b981", bg: "#dcfce7", emoji: "🌱" },
  Intermediate: { color: "#f59e0b", bg: "#fef9c3", emoji: "💪" },
  Advanced:     { color: "#ef4444", bg: "#fee2e2", emoji: "🔥" },
  Athlete:      { color: "#6366f1", bg: "#ede9fe", emoji: "⚡" },
};

const AVATAR_GRADIENTS = [
  "linear-gradient(135deg,#667eea,#764ba2)",
  "linear-gradient(135deg,#f093fb,#f5576c)",
  "linear-gradient(135deg,#4facfe,#00f2fe)",
  "linear-gradient(135deg,#43e97b,#38f9d7)",
  "linear-gradient(135deg,#fa709a,#fee140)",
  "linear-gradient(135deg,#a18cd1,#fbc2eb)",
];

/* ── component ────────────────────────────────────────── */
export default function Profile() {
  const { d, E, patch, list, rows, sum } = useFitness();
  const [gradIdx, setGradIdx] = useState(0);
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({});

  /* profile values */
  const name       = d.Name       || "Athlete";
  const age        = d.Age        || "—";
  const height     = d.Height     || "—";
  const weight     = d.Kg         || "—";
  const experience = d.Experience || "Beginner";
  const interests  = d.Interests  || "";
  const stepGoal   = d.Steps      || 10000;
  const waterGoal  = d.Ml         || 2500;
  const minGoal    = d.Minutes    || 60;
  const theme      = d.Theme      || "Light";

  const bmiVal = bmi(+d.Kg, +d.Height);
  const cat    = bmiCat(bmiVal);
  const expMeta = EXPERIENCE_META[experience] || EXPERIENCE_META.Beginner;

  /* activity stats */
  const workouts    = list("Workouts").length;
  const sleepLogs   = list("Sleep").length;
  const totalSteps  = rows.filter((r) => r.type === "Activity").reduce((s, r) => s + (+r.Steps || 0), 0);
  const totalWater  = rows.filter((r) => r.type === "Water").reduce((s, r) => s + (+r.Ml || 0), 0);
  const totalKcal   = rows.filter((r) => r.type === "Workouts").reduce((s, r) => s + (+r.Kcal || 0), 0);
  const totalMins   = rows.filter((r) => r.type === "Workouts").reduce((s, r) => s + (+r.Minutes || 0), 0);

  /* weight history */
  const bodyRows  = list("Body").filter((r) => r.Kg);
  const latestKg  = bodyRows[0]?.Kg;
  const startKg   = bodyRows.at(-1)?.Kg;
  const wtChange  = latestKg && startKg ? +(latestKg - startKg).toFixed(1) : null;

  /* XP & level (mirror Achievements) */
  const xp    = workouts * 50;
  const level = Math.min(6, Math.floor(xp / 500));
  const LEVEL_NAMES = ["Rookie","Bronze","Silver","Gold","Platinum","Diamond","Legend"];

  /* inline edit */
  const startEdit = () => {
    setForm({
      Name: name, Age: d.Age || "", Height: d.Height || "",
      Kg: d.Kg || "", Experience: experience,
      Interests: interests, Steps: stepGoal,
      Ml: waterGoal, Minutes: minGoal, Theme: theme,
    });
    setEditing(true);
  };
  const saveEdit = () => {
    patch({ ...form, Steps: +form.Steps, Ml: +form.Ml, Minutes: +form.Minutes });
    setEditing(false);
  };
  const cancelEdit = () => setEditing(false);
  const fld = (key) => ({
    value: form[key] ?? "",
    onChange: (e) => setForm((f) => ({ ...f, [key]: e.target.value })),
  });

  return (
    <LogPage>
      <div className="prf-page">

        {/* ── Profile card ──────────────────────────────── */}
        <div className="prf-hero">
          {/* Avatar + name block */}
          <div className="prf-avatar-col">
            <div className="prf-avatar" style={{ background: AVATAR_GRADIENTS[gradIdx] }}>
              {initials(name)}
            </div>
            <div className="prf-avatar-dots">
              {AVATAR_GRADIENTS.map((g, i) => (
                <button
                  key={i}
                  className={"prf-dot" + (gradIdx === i ? " active" : "")}
                  style={{ background: g }}
                  onClick={() => setGradIdx(i)}
                />
              ))}
            </div>
            <div className="prf-level-badge">
              <Star size={12} /> Level {level + 1} · {LEVEL_NAMES[level]}
            </div>
          </div>

          {/* Info */}
          <div className="prf-info-col">
            {editing ? (
              <div className="prf-edit-form">
                <div className="prf-edit-grid">
                  {[
                    { label: "Name",        key: "Name",     type: "text"   },
                    { label: "Age",         key: "Age",      type: "number" },
                    { label: "Height (cm)", key: "Height",   type: "number" },
                    { label: "Weight (kg)", key: "Kg",       type: "number" },
                    { label: "Step goal",   key: "Steps",    type: "number" },
                    { label: "Water (ml)",  key: "Ml",       type: "number" },
                    { label: "Active mins", key: "Minutes",  type: "number" },
                    { label: "Interests",   key: "Interests",type: "text"   },
                  ].map(({ label, key, type }) => (
                    <div className="prf-edit-field" key={key}>
                      <label>{label}</label>
                      <input type={type} {...fld(key)} />
                    </div>
                  ))}
                  <div className="prf-edit-field">
                    <label>Experience</label>
                    <select {...fld("Experience")}>
                      {Object.keys(EXPERIENCE_META).map((e) => (
                        <option key={e}>{e}</option>
                      ))}
                    </select>
                  </div>
                  <div className="prf-edit-field">
                    <label>Theme</label>
                    <select {...fld("Theme")}>
                      {["Light","Dark","System"].map((t) => (
                        <option key={t}>{t}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <div className="prf-edit-actions">
                  <button className="prf-save-btn on" onClick={saveEdit}>
                    <Check size={15} /> Save changes
                  </button>
                  <button className="prf-cancel-btn" onClick={cancelEdit}>
                    <X size={15} /> Cancel
                  </button>
                </div>
              </div>
            ) : (
              <>
                <div className="prf-name-row">
                  <div>
                    <h2 className="prf-name">{name}</h2>
                    <div className="prf-sub-row">
                      <span
                        className="prf-exp-badge"
                        style={{ background: expMeta.bg, color: expMeta.color }}
                      >
                        {expMeta.emoji} {experience}
                      </span>
                      {interests && (
                        <span className="prf-interests">
                          <Heart size={12} /> {interests}
                        </span>
                      )}
                    </div>
                  </div>
                  <button className="prf-edit-btn" onClick={startEdit}>
                    <Edit3 size={15} /> Edit profile
                  </button>
                </div>

                {/* Stat row */}
                <div className="prf-vitals">
                  {[
                    { icon: Calendar, label: "Age",    val: age    + (age !== "—" ? " yrs" : ""), color: "#6366f1" },
                    { icon: Ruler,    label: "Height",  val: height + (height !== "—" ? " cm" : ""), color: "#0ea5e9" },
                    { icon: Scale,    label: "Weight",  val: weight + (weight !== "—" ? " kg" : ""), color: "#f97316" },
                    { icon: Activity, label: "BMI",     val: bmiVal ?? "—", color: cat?.color || "#64748b" },
                  ].map(({ icon: Icon, label, val, color }) => (
                    <div className="prf-vital" key={label}>
                      <div className="prf-vital-icon" style={{ color }}>
                        <Icon size={16} />
                      </div>
                      <div>
                        <span>{label}</span>
                        <b style={{ color }}>{val}</b>
                      </div>
                    </div>
                  ))}
                  {cat && (
                    <div
                      className="prf-bmi-cat"
                      style={{ background: cat.bg, color: cat.color }}
                    >
                      {cat.label}
                    </div>
                  )}
                </div>

                {/* Daily goals */}
                <div className="prf-goals-row">
                  {[
                    { icon: Footprints, label: "Step goal",   val: stepGoal.toLocaleString(), color: "#6366f1" },
                    { icon: Droplets,   label: "Water goal",  val: (waterGoal/1000).toFixed(1) + " L", color: "#0ea5e9" },
                    { icon: Clock,      label: "Active goal", val: minGoal + " min", color: "#10b981" },
                  ].map(({ icon: Icon, label, val, color }) => (
                    <div className="prf-goal-pill" key={label}>
                      <Icon size={13} style={{ color }} />
                      <span>{label}</span>
                      <b style={{ color }}>{val}</b>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>

        {/* ── Lifetime stats ────────────────────────────── */}
        <div className="prf-stats-grid">
          {[
            { label: "Workouts",     val: workouts,                            icon: Dumbbell,  color: "#f97316", bg: "#fff7ed", sub: "sessions logged"       },
            { label: "Total steps",  val: totalSteps.toLocaleString(),         icon: Footprints,color: "#6366f1", bg: "#eef2ff", sub: "steps ever"             },
            { label: "Water drunk",  val: (totalWater/1000).toFixed(0) + " L", icon: Droplets, color: "#0ea5e9", bg: "#e0f2fe", sub: "total hydration"         },
            { label: "Kcal burned",  val: totalKcal.toLocaleString(),          icon: Flame,     color: "#ef4444", bg: "#fef2f2", sub: "calories burned"         },
            { label: "Active time",  val: Math.round(totalMins/60) + " hrs",   icon: Clock,     color: "#10b981", bg: "#f0fdf4", sub: "hours of activity"       },
            { label: "Sleep logs",   val: sleepLogs,                           icon: Moon,      color: "#8b5cf6", bg: "#f5f3ff", sub: "nights tracked"          },
            { label: "XP earned",    val: xp.toLocaleString(),                 icon: Zap,       color: "#f59e0b", bg: "#fffbeb", sub: "experience points"       },
            { label: "Weight Δ",     val: wtChange !== null ? (wtChange > 0 ? "+" : "") + wtChange + " kg" : "—",
                                                                                icon: wtChange !== null && wtChange < 0 ? TrendingDown : TrendingUp,
                                                                                color: wtChange !== null && wtChange < 0 ? "#10b981" : "#f97316",
                                                                                bg: wtChange !== null && wtChange < 0 ? "#f0fdf4" : "#fff7ed",
                                                                                sub: "since first entry"   },
          ].map(({ label, val, icon: Icon, color, bg, sub }) => (
            <div className="prf-stat-card" key={label}>
              <div className="prf-stat-icon" style={{ background: bg, color }}>
                <Icon size={18} />
              </div>
              <div className="prf-stat-body">
                <span className="prf-stat-label">{label}</span>
                <b className="prf-stat-val" style={{ color }}>{val}</b>
                <span className="prf-stat-sub">{sub}</span>
              </div>
            </div>
          ))}
        </div>

        {/* ── XP progress ───────────────────────────────── */}
        <div className="prf-xp-card">
          <div className="prf-xp-left">
            <div className="prf-xp-eyebrow"><Award size={14} /> Progress to next level</div>
            <div className="prf-xp-nums">
              <span className="prf-xp-current">Level {level + 1}</span>
              <span className="prf-xp-arrow">→</span>
              <span className="prf-xp-next">Level {level + 2}</span>
            </div>
            <div className="prf-xp-bar-wrap">
              <div
                className="prf-xp-bar"
                style={{ width: Math.min(100, ((xp % 500) / 500) * 100) + "%" }}
              />
            </div>
            <div className="prf-xp-hint">
              {xp % 500} / 500 XP · {500 - (xp % 500)} XP to go
            </div>
          </div>
          <div className="prf-xp-right">
            <div className="prf-xp-orb">🏆</div>
            <div className="prf-xp-rank">
              <b>{LEVEL_NAMES[level]}</b>
              <span>{xp.toLocaleString()} XP total</span>
            </div>
          </div>
        </div>

        {/* ── Recent activity ───────────────────────────── */}
        <div className="prf-recent-card">
          <div className="prf-recent-head">
            <Activity size={15} /> <span>Recent activity</span>
          </div>
          <div className="prf-recent-list">
            {rows
              .filter((r) => r.Date === today && ["Workouts","Activity","Water","Sleep"].includes(r.type))
              .slice(0, 6)
              .map((r) => {
                const TYPE_META = {
                  Workouts: { icon: Dumbbell,  color: "#f97316", bg: "#fff7ed", label: r.Exercise || "Workout" },
                  Activity: { icon: Footprints,color: "#6366f1", bg: "#eef2ff", label: (r.Steps || 0) + " steps" },
                  Water:    { icon: Droplets,  color: "#0ea5e9", bg: "#e0f2fe", label: (r.Ml || 0) + " ml water" },
                  Sleep:    { icon: Moon,      color: "#8b5cf6", bg: "#f5f3ff", label: "Sleep logged" },
                };
                const m = TYPE_META[r.type] || TYPE_META.Workouts;
                const Icon = m.icon;
                return (
                  <div className="prf-recent-item" key={r.id}>
                    <div className="prf-recent-icon" style={{ background: m.bg, color: m.color }}>
                      <Icon size={15} />
                    </div>
                    <div className="prf-recent-meta">
                      <b>{m.label}</b>
                      <span>{r.Date}</span>
                    </div>
                    {r.Kcal > 0 && (
                      <span className="prf-recent-kcal">
                        <Flame size={11} /> {r.Kcal} kcal
                      </span>
                    )}
                    {r.Minutes > 0 && (
                      <span className="prf-recent-mins">
                        <Clock size={11} /> {r.Minutes} min
                      </span>
                    )}
                  </div>
                );
              })}
            {rows.filter((r) => r.Date === today && ["Workouts","Activity","Water","Sleep"].includes(r.type)).length === 0 && (
              <p className="prf-recent-empty">No activity logged today.</p>
            )}
          </div>
        </div>

      </div>
    </LogPage>
  );
}
