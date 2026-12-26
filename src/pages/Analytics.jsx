import React, { useState } from "react";
import { Download, Printer, Search, TrendingUp, TrendingDown,
         Minus, Dumbbell, Clock, Footprints, Droplets, Flame,
         MapPin, BarChart2, Activity, Calendar } from "lucide-react";
import { date, today } from "../assets/data";
import ProgressChart from "../components/ProgressChart";
import EntryList from "../components/EntryList";
import { useFitness } from "../context/FitnessContext";

/* ── metric config ────────────────────────────────────── */
const METRICS = [
  { key: "Minutes",  label: "Active Mins",  icon: Clock,      color: "#6366f1", bg: "#eef2ff",  unit: "min"  },
  { key: "Workouts", label: "Workouts",     icon: Dumbbell,   color: "#f97316", bg: "#fff7ed",  unit: ""     },
  { key: "Steps",    label: "Steps",        icon: Footprints, color: "#0ea5e9", bg: "#e0f2fe",  unit: ""     },
  { key: "Ml",       label: "Water",        icon: Droplets,   color: "#10b981", bg: "#f0fdf4",  unit: "ml"   },
  { key: "Kcal",     label: "Calories",     icon: Flame,      color: "#ef4444", bg: "#fef2f2",  unit: "kcal" },
  { key: "Km",       label: "Distance",     icon: MapPin,     color: "#ec4899", bg: "#fdf2f8",  unit: "km"   },
];

const PERIODS = [
  { n: 1,   label: "Today"  },
  { n: 7,   label: "7 days" },
  { n: 30,  label: "30 days"},
];

const fmtVal = (key, raw) => {
  if (key === "Ml")  return (raw / 1000).toFixed(1) + " L";
  if (key === "Km")  return raw.toFixed(1) + " km";
  if (key === "Minutes") return raw + " min";
  if (key === "Kcal")    return raw.toLocaleString() + " kcal";
  return raw.toLocaleString();
};

/* ── component ────────────────────────────────────────── */
export default function Analytics() {
  const { d, days, D, q, Q, rows, sum } = useFitness();
  const [activeMetric, setActiveMetric] = useState("Minutes");

  const chartDays = Math.min(days, 30);
  const prevFrom  = date(-(chartDays * 2 - 1));
  const prevTo    = date(-chartDays);

  /* build daily series for active metric */
  const series = Array.from({ length: chartDays }, (_, i) => {
    const dStr = date(-(chartDays - 1 - i));
    return { dStr, v: sum(activeMetric, dStr, dStr) };
  });
  const peak = Math.max(...series.map((s) => s.v), 0);
  const avg  = Math.round(series.reduce((a, s) => a + s.v, 0) / Math.max(1, chartDays));
  const total = series.reduce((a, s) => a + s.v, 0);

  /* trend vs previous period */
  const curTotal  = sum(activeMetric, date(1 - days));
  const prevTotal = sum(activeMetric, prevFrom, prevTo);
  const trendPct  = prevTotal > 0
    ? Math.round(((curTotal - prevTotal) / prevTotal) * 100)
    : null;

  /* summary cards */
  const summaryData = METRICS.map((m) => {
    const val     = sum(m.key, date(1 - days));
    const prevVal = sum(m.key, prevFrom, prevTo);
    const delta   = prevVal > 0 ? Math.round(((val - prevVal) / prevVal) * 100) : null;
    return { ...m, val, delta };
  });

  /* heatmap: last 10 weeks × 7 days */
  const heatCells = Array.from({ length: 70 }, (_, i) => {
    const dStr = date(i - 69);
    const v    = sum(activeMetric, dStr, dStr);
    const dt   = new Date(dStr + "T12:00");
    return { dStr, v, day: dt.getDay(), isToday: dStr === today };
  });
  /* shade each cell by how much of the daily goal was reached */
  const heatGoal =
    { Minutes: d.Minutes || 60, Steps: d.Steps || 10000,
      Ml: d.Ml || 2500, Kcal: 2000, Km: 8, Workouts: 1 }[activeMetric] || 1;

  /* best day */
  const bestDay = series.reduce((best, s) => s.v > (best?.v || 0) ? s : best, null);

  /* CSV export */
  const exportCSV = () => {
    const csv = "Date,Type,Minutes,Steps,Ml,Kcal,Kg,Km\n" +
      rows.map((r) => [r.Date,r.type,r.Minutes,r.Steps,r.Ml,r.Kcal,r.Kg,r.Km].join(",")).join("\n");
    const a   = document.createElement("a");
    a.download = `fitpulse-${today}.csv`;
    a.href = "data:text/csv;charset=utf-8," + encodeURIComponent(csv);
    a.click();
  };

  const activeMeta = METRICS.find((m) => m.key === activeMetric) || METRICS[0];

  return (
    <div className="ana-page">

      {/* ── Toolbar ───────────────────────────────────── */}
      <div className="ana-toolbar">
        <div className="ana-search-wrap">
          <Search size={15} className="ana-search-icon" />
          <input
            className="ana-search"
            placeholder="Search entries…"
            value={q}
            onChange={(e) => Q(e.target.value)}
          />
        </div>
        <div className="ana-period-pills">
          {PERIODS.map(({ n, label }) => (
            <button
              key={n}
              className={"ana-pill" + (days === n ? " active" : "")}
              onClick={() => D(n)}
            >
              {label}
            </button>
          ))}
        </div>
        <div className="ana-toolbar-actions">
          <button className="ana-action-btn" onClick={() => print()}>
            <Printer size={14} /> Print
          </button>
          <button className="ana-action-btn" onClick={exportCSV}>
            <Download size={14} /> Export CSV
          </button>
        </div>
      </div>

      {/* ── Summary cards ─────────────────────────────── */}
      <div className="ana-summary">
        {summaryData.map(({ key, label, icon: Icon, color, bg, unit, val, delta }) => (
          <button
            key={key}
            className={"ana-sum-card" + (activeMetric === key ? " active" : "")}
            style={{ "--ac": color, "--ab": bg }}
            onClick={() => setActiveMetric(key)}
          >
            <div className="ana-sum-icon" style={{ background: bg, color }}>
              <Icon size={16} />
            </div>
            <div className="ana-sum-body">
              <span className="ana-sum-label">{label}</span>
              <b className="ana-sum-val" style={{ color }}>{fmtVal(key, val)}</b>
              {delta !== null && (
                <span className={"ana-sum-delta " + (delta > 0 ? "up" : delta < 0 ? "down" : "flat")}>
                  {delta > 0 ? <TrendingUp size={10} /> : delta < 0 ? <TrendingDown size={10} /> : <Minus size={10} />}
                  {Math.abs(delta)}% vs prev
                </span>
              )}
            </div>
          </button>
        ))}
      </div>

      {/* ── Chart + insights ──────────────────────────── */}
      <div className="ana-chart-row">

        {/* Main chart card */}
        <div className="ana-chart-card">
          <div className="ana-chart-head">
            <div className="ana-chart-title">
              <div className="ana-chart-icon" style={{ background: activeMeta.bg, color: activeMeta.color }}>
                <BarChart2 size={16} />
              </div>
              <div>
                <b>{activeMeta.label}</b>
                <span>Last {chartDays} {chartDays === 1 ? "day" : "days"}</span>
              </div>
            </div>
            <div className="ana-chart-stats">
              <div className="ana-chart-stat">
                <span>Peak</span>
                <b style={{ color: activeMeta.color }}>{fmtVal(activeMetric, peak)}</b>
              </div>
              <div className="ana-chart-stat">
                <span>Avg</span>
                <b style={{ color: activeMeta.color }}>{fmtVal(activeMetric, avg)}</b>
              </div>
              <div className="ana-chart-stat">
                <span>Total</span>
                <b style={{ color: activeMeta.color }}>{fmtVal(activeMetric, total)}</b>
              </div>
              {trendPct !== null && (
                <div className={"ana-trend-badge " + (trendPct > 0 ? "up" : trendPct < 0 ? "down" : "flat")}>
                  {trendPct > 0 ? <TrendingUp size={12} /> : trendPct < 0 ? <TrendingDown size={12} /> : <Minus size={12} />}
                  {Math.abs(trendPct)}%
                </div>
              )}
            </div>
          </div>
          <ProgressChart n={chartDays} k={activeMetric} variant="columns" />
        </div>

        {/* Right: insights */}
        <div className="ana-insights-col">

          {/* Activity heatmap */}
          <div className="ana-heatmap-card">
            <div className="ana-ins-head">
              <Calendar size={13} /> <span>10-week heatmap</span>
            </div>
            <div className="ana-heatmap">
              {heatCells.map((c, i) => {
                const ratio   = heatGoal > 0 ? c.v / heatGoal : 0;
                const opacity = c.v > 0 ? Math.min(1, Math.max(0.18, ratio)) : 0;
                return (
                  <div
                    key={i}
                    className={"ana-heat-cell" + (c.isToday ? " today" : "")}
                    style={{
                      background: c.v > 0
                        ? `color-mix(in srgb, ${activeMeta.color} ${Math.round(opacity * 100)}%, #e9e7f3)`
                        : "#f1f0f7",
                    }}
                    title={`${c.dStr}: ${fmtVal(activeMetric, c.v)}`}
                  />
                );
              })}
            </div>
            <div className="ana-heatmap-legend">
              <span>Less</span>
              {[0.15, 0.35, 0.55, 0.75, 1].map((o) => (
                <div
                  key={o}
                  className="ana-heat-cell"
                  style={{ background: `color-mix(in srgb, ${activeMeta.color} ${Math.round(o * 100)}%, #e9e7f3)` }}
                />
              ))}
              <span>More</span>
            </div>
          </div>

          {/* Best day + consistency */}
          <div className="ana-ins-card">
            <div className="ana-ins-head">
              <Activity size={13} /> <span>Insights</span>
            </div>
            <div className="ana-ins-rows">
              <div className="ana-ins-row">
                <span>Best day</span>
                <b style={{ color: activeMeta.color }}>
                  {bestDay && bestDay.v > 0
                    ? new Date(bestDay.dStr + "T12:00").toLocaleDateString("en", { weekday: "short", month: "short", day: "numeric" })
                    : "—"}
                </b>
              </div>
              <div className="ana-ins-row">
                <span>Best value</span>
                <b style={{ color: activeMeta.color }}>{fmtVal(activeMetric, peak)}</b>
              </div>
              <div className="ana-ins-row">
                <span>Active days</span>
                <b style={{ color: activeMeta.color }}>
                  {series.filter((s) => s.v > 0).length} / {chartDays}
                </b>
              </div>
              <div className="ana-ins-row">
                <span>Consistency</span>
                <b style={{ color: activeMeta.color }}>
                  {chartDays > 0 ? Math.round((series.filter((s) => s.v > 0).length / chartDays) * 100) : 0}%
                </b>
              </div>
              <div className="ana-ins-row">
                <span>Total entries</span>
                <b>{rows.length}</b>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* ── Entry list ────────────────────────────────── */}
      <div className="ana-list-head">
        <Activity size={14} /> <span>Log entries</span>
        <small>{rows.filter((r) => r.Date === today).length} today</small>
      </div>
      <EntryList />

    </div>
  );
}
