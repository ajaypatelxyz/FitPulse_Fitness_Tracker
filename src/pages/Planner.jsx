import React, { useState } from "react";
import { date, today, exercises } from "../assets/data";
import LogPage from "../components/LogPage";
import { useFitness } from "../context/FitnessContext";
import {
  CalendarDays, ChevronLeft, ChevronRight, Plus,
  Clock, CheckCircle2, Circle, Bed, Dumbbell,
  Flame, Zap, Target, TrendingUp, BarChart2,
  ChevronDown, ChevronUp, Trash2,
} from "lucide-react";

/* ── helpers ──────────────────────────────────────────── */
const DAYS  = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
const MONTHS = ["January","February","March","April","May","June",
                "July","August","September","October","November","December"];

const STATUS_META = {
  Scheduled: { color: "#6366f1", bg: "#eef2ff",  icon: Circle,        label: "Scheduled" },
  Completed: { color: "#10b981", bg: "#dcfce7",  icon: CheckCircle2,  label: "Completed" },
  Rest:      { color: "#94a3b8", bg: "#f1f5f9",  icon: Bed,           label: "Rest day"  },
};

const DIFF_META = {
  Easy:     { color: "#10b981", bg: "#dcfce7" },
  Medium:   { color: "#f59e0b", bg: "#fef9c3" },
  Advanced: { color: "#ef4444", bg: "#fee2e2" },
};

const fmtDate = (d) => {
  const dt = new Date(d + "T12:00:00");
  return dt.toLocaleDateString("en", { weekday: "short", month: "short", day: "numeric" });
};

const isoDate = (d) => d.toISOString().slice(0, 10);

/* parse exercises array → objects */
const EXERCISES = exercises.map((e) => {
  const [name, group, equipment, difficulty, tip] = e.split("|");
  return { name, group, equipment, difficulty, tip };
});

const QUICK_TEMPLATES = [
  { name: "Full Body Blast",  items: ["Squat","Push-up","Plank"], mins: 45 },
  { name: "Cardio Day",       items: ["Running","HIIT Express"],  mins: 30 },
  { name: "Upper Body",       items: ["Push-up","Curl","Row"],    mins: 40 },
  { name: "Flexibility",      items: ["Yoga Stretch"],            mins: 30 },
];

/* ── component ────────────────────────────────────────── */
export default function Planner() {
  const { p, day, Y, rows, list, add, save, patch, plans } = useFitness();

  const [viewMonth, setViewMonth] = useState(() => {
    const d = new Date(today);
    return { year: d.getFullYear(), month: d.getMonth() };
  });
  const [showTemplates, setShowTemplates] = useState(false);
  const [expandedId,    setExpandedId   ] = useState(null);

  const allPlans = list(p);

  /* selected day plans */
  const dayPlans    = allPlans.filter((r) => r.Date === day);
  const scheduled   = dayPlans.filter((r) => r.Status === "Scheduled").length;
  const completed   = dayPlans.filter((r) => r.Status === "Completed").length;
  const totalMins   = dayPlans.reduce((s, r) => s + (+r.Minutes || 0), 0);
  const totalKcal   = dayPlans.reduce((s, r) => s + (+r.Minutes * 4 || 0), 0);

  /* week strip (7 days from today) */
  const weekDays = Array.from({ length: 7 }, (_, i) => {
    const dStr = date(i - 3); // Mon–Sun centred on today
    const dPlans = allPlans.filter((r) => r.Date === dStr);
    const dt     = new Date(dStr + "T12:00:00");
    return {
      dStr,
      dayNum:  dt.getDate(),
      dayName: DAYS[dt.getDay()],
      isToday: dStr === today,
      plans:   dPlans,
      done:    dPlans.filter((r) => r.Status === "Completed").length,
      total:   dPlans.length,
    };
  });

  /* calendar grid */
  const calFirst = new Date(viewMonth.year, viewMonth.month, 1);
  const calLast  = new Date(viewMonth.year, viewMonth.month + 1, 0);
  const startPad = calFirst.getDay();
  const calCells = Array.from({ length: startPad + calLast.getDate() }, (_, i) => {
    if (i < startPad) return null;
    const dStr  = isoDate(new Date(viewMonth.year, viewMonth.month, i - startPad + 1));
    const dPlans = allPlans.filter((r) => r.Date === dStr);
    return {
      dStr,
      day:     i - startPad + 1,
      isToday: dStr === today,
      isSelected: dStr === day,
      plans:   dPlans,
      done:    dPlans.filter((r) => r.Status === "Completed").length,
    };
  });

  /* week stats */
  const weekStart = date(-6);
  const weekPlans = allPlans.filter((r) => r.Date >= weekStart);
  const weekDone  = weekPlans.filter((r) => r.Status === "Completed").length;
  const weekMins  = weekPlans.reduce((s, r) => s + (+r.Minutes || 0), 0);

  /* log a full template */
  const logTemplate = (tmpl) => {
    tmpl.items.forEach((name) => {
      const ex = EXERCISES.find((e) => e.name === name);
      save({
        Date: day, type: p,
        Exercise: name,
        Minutes:  Math.round(tmpl.mins / tmpl.items.length),
        Status:   "Scheduled",
        ...(ex ? { Equipment: ex.equipment } : {}),
      });
    });
    setShowTemplates(false);
  };

  const markComplete = (r) => save({ ...r, Status: "Completed" });
  const markRest     = (r) => save({ ...r, Status: "Rest" });
  const deleteEntry  = (id) => patch({ rows: rows.filter((r) => r.id !== id) });

  return (
    <LogPage>
      <div className="pln-page">

        {/* ── Week strip ──────────────────────────────── */}
        <div className="pln-week-strip">
          {weekDays.map((wd) => (
            <button
              key={wd.dStr}
              className={"pln-week-day" + (wd.dStr === day ? " selected" : "") + (wd.isToday ? " today" : "")}
              onClick={() => Y(wd.dStr)}
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                const r = rows.find((x) => x.id == e.dataTransfer.getData("text"));
                if (r) save({ ...r, Date: wd.dStr });
              }}
            >
              <span className="pln-wd-name">{wd.dayName}</span>
              <span className="pln-wd-num">{wd.dayNum}</span>
              {wd.total > 0 && (
                <div className="pln-wd-dots">
                  {wd.done > 0 && <span className="pln-dot green" />}
                  {wd.total - wd.done > 0 && <span className="pln-dot purple" />}
                </div>
              )}
            </button>
          ))}
        </div>

        {/* ── Main layout ─────────────────────────────── */}
        <div className="pln-layout">

          {/* Left: calendar */}
          <div className="pln-calendar-col">
            <div className="pln-cal-card">
              <div className="pln-cal-nav">
                <button className="pln-cal-arrow" onClick={() => setViewMonth((v) => {
                  const d = new Date(v.year, v.month - 1);
                  return { year: d.getFullYear(), month: d.getMonth() };
                })}>
                  <ChevronLeft size={16} />
                </button>
                <b>{MONTHS[viewMonth.month]} {viewMonth.year}</b>
                <button className="pln-cal-arrow" onClick={() => setViewMonth((v) => {
                  const d = new Date(v.year, v.month + 1);
                  return { year: d.getFullYear(), month: d.getMonth() };
                })}>
                  <ChevronRight size={16} />
                </button>
              </div>
              <div className="pln-cal-grid">
                {DAYS.map((d) => (
                  <div key={d} className="pln-cal-header">{d}</div>
                ))}
                {calCells.map((cell, i) =>
                  cell === null ? (
                    <div key={i} className="pln-cal-empty" />
                  ) : (
                    <button
                      key={cell.dStr}
                      className={
                        "pln-cal-cell" +
                        (cell.isToday    ? " today"    : "") +
                        (cell.isSelected ? " selected" : "")
                      }
                      onClick={() => Y(cell.dStr)}
                    >
                      <span>{cell.day}</span>
                      {cell.plans.length > 0 && (
                        <div className="pln-cal-dots">
                          {cell.done > 0           && <span className="pln-dot green" />}
                          {cell.plans.length - cell.done > 0 && <span className="pln-dot purple" />}
                        </div>
                      )}
                    </button>
                  )
                )}
              </div>
            </div>

            {/* Week summary */}
            <div className="pln-week-summary">
              <div className="pln-section-head">
                <BarChart2 size={14} /> <span>This week</span>
              </div>
              <div className="pln-week-stats">
                {[
                  { label: "Scheduled", val: weekPlans.length,                      color: "#6366f1", icon: Target       },
                  { label: "Completed", val: weekDone,                              color: "#10b981", icon: CheckCircle2 },
                  { label: "Minutes",   val: weekMins,                              color: "#f97316", icon: Clock        },
                  { label: "Completion",val: weekPlans.length ? Math.round((weekDone / weekPlans.length) * 100) + "%" : "—",
                                                                                    color: "#0ea5e9", icon: TrendingUp   },
                ].map(({ label, val, color, icon: Icon }) => (
                  <div className="pln-week-stat" key={label}>
                    <div className="pln-week-stat-icon" style={{ background: color + "18", color }}>
                      <Icon size={14} />
                    </div>
                    <div>
                      <span>{label}</span>
                      <b style={{ color }}>{val}</b>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: day plan */}
          <div className="pln-day-col">

            {/* Day header */}
            <div className="pln-day-header">
              <div className="pln-day-title">
                <CalendarDays size={18} />
                <div>
                  <b>{fmtDate(day)}</b>
                  {day === today && <span className="pln-today-badge">Today</span>}
                </div>
              </div>
              <div className="pln-day-meta">
                {dayPlans.length > 0 && (
                  <>
                    <span className="pln-meta-chip purple"><Dumbbell size={11} /> {dayPlans.length} plan{dayPlans.length !== 1 ? "s" : ""}</span>
                    <span className="pln-meta-chip green"><CheckCircle2 size={11} /> {completed} done</span>
                    {totalMins > 0 && <span className="pln-meta-chip orange"><Clock size={11} /> {totalMins} min</span>}
                    {totalKcal > 0 && <span className="pln-meta-chip red"><Flame size={11} /> ~{totalKcal} kcal</span>}
                  </>
                )}
              </div>
              <div className="pln-day-actions">
                <button
                  className="pln-btn-ghost"
                  onClick={() => setShowTemplates((v) => !v)}
                >
                  <Zap size={14} /> Templates
                </button>
                <button
                  className="pln-btn-primary on"
                  onClick={() => add(p, { Date: day })}
                >
                  <Plus size={14} /> Add plan
                </button>
              </div>
            </div>

            {/* Template panel */}
            {showTemplates && (
              <div className="pln-templates">
                <div className="pln-section-head">
                  <Zap size={13} /> <span>Workout templates</span>
                  <small>Tap to schedule for {fmtDate(day)}</small>
                </div>
                <div className="pln-template-grid">
                  {QUICK_TEMPLATES.map((tmpl) => (
                    <button
                      key={tmpl.name}
                      className="pln-template-btn"
                      onClick={() => logTemplate(tmpl)}
                    >
                      <b>{tmpl.name}</b>
                      <span>{tmpl.items.join(" · ")}</span>
                      <div className="pln-template-footer">
                        <span><Clock size={11} /> {tmpl.mins} min</span>
                        <span><Flame size={11} /> ~{tmpl.mins * 4} kcal</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Plan cards */}
            {dayPlans.length > 0 ? (
              <div className="pln-plan-list">
                {dayPlans.map((r) => {
                  const sm      = STATUS_META[r.Status] || STATUS_META.Scheduled;
                  const SIcon   = sm.icon;
                  const isExp   = expandedId === r.id;
                  const ex      = EXERCISES.find((e) => e.name === r.Exercise);
                  const diff    = ex ? DIFF_META[ex.difficulty] : null;

                  return (
                    <div
                      key={r.id}
                      className={"pln-plan-card" + (r.Status === "Completed" ? " done" : r.Status === "Rest" ? " rest" : "")}
                      style={{ "--sc": sm.color, "--sb": sm.bg }}
                      draggable
                      onDragStart={(e) => e.dataTransfer.setData("text", r.id)}
                    >
                      <div className="pln-plan-top">
                        <div className="pln-plan-icon" style={{ background: sm.bg, color: sm.color }}>
                          <SIcon size={16} />
                        </div>
                        <div className="pln-plan-info">
                          <b>{r.Exercise || "Workout"}</b>
                          <div className="pln-plan-chips">
                            {r.Time    && <span className="pln-info-chip"><Clock size={10} /> {r.Time}</span>}
                            {r.Minutes && <span className="pln-info-chip"><Clock size={10} /> {r.Minutes} min</span>}
                            {diff && (
                              <span className="pln-info-chip" style={{ background: diff.bg, color: diff.color }}>
                                {ex.difficulty}
                              </span>
                            )}
                            <span className="pln-info-chip" style={{ background: sm.bg, color: sm.color }}>
                              {sm.label}
                            </span>
                          </div>
                        </div>
                        <div className="pln-plan-actions">
                          {r.Status === "Scheduled" && (
                            <button className="pln-action-btn green" onClick={() => markComplete(r)}>
                              <CheckCircle2 size={14} /> Done
                            </button>
                          )}
                          <button
                            className="pln-expand-btn"
                            onClick={() => setExpandedId(isExp ? null : r.id)}
                          >
                            {isExp ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                          </button>
                          <button
                            className="pln-delete-btn"
                            onClick={() => deleteEntry(r.id)}
                          >
                            <Trash2 size={13} />
                          </button>
                        </div>
                      </div>

                      {isExp && ex && (
                        <div className="pln-plan-detail">
                          <div className="pln-detail-row"><span>Muscle group</span><b>{ex.group}</b></div>
                          <div className="pln-detail-row"><span>Equipment</span>  <b>{ex.equipment}</b></div>
                          <div className="pln-detail-row"><span>Difficulty</span>
                            <b style={diff ? { color: diff.color } : {}}>{ex.difficulty}</b>
                          </div>
                          <p className="pln-detail-tip">💡 {ex.tip}</p>
                        </div>
                      )}

                      {r.Status === "Scheduled" && (
                        <div className="pln-plan-progress">
                          <div className="pln-progress-bar" />
                        </div>
                      )}
                      {r.Status === "Completed" && (
                        <div className="pln-plan-progress done">
                          <div className="pln-progress-bar done" style={{ width: "100%" }} />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="pln-empty">
                <span className="pln-empty-icon">📅</span>
                <h3>No plans for {fmtDate(day)}</h3>
                <p>Add a workout plan or use a template to get started.</p>
                <button className="pln-btn-primary on" onClick={() => add(p, { Date: day })}>
                  <Plus size={14} /> Add first plan
                </button>
              </div>
            )}

          </div>
        </div>

      </div>
    </LogPage>
  );
}
