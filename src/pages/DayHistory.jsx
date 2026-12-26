import React, { useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Download,
  CalendarDays,
  CalendarX,
} from "lucide-react";
import { today, date } from "../assets/data";
import { useFitness } from "../context/FitnessContext";

/* ── helpers ─────────────────────────────────────────── */
const toISO = (dt) =>
  [
    dt.getFullYear(),
    String(dt.getMonth() + 1).padStart(2, "0"),
    String(dt.getDate()).padStart(2, "0"),
  ].join("-");

const prettyDate = (iso) =>
  new Date(iso + "T00:00:00").toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

const num = (arr, k) => arr.reduce((s, r) => s + (+r[k] || 0), 0);

const sleepHours = (r) => {
  if (!r.Bedtime || !r.Wake) return 0;
  return (
    ((Date.parse(r.Date + "T" + r.Wake) -
      Date.parse(r.Date + "T" + r.Bedtime) +
      86400000) %
      86400000) /
    3600000
  );
};

/* per-type presentation: title + detail lines */
const META = {
  Workouts: {
    label: "Workouts",
    emoji: "🏋️",
    color: "#7c3aed",
    bg: "#f5f3ff",
    title: (r) => r.Exercise || "Workout",
    lines: (r) => [
      r.Minutes && { label: "Minutes", val: `${r.Minutes} min` },
      r.Kcal && { label: "Calories", val: `${r.Kcal} kcal` },
      r.Sets && { label: "Sets", val: r.Sets },
      r.Reps && { label: "Reps", val: r.Reps },
      r.Kg && { label: "Weight", val: `${r.Kg} kg` },
      r.Notes && { label: "Notes", val: r.Notes },
    ],
  },
  Activity: {
    label: "Activity",
    emoji: "👟",
    color: "#6366f1",
    bg: "#eef2ff",
    title: () => "Activity",
    lines: (r) => [
      r.Steps && { label: "Steps", val: r.Steps },
      r.Km && { label: "Distance", val: `${r.Km} km` },
      r.Minutes && { label: "Minutes", val: `${r.Minutes} min` },
      r.Kcal && { label: "Calories", val: `${r.Kcal} kcal` },
    ],
  },
  Water: {
    label: "Water",
    emoji: "💧",
    color: "#0ea5e9",
    bg: "#e0f2fe",
    title: () => "Water",
    lines: (r) => [r.Ml && { label: "Water", val: `${r.Ml} ml` }],
  },
  Sleep: {
    label: "Sleep",
    emoji: "😴",
    color: "#8b5cf6",
    bg: "#f5f3ff",
    title: (r) => (r.Quality ? `${r.Quality} sleep` : "Sleep"),
    lines: (r) => [
      sleepHours(r) && { label: "Slept", val: `${sleepHours(r).toFixed(1)} h` },
      r.Bedtime && { label: "Bedtime", val: r.Bedtime },
      r.Wake && { label: "Wake", val: r.Wake },
      r.Quality && { label: "Quality", val: r.Quality },
    ],
  },
  Meals: {
    label: "Meals",
    emoji: "🍽️",
    color: "#10b981",
    bg: "#ecfdf5",
    title: (r) => r.Food || r.Meal || "Meal",
    lines: (r) => [
      r.Kcal && { label: "Calories", val: `${r.Kcal} kcal` },
      r.Protein && { label: "Protein", val: `${r.Protein} g` },
      r.Carbs && { label: "Carbs", val: `${r.Carbs} g` },
      r.Fat && { label: "Fat", val: `${r.Fat} g` },
      r.Fibre && { label: "Fibre", val: `${r.Fibre} g` },
    ],
  },
  Body: {
    label: "Measurements",
    emoji: "📏",
    color: "#f43f5e",
    bg: "#fff1f2",
    title: () => "Measurement",
    lines: (r) => [
      r.Kg && { label: "Weight", val: `${r.Kg} kg` },
      r.Waist && { label: "Waist", val: `${r.Waist} cm` },
      r.Chest && { label: "Chest", val: `${r.Chest} cm` },
      r.Arm && { label: "Arm", val: `${r.Arm} cm` },
      r.Height && { label: "Height", val: `${r.Height} cm` },
    ],
  },
  Planner: {
    label: "Planner",
    emoji: "🗓️",
    color: "#0ea5e9",
    bg: "#e0f2fe",
    title: (r) => r.Exercise || "Planned",
    lines: (r) => [
      r.Minutes && { label: "Minutes", val: `${r.Minutes} min` },
      r.Time && { label: "Time", val: r.Time },
      r.Status && { label: "Status", val: r.Status },
    ],
  },
  Goals: {
    label: "Goals",
    emoji: "🎯",
    color: "#7c3aed",
    bg: "#f5f3ff",
    title: (r) => r.Goal || "Goal",
    lines: (r, sum) => [
      r.Target && {
        label: "Progress",
        val: `${sum(r.Metric, r.Date, r.Deadline)} / ${r.Target}`,
      },
      r.Metric && { label: "Metric", val: r.Metric },
      r.Deadline && { label: "Deadline", val: r.Deadline },
    ],
  },
  Reminders: {
    label: "Reminders",
    emoji: "🔔",
    color: "#f59e0b",
    bg: "#fffbeb",
    title: (r) => r.Message || "Reminder",
    lines: (r) => [r.Time && { label: "Time", val: r.Time }],
  },
};

const ORDER = [
  "Workouts",
  "Activity",
  "Water",
  "Sleep",
  "Meals",
  "Body",
  "Planner",
  "Goals",
  "Reminders",
];

/* ── circular progress ring ──────────────────────────── */
const RING_R = 52;
const RING_C = 2 * Math.PI * RING_R;

function Ring({ value, goal, color }) {
  const pct = goal > 0 ? Math.min(1, value / goal) : 0;
  return (
    <div className="dlog-ring">
      <svg viewBox="0 0 120 120" aria-hidden="true">
        <circle className="dlog-ring-track" cx="60" cy="60" r={RING_R} />
        <circle
          className="dlog-ring-bar"
          cx="60"
          cy="60"
          r={RING_R}
          style={{
            stroke: color,
            strokeDasharray: RING_C,
            strokeDashoffset: RING_C * (1 - pct),
          }}
        />
      </svg>
    </div>
  );
}

/* ── PDF export ──────────────────────────────────────── */
const hexToRgb = (hex) => {
  const h = String(hex || "#7126ff").replace("#", "");
  return [
    parseInt(h.slice(0, 2), 16),
    parseInt(h.slice(2, 4), 16),
    parseInt(h.slice(4, 6), 16),
  ];
};

function buildPdf({ jsPDF, autoTable, iso, pretty, user, summary, sections }) {
  const doc = new jsPDF({ unit: "pt", format: "a4" });
  const W = doc.internal.pageSize.getWidth();
  const H = doc.internal.pageSize.getHeight();
  const M = 40;
  const ACCENT = [113, 38, 255];

  /* ── gradient header band ── */
  const bandH = 104;
  const g1 = [91, 33, 182];
  const g2 = [139, 92, 246];
  const steps = 64;
  const bw = W / steps;
  for (let i = 0; i < steps; i++) {
    const t = i / (steps - 1);
    doc.setFillColor(
      Math.round(g1[0] + (g2[0] - g1[0]) * t),
      Math.round(g1[1] + (g2[1] - g1[1]) * t),
      Math.round(g1[2] + (g2[2] - g1[2]) * t),
    );
    doc.rect(i * bw, 0, bw + 0.6, bandH, "F");
  }

  /* logo mark */
  doc.setFillColor(255, 255, 255);
  doc.roundedRect(M, 32, 40, 40, 11, 11, "F");
  doc.setTextColor(ACCENT[0], ACCENT[1], ACCENT[2]);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(22);
  doc.text("F", M + 20, 60, { align: "center" });

  /* titles */
  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(21);
  doc.text("FitPulse", M + 54, 51);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10.5);
  doc.setTextColor(228, 219, 255);
  doc.text("Daily Activity Report", M + 54, 68);

  /* date + user */
  doc.setFont("helvetica", "bold");
  doc.setFontSize(12.5);
  doc.setTextColor(255, 255, 255);
  doc.text(pretty, W - M, 49, { align: "right" });
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.setTextColor(228, 219, 255);
  doc.text(user || "Athlete", W - M, 66, { align: "right" });

  let y = 144;

  /* summary cards */
  if (summary.length) {
    doc.setTextColor(30, 27, 46);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(12);
    doc.text("Daily Summary", M, y);
    y += 16;
    const cols = 4;
    const gap = 12;
    const cw = (W - M * 2 - gap * (cols - 1)) / cols;
    const ch = 66;
    summary.forEach((s, i) => {
      const cx = M + (i % cols) * (cw + gap);
      const cy = y + Math.floor(i / cols) * (ch + gap);
      const c = hexToRgb(s.color);
      doc.setFillColor(249, 248, 255);
      doc.roundedRect(cx, cy, cw, ch, 10, 10, "F");
      doc.setFillColor(c[0], c[1], c[2]);
      doc.roundedRect(cx, cy + 11, 4, ch - 22, 2, 2, "F");
      doc.setTextColor(140, 138, 162);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(7.5);
      doc.text(String(s.label).toUpperCase(), cx + 14, cy + 27);
      doc.setTextColor(c[0], c[1], c[2]);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(16);
      doc.text(String(s.value), cx + 14, cy + 49);
    });
    y += Math.ceil(summary.length / cols) * (ch + gap) + 10;
  }

  /* sections */
  if (!sections.length) {
    doc.setTextColor(128, 126, 148);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(11);
    doc.text("No work was recorded on this date.", M, y + 10);
  } else {
    sections.forEach((sec) => {
      if (y > H - 130) {
        doc.addPage();
        y = 70;
      }
      const c = hexToRgb(sec.color);
      doc.setFillColor(c[0], c[1], c[2]);
      doc.roundedRect(M, y - 10, 12, 12, 3, 3, "F");
      doc.setTextColor(30, 27, 46);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(12);
      doc.text(sec.label, M + 20, y);
      autoTable(doc, {
        startY: y + 10,
        head: [["Item", "Details"]],
        body: sec.rows.map((r) => [r.title, r.details || "—"]),
        theme: "grid",
        headStyles: {
          fillColor: ACCENT,
          textColor: 255,
          fontSize: 9.5,
          fontStyle: "bold",
          halign: "left",
        },
        styles: {
          fontSize: 9,
          cellPadding: 7,
          textColor: [45, 42, 60],
          lineColor: [235, 232, 246],
          lineWidth: 0.5,
        },
        alternateRowStyles: { fillColor: [250, 249, 255] },
        columnStyles: {
          0: { cellWidth: 175, fontStyle: "bold", textColor: [50, 45, 90] },
        },
        margin: { left: M, right: M },
      });
      y = doc.lastAutoTable.finalY + 22;
    });
  }

  /* footer on every page */
  const total = doc.internal.getNumberOfPages();
  for (let i = 1; i <= total; i++) {
    doc.setPage(i);
    doc.setDrawColor(235, 232, 246);
    doc.setLineWidth(0.8);
    doc.line(M, H - 44, W - M, H - 44);
    doc.setTextColor(150, 148, 168);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8.5);
    doc.text("Generated by FitPulse", M, H - 29);
    doc.text(`Page ${i} of ${total}`, W - M, H - 29, { align: "right" });
  }

  doc.save(`FitPulse-${iso}.pdf`);
}

/* ── component ───────────────────────────────────────── */
export default function DayHistory() {
  const { d, rows, sum } = useFitness();
  const [sel, setSel] = useState(date(-1)); // default to yesterday

  /* daily goals each section ring is measured against */
  const G = {
    Minutes: d.Minutes || 60,
    Steps: d.Steps || 10000,
    Ml: d.Ml || 2500,
    Kcal: 2000,
    Sleep: 8,
    Weight: 100,
  };

  /* per-section ring value + secondary info for the selected day */
  const sectionStat = (type, items) => {
    switch (type) {
      case "Workouts": {
        const mins = num(items, "Minutes");
        const kcal = num(items, "Kcal");
        const sets = num(items, "Sets");
        return {
          ring: {
            value: mins,
            goal: G.Minutes,
            unit: "min",
            cap: "active today",
          },
          info: [
            kcal && { label: "Calories", value: `${kcal} kcal` },
            sets && { label: "Total sets", value: sets },
            { label: "Sessions", value: items.length },
          ].filter(Boolean),
        };
      }
      case "Activity": {
        const steps = num(items, "Steps");
        const km = num(items, "Km");
        const mins = num(items, "Minutes");
        const kcal = num(items, "Kcal");
        return {
          ring: {
            value: steps,
            goal: G.Steps,
            unit: "steps",
            cap: "steps today",
          },
          info: [
            km && { label: "Distance", value: `${km} km` },
            mins && { label: "Active", value: `${mins} min` },
            kcal && { label: "Calories", value: `${kcal} kcal` },
          ].filter(Boolean),
        };
      }
      case "Water": {
        const ml = num(items, "Ml");
        return {
          ring: { value: ml, goal: G.Ml, unit: "ml", cap: "water today" },
          info: [{ label: "Entries", value: items.length }].filter(Boolean),
        };
      }
      case "Sleep": {
        const h = items.reduce((s, r) => s + sleepHours(r), 0);
        const last = items[items.length - 1] || {};
        return {
          ring: {
            value: +h.toFixed(1),
            goal: G.Sleep,
            unit: "h",
            cap: "sleep today",
          },
          info: [
            last.Bedtime && { label: "Bedtime", value: last.Bedtime },
            last.Wake && { label: "Wake", value: last.Wake },
            last.Quality && { label: "Quality", value: last.Quality },
            { label: "Entries", value: items.length },
          ].filter(Boolean),
        };
      }
      case "Meals": {
        const kcal = num(items, "Kcal");
        const p = num(items, "Protein");
        const c = num(items, "Carbs");
        const f = num(items, "Fat");
        const fb = num(items, "Fibre");
        return {
          ring: { value: kcal, goal: G.Kcal, unit: "kcal", cap: "kcal today" },
          info: [
            p && { label: "Protein", value: `${p} g` },
            c && { label: "Carbs", value: `${c} g` },
            f && { label: "Fat", value: `${f} g` },
            fb && { label: "Fibre", value: `${fb} g` },
          ].filter(Boolean),
        };
      }
      case "Body": {
        const last = items[items.length - 1] || {};
        return {
          ring: {
            value: +last.Kg || 0,
            goal: G.Weight,
            unit: "kg",
            cap: "current weight",
          },
          info: [
            last.Waist && { label: "Waist", value: `${last.Waist} cm` },
            last.Chest && { label: "Chest", value: `${last.Chest} cm` },
            last.Arm && { label: "Arm", value: `${last.Arm} cm` },
            last.Height && { label: "Height", value: `${last.Height} cm` },
          ].filter(Boolean),
        };
      }
      case "Planner": {
        const mins = num(items, "Minutes");
        const done = items.filter((r) => r.Status === "Completed").length;
        return {
          ring: {
            value: mins,
            goal: G.Minutes,
            unit: "min",
            cap: "planned today",
          },
          info: [
            { label: "Completed", value: done },
            { label: "Planned", value: items.length },
          ].filter(Boolean),
        };
      }
      case "Goals": {
        const pcts = items.map((r) => {
          const t = +r.Target || 0;
          if (!t) return 0;
          return Math.min(100, (sum(r.Metric, r.Date, r.Deadline) / t) * 100);
        });
        const avg = pcts.length
          ? Math.round(pcts.reduce((s, x) => s + x, 0) / pcts.length)
          : 0;
        return {
          ring: { value: avg, goal: 100, unit: "%", cap: "goals progress" },
          info: [{ label: "Goals", value: items.length }].filter(Boolean),
        };
      }
      default:
        return { ring: null, info: [] };
    }
  };

  const dayRows = rows.filter((r) => r.Date === sel);
  const byType = (t) => dayRows.filter((r) => r.type === t);

  const wRows = byType("Workouts");
  const aRows = byType("Activity");
  const minutes = num(wRows, "Minutes") + num(aRows, "Minutes");
  const kcal = num(wRows, "Kcal") + num(aRows, "Kcal");
  const steps = num(aRows, "Steps");
  const km = num(aRows, "Km");
  const water = num(byType("Water"), "Ml");
  const sleepH = byType("Sleep").reduce((s, r) => s + sleepHours(r), 0);

  const summary = [
    wRows.length && {
      label: "Workouts",
      value: wRows.length,
      emoji: "🏋️",
      color: "#7c3aed",
    },
    minutes && {
      label: "Active time",
      value: `${minutes} min`,
      emoji: "⏱️",
      color: "#10b981",
    },
    kcal && {
      label: "Calories",
      value: `${kcal} kcal`,
      emoji: "🔥",
      color: "#f97316",
    },
    steps && {
      label: "Steps",
      value: steps.toLocaleString(),
      emoji: "👟",
      color: "#6366f1",
    },
    km && { label: "Distance", value: `${km} km`, emoji: "🛣️", color: "#0ea5e9" },
    water && {
      label: "Water",
      value: `${(water / 1000).toFixed(2)} L`,
      emoji: "💧",
      color: "#0ea5e9",
    },
    sleepH && {
      label: "Sleep",
      value: `${sleepH.toFixed(1)} h`,
      emoji: "😴",
      color: "#8b5cf6",
    },
  ].filter(Boolean);

  const sections = ORDER.filter((t) => byType(t).length).map((t) => ({
    type: t,
    ...META[t],
    items: byType(t),
  }));

  const hasAny = dayRows.length > 0;
  const pretty = prettyDate(sel);
  const isToday = sel >= today;

  const shift = (n) => {
    const dt = new Date(sel + "T00:00:00");
    dt.setDate(dt.getDate() + n);
    const ns = toISO(dt);
    if (ns > today) return;
    setSel(ns);
  };

  const onSync = async () => {
    if (!hasAny) return;
    // lazy-load the (heavy) PDF libraries only when exporting
    const { jsPDF } = await import("jspdf");
    const { autoTable } = await import("jspdf-autotable");
    buildPdf({
      jsPDF,
      autoTable,
      iso: sel,
      pretty,
      user: d.Name,
      summary: summary.map(({ label, value, color }) => ({ label, value, color })),
      sections: sections.map((s) => ({
        label: s.label,
        color: s.color,
        rows: s.items.map((r) => ({
          title: s.title(r),
          details: (s.lines(r, sum) || [])
            .filter(Boolean)
            .map((b) => `${b.label}: ${b.val}`)
            .join("   ·   "),
        })),
      })),
    });
  };

  return (
    <div className="dlog-page">
      {/* ── Hero / date picker ───────────────────────── */}
      <div className="dlog-hero">
        <div className="dlog-hero-top">
          <div className="dlog-hero-head">
            <span className="dlog-eyebrow">DAILY LOG</span>
            <h2>{pretty}</h2>
          </div>
          <button
            className="dlog-pdf"
            onClick={onSync}
            disabled={!hasAny}
            title={hasAny ? "Download this day as PDF" : "No data to export"}
          >
            <Download size={16} /> Download PDF
          </button>
        </div>

        <div className="dlog-bar">
          <button
            className="dlog-nav"
            onClick={() => shift(-1)}
            aria-label="Previous day"
          >
            <ChevronLeft size={18} />
          </button>
          <label className="dlog-date-field">
            <CalendarDays size={16} />
            <input
              type="date"
              value={sel}
              max={today}
              onChange={(e) => e.target.value && setSel(e.target.value)}
            />
          </label>
          <button
            className="dlog-nav"
            onClick={() => shift(1)}
            disabled={isToday}
            aria-label="Next day"
          >
            <ChevronRight size={18} />
          </button>
        </div>

        {hasAny && (
          <div className="dlog-summary">
            {summary.map(({ label, value, emoji, color }) => (
              <div className="dlog-stat" key={label}>
                <span
                  className="dlog-stat-badge"
                  style={{ background: `${color}1a` }}
                >
                  {emoji}
                </span>
                <span className="dlog-stat-label">{label}</span>
                <b className="dlog-stat-val" style={{ color }}>
                  {value}
                </b>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* ── Sections ─────────────────────────────────── */}
      <div className="dlog-sections">
      {sections.map((sec) => {
        const stat = sectionStat(sec.type, sec.items);
        return (
          <div className="dlog-section" key={sec.type}>
            <div className="dlog-sec-head">
              <span className="dlog-sec-icon" style={{ background: sec.bg }}>
                {sec.emoji}
              </span>
              <b>{sec.label}</b>
              <span className="dlog-sec-count">{sec.items.length}</span>
            </div>

            {stat.ring && (
              <div className="dlog-ringbox">
                <div className="dlog-ringwrap">
                  <Ring
                    value={stat.ring.value}
                    goal={stat.ring.goal}
                    color={sec.color}
                  />
                  <div className="dlog-ring-center">
                    <b className="dlog-ring-val" style={{ color: sec.color }}>
                      {stat.ring.value.toLocaleString()}
                    </b>
                    <span className="dlog-ring-cap">{stat.ring.cap}</span>
                  </div>
                </div>
                <span className="dlog-ring-goal">
                  Goal: {stat.ring.goal.toLocaleString()} {stat.ring.unit}
                </span>
                {stat.info.length > 0 && (
                  <div className="dlog-ring-info">
                    {stat.info.map((x) => (
                      <span key={x.label}>
                        <i>{x.label}</i>
                        <b>{x.value}</b>
                      </span>
                    ))}
                  </div>
                )}
              </div>
            )}

            <div className="dlog-rows">
              {sec.items.map((r) => {
                const lines = sec.lines(r, sum).filter(Boolean);
                return (
                  <div className="dlog-row" key={r.id}>
                    <b className="dlog-row-title">{sec.title(r)}</b>
                    {lines.length > 0 && (
                      <p className="dlog-row-info">
                        {lines
                          .map((l) => `${l.label} ${l.val}`)
                          .join("  ·  ")}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}
      </div>

      {/* ── Empty state ──────────────────────────────── */}
      {!hasAny && (
        <div className="dlog-empty">
          <CalendarX />
          <b>No work logged</b>
          <small>
            Nothing was recorded on {pretty}. Pick another date to review.
          </small>
        </div>
      )}
    </div>
  );
}
