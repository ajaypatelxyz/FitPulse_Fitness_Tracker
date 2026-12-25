import React, { useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Download,
  CalendarDays,
  CalendarX,
  Dumbbell,
  Footprints,
  Droplet,
  Moon,
  Utensils,
  Scale,
  Target,
  Bell,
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

/* per-type presentation: title + detail chips */
const META = {
  Workouts: {
    label: "Workouts",
    emoji: "🏋️",
    icon: Dumbbell,
    color: "#7c3aed",
    bg: "#f5f3ff",
    title: (r) => r.Exercise || "Workout",
    chips: (r) => [
      r.Minutes && ["Minutes", `${r.Minutes} min`],
      r.Kcal && ["Calories", `${r.Kcal} kcal`],
      r.Sets && ["Sets", r.Sets],
      r.Reps && ["Reps", r.Reps],
      r.Kg && ["Weight", `${r.Kg} kg`],
      r.Notes && ["Notes", r.Notes],
    ],
  },
  Activity: {
    label: "Activity",
    emoji: "👟",
    icon: Footprints,
    color: "#6366f1",
    bg: "#eef2ff",
    title: (r) => (r.Steps ? `${r.Steps} steps` : "Activity"),
    chips: (r) => [
      r.Km && ["Distance", `${r.Km} km`],
      r.Minutes && ["Minutes", `${r.Minutes} min`],
      r.Kcal && ["Calories", `${r.Kcal} kcal`],
    ],
  },
  Water: {
    label: "Water",
    emoji: "💧",
    icon: Droplet,
    color: "#0ea5e9",
    bg: "#e0f2fe",
    title: (r) => `${r.Ml} ml`,
    chips: () => [],
  },
  Sleep: {
    label: "Sleep",
    emoji: "😴",
    icon: Moon,
    color: "#8b5cf6",
    bg: "#f5f3ff",
    title: (r) => (r.Quality ? `${r.Quality} sleep` : "Sleep"),
    chips: (r) => [
      r.Bedtime && ["Bedtime", r.Bedtime],
      r.Wake && ["Wake", r.Wake],
      sleepHours(r) && ["Duration", `${sleepHours(r).toFixed(1)} h`],
    ],
  },
  Meals: {
    label: "Meals",
    emoji: "🍽️",
    icon: Utensils,
    color: "#10b981",
    bg: "#ecfdf5",
    title: (r) => r.Food || r.Meal || "Meal",
    chips: (r) => [
      r.Meal && ["Meal", r.Meal],
      r.Kcal && ["Calories", `${r.Kcal} kcal`],
      r.Protein && ["Protein", `${r.Protein} g`],
      r.Carbs && ["Carbs", `${r.Carbs} g`],
      r.Fat && ["Fat", `${r.Fat} g`],
      r.Fibre && ["Fibre", `${r.Fibre} g`],
    ],
  },
  Body: {
    label: "Measurements",
    emoji: "📏",
    icon: Scale,
    color: "#f43f5e",
    bg: "#fff1f2",
    title: (r) => (r.Kg ? `${r.Kg} kg` : "Measurement"),
    chips: (r) => [
      r.Waist && ["Waist", `${r.Waist} cm`],
      r.Chest && ["Chest", `${r.Chest} cm`],
      r.Arm && ["Arm", `${r.Arm} cm`],
      r.Height && ["Height", `${r.Height} cm`],
    ],
  },
  Planner: {
    label: "Planner",
    emoji: "🗓️",
    icon: CalendarDays,
    color: "#0ea5e9",
    bg: "#e0f2fe",
    title: (r) => r.Exercise || "Planned",
    chips: (r) => [
      r.Time && ["Time", r.Time],
      r.Minutes && ["Minutes", `${r.Minutes} min`],
      r.Status && ["Status", r.Status],
    ],
  },
  Goals: {
    label: "Goals",
    emoji: "🎯",
    icon: Target,
    color: "#7c3aed",
    bg: "#f5f3ff",
    title: (r) => r.Goal || "Goal",
    chips: (r) => [
      r.Metric && ["Metric", r.Metric],
      r.Target && ["Target", r.Target],
      r.Deadline && ["Deadline", r.Deadline],
    ],
  },
  Reminders: {
    label: "Reminders",
    emoji: "🔔",
    icon: Bell,
    color: "#f59e0b",
    bg: "#fffbeb",
    title: (r) => r.Message || "Reminder",
    chips: (r) => [r.Time && ["Time", r.Time]],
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
  const { d, rows } = useFitness();
  const [sel, setSel] = useState(date(-1)); // default to yesterday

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
          details: (s.chips(r) || [])
            .filter(Boolean)
            .map(([k, v]) => `${k}: ${v}`)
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
      {sections.map((sec) => {
        return (
          <div className="dlog-section" key={sec.type}>
            <div className="dlog-sec-head">
              <span className="dlog-sec-icon" style={{ background: sec.bg }}>
                {sec.emoji}
              </span>
              <b>{sec.label}</b>
              <span className="dlog-sec-count">{sec.items.length}</span>
            </div>
            <div className="dlog-rows">
              {sec.items.map((r) => (
                <div
                  className="dlog-row"
                  key={r.id}
                  style={{ borderLeftColor: sec.color }}
                >
                  <b className="dlog-row-title">{sec.title(r)}</b>
                  {sec.chips(r).filter(Boolean).length > 0 && (
                    <div className="dlog-chips">
                      {sec.chips(r)
                        .filter(Boolean)
                        .map(([k, v]) => (
                          <span className="dlog-chip" key={k}>
                            <i>{k}</i>
                            <b>{v}</b>
                          </span>
                        ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        );
      })}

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
