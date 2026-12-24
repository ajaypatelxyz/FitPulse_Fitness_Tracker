import React, { useState } from "react";
import { today } from "../assets/data";
import LogPage from "../components/LogPage";
import { useFitness } from "../context/FitnessContext";
import {
  Bell,
  BellRing,
  Plus,
  Trash2,
  Clock,
  Dumbbell,
  Droplets,
  Moon,
  Flame,
  Apple,
  Heart,
  Footprints,
  Zap,
  CheckCircle,
  AlarmClock,
  Coffee,
  Wind,
} from "lucide-react";

/* ── preset templates ─────────────────────────────────── */
const PRESETS = [
  { icon: "💧", label: "Drink water",      msg: "Time to hydrate! Drink a glass of water.", time: "09:00", cat: "Hydration" },
  { icon: "💧", label: "Afternoon hydration", msg: "Stay hydrated — drink some water now.",  time: "14:00", cat: "Hydration" },
  { icon: "💧", label: "Evening water",    msg: "Last water reminder for the day!",         time: "18:00", cat: "Hydration" },
  { icon: "🏋️", label: "Morning workout",  msg: "Time for your morning workout! Let's go.", time: "07:00", cat: "Workout"   },
  { icon: "🏃", label: "Evening run",      msg: "Lace up — it's your evening run time.",    time: "18:30", cat: "Workout"   },
  { icon: "🧘", label: "Stretch break",    msg: "Take 5 minutes to stretch and breathe.",   time: "12:00", cat: "Wellness" },
  { icon: "🍎", label: "Healthy snack",    msg: "Grab a healthy snack to fuel your body.",  time: "10:30", cat: "Nutrition"},
  { icon: "🌙", label: "Wind down",        msg: "Start your bedtime routine — sleep well!", time: "21:30", cat: "Sleep"    },
  { icon: "👟", label: "Step goal check",  msg: "Check your steps — keep moving today!",    time: "16:00", cat: "Steps"    },
  { icon: "🔥", label: "Meal prep",        msg: "Time to prep a healthy meal.",              time: "17:00", cat: "Nutrition"},
  { icon: "😴", label: "Sleep reminder",   msg: "Wind down — bed in 30 minutes!",           time: "22:00", cat: "Sleep"    },
  { icon: "☕", label: "Morning routine",  msg: "Good morning! Start your day with intention.", time: "06:30", cat: "Wellness" },
];

const CAT_META = {
  Hydration: { color: "#0ea5e9", bg: "#e0f2fe", icon: Droplets  },
  Workout:   { color: "#f97316", bg: "#fff7ed", icon: Dumbbell  },
  Wellness:  { color: "#8b5cf6", bg: "#f5f3ff", icon: Wind      },
  Nutrition: { color: "#10b981", bg: "#f0fdf4", icon: Apple     },
  Sleep:     { color: "#6366f1", bg: "#eef2ff", icon: Moon      },
  Steps:     { color: "#ec4899", bg: "#fdf2f8", icon: Footprints},
  Custom:    { color: "#64748b", bg: "#f8fafc", icon: Bell      },
};

const CATS = ["All", ...Object.keys(CAT_META)];

const timeToLabel = (t) => {
  if (!t) return "";
  const [h, m] = t.split(":").map(Number);
  const ampm = h < 12 ? "AM" : "PM";
  const hh   = h % 12 || 12;
  return `${hh}:${String(m).padStart(2, "0")} ${ampm}`;
};

const hourGroup = (t) => {
  if (!t) return "No time";
  const h = +t.split(":")[0];
  if (h < 9)  return "Early morning";
  if (h < 12) return "Morning";
  if (h < 14) return "Afternoon";
  if (h < 18) return "Late afternoon";
  if (h < 21) return "Evening";
  return "Night";
};

/* ── component ────────────────────────────────────────── */
export default function Reminders() {
  const { p, list, save, rows, patch } = useFitness();

  const [catFilter, setCatFilter] = useState("All");
  const [newMsg,    setNewMsg   ] = useState("");
  const [newTime,   setNewTime  ] = useState("08:00");
  const [newCat,    setNewCat   ] = useState("Custom");
  const [showForm,  setShowForm ] = useState(false);

  const reminders = list(p); // sorted newest first; each has: Message, Time, Date, type

  const filtered = catFilter === "All"
    ? reminders
    : reminders.filter((r) => (r.Cat || "Custom") === catFilter);

  const addReminder = () => {
    if (!newMsg.trim()) return;
    save({ Date: today, type: p, Message: newMsg.trim(), Time: newTime, Cat: newCat });
    setNewMsg("");
    setShowForm(false);
  };

  const addPreset = (preset) => {
    save({
      Date:    today,
      type:    p,
      Message: preset.msg,
      Time:    preset.time,
      Cat:     preset.cat,
    });
  };

  const deleteReminder = (id) => {
    patch({ rows: rows.filter((r) => r.id !== id) });
  };

  /* group by time-of-day */
  const groups = {};
  filtered.forEach((r) => {
    const g = hourGroup(r.Time);
    if (!groups[g]) groups[g] = [];
    groups[g].push(r);
  });
  const GROUP_ORDER = ["Early morning","Morning","Afternoon","Late afternoon","Evening","Night","No time"];
  const sortedGroups = GROUP_ORDER.filter((g) => groups[g]);

  const now = new Date().toTimeString().slice(0, 5);
  const nextReminder = reminders
    .filter((r) => r.Time && r.Time >= now)
    .sort((a, b) => a.Time.localeCompare(b.Time))[0];

  return (
    <LogPage>
      <div className="rem-page">

        {/* ── Hero ──────────────────────────────────────── */}
        <div className="rem-hero">
          <div className="rem-hero-left">
            <div className="rem-hero-eyebrow">
              <BellRing size={16} /> Smart Reminders
            </div>
            <div className="rem-hero-counts">
              <span className="rem-count-num">{reminders.length}</span>
              <span className="rem-count-label">reminder{reminders.length !== 1 ? "s" : ""}</span>
            </div>
            <div className="rem-hero-chips">
              <div className="rem-chip purple">
                <Bell size={12} /> {reminders.length} set
              </div>
              {nextReminder && (
                <div className="rem-chip blue">
                  <Clock size={12} /> Next: {timeToLabel(nextReminder.Time)}
                </div>
              )}
              <div className="rem-chip grey">
                <Zap size={12} /> Active while app is open
              </div>
            </div>
            <button
              className="rem-add-btn on"
              onClick={() => setShowForm((v) => !v)}
            >
              <Plus size={15} /> {showForm ? "Cancel" : "Create reminder"}
            </button>
          </div>

          <div className="rem-hero-orb">
            <span>🔔</span>
          </div>

          <div className="rem-hero-right">
            {/* Stats by category */}
            <div className="rem-cat-stats">
              {Object.entries(CAT_META).slice(0, 4).map(([cat, meta]) => {
                const count = reminders.filter((r) => (r.Cat || "Custom") === cat).length;
                const Icon  = meta.icon;
                return (
                  <div className="rem-cat-stat" key={cat}>
                    <div className="rem-cat-stat-icon" style={{ background: meta.bg, color: meta.color }}>
                      <Icon size={14} />
                    </div>
                    <span>{cat}</span>
                    <b style={{ color: meta.color }}>{count}</b>
                  </div>
                );
              })}
            </div>
            {nextReminder && (
              <div className="rem-next-card">
                <AlarmClock size={14} />
                <div className="rem-next-info">
                  <span>Next reminder</span>
                  <b>{timeToLabel(nextReminder.Time)}</b>
                  <small>{nextReminder.Message}</small>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* ── Create form ───────────────────────────────── */}
        {showForm && (
          <div className="rem-form-card">
            <div className="rem-form-head">
              <Bell size={15} /> <span>New reminder</span>
            </div>
            <div className="rem-form-row">
              <input
                className="rem-form-input"
                type="text"
                placeholder="Reminder message…"
                value={newMsg}
                onChange={(e) => setNewMsg(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && addReminder()}
              />
              <input
                className="rem-form-time"
                type="time"
                value={newTime}
                onChange={(e) => setNewTime(e.target.value)}
              />
            </div>
            <div className="rem-form-cats">
              {Object.entries(CAT_META).map(([cat, meta]) => (
                <button
                  key={cat}
                  className={"rem-form-cat-btn" + (newCat === cat ? " active" : "")}
                  style={newCat === cat ? { background: meta.bg, color: meta.color, borderColor: meta.color } : {}}
                  onClick={() => setNewCat(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
            <button className="rem-form-save on" onClick={addReminder}>
              <CheckCircle size={15} /> Save reminder
            </button>
          </div>
        )}

        {/* ── Category filter ───────────────────────────── */}
        <div className="rem-filter-tabs">
          {CATS.map((c) => {
            const meta  = CAT_META[c];
            const count = c === "All" ? reminders.length : reminders.filter((r) => (r.Cat || "Custom") === c).length;
            return (
              <button
                key={c}
                className={"rem-filter-tab" + (catFilter === c ? " active" : "")}
                style={catFilter === c && meta ? { background: meta.bg, color: meta.color, borderColor: meta.color + "55" } : {}}
                onClick={() => setCatFilter(c)}
              >
                {meta ? React.createElement(meta.icon, { size: 12 }) : <Bell size={12} />}
                {c}
                <span className="rem-filter-count">{count}</span>
              </button>
            );
          })}
        </div>

        {/* ── Reminder list ─────────────────────────────── */}
        {reminders.length > 0 ? (
          <div className="rem-list">
            {sortedGroups.map((group) => (
              <div className="rem-group" key={group}>
                <div className="rem-group-label">
                  <Clock size={12} /> {group}
                </div>
                <div className="rem-group-items">
                  {groups[group]
                    .sort((a, b) => (a.Time || "").localeCompare(b.Time || ""))
                    .map((r) => {
                      const cat  = r.Cat || "Custom";
                      const meta = CAT_META[cat] || CAT_META.Custom;
                      const Icon = meta.icon;
                      const isPast = r.Time && r.Time < now;
                      return (
                        <div
                          key={r.id}
                          className={"rem-item" + (isPast ? " past" : "")}
                          style={{ "--rem-color": meta.color, "--rem-bg": meta.bg }}
                        >
                          <div className="rem-item-icon" style={{ background: meta.bg, color: meta.color }}>
                            <Icon size={16} />
                          </div>
                          <div className="rem-item-body">
                            <div className="rem-item-top">
                              <b>{r.Message}</b>
                              <span
                                className="rem-item-cat"
                                style={{ background: meta.bg, color: meta.color }}
                              >
                                {cat}
                              </span>
                            </div>
                            <div className="rem-item-time">
                              <Clock size={11} />
                              {r.Time ? timeToLabel(r.Time) : "No time set"}
                              {isPast && <span className="rem-item-past-badge">Passed</span>}
                            </div>
                          </div>
                          <button
                            className="rem-delete-btn"
                            onClick={() => deleteReminder(r.id)}
                            title="Delete"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      );
                    })}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="rem-empty">
            <span className="rem-empty-icon">🔕</span>
            <h3>No reminders yet</h3>
            <p>Create a custom reminder or add one of the quick presets below.</p>
          </div>
        )}

        {/* ── Quick presets ─────────────────────────────── */}
        <div className="rem-presets-card">
          <div className="rem-presets-head">
            <Zap size={15} /> <span>Quick presets</span>
            <small>Tap to add instantly</small>
          </div>
          <div className="rem-presets-grid">
            {PRESETS.map((preset, i) => {
              const meta = CAT_META[preset.cat] || CAT_META.Custom;
              return (
                <button
                  key={i}
                  className="rem-preset-btn"
                  onClick={() => addPreset(preset)}
                >
                  <span className="rem-preset-emoji">{preset.icon}</span>
                  <div className="rem-preset-info">
                    <b>{preset.label}</b>
                    <span>{timeToLabel(preset.time)}</span>
                  </div>
                  <span
                    className="rem-preset-cat"
                    style={{ background: meta.bg, color: meta.color }}
                  >
                    {preset.cat}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

      </div>
    </LogPage>
  );
}
