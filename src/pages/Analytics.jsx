import React from "react";
import { Download, Printer } from "lucide-react";
import { date } from "../assets/data";
import ProgressChart from "../components/ProgressChart";
import EntryList from "../components/EntryList";
import { useFitness } from "../context/FitnessContext";
export default function Analytics() {
  const { days, D, q, Q, rows, sum } = useFitness();
  const chartDays = Math.min(days, 30);
  const dailyMins = Array.from({ length: chartDays }, (_, i) =>
    sum("Minutes", date(-(chartDays - 1 - i))),
  );
  const peakMin = Math.max(...dailyMins, 0);
  const avgMin = Math.round(
    dailyMins.reduce((a, b) => a + b, 0) / Math.max(1, chartDays),
  );

  const summary = [
    { label: "Workouts", value: sum("Workouts", date(1 - days)).toLocaleString() },
    { label: "Minutes", value: `${sum("Minutes", date(1 - days)).toLocaleString()} min` },
    { label: "Steps", value: sum("Steps", date(1 - days)).toLocaleString() },
    { label: "Water", value: `${(sum("Ml", date(1 - days)) / 1000).toFixed(1)} L` },
    { label: "Distance", value: `${sum("Km", date(1 - days)).toLocaleString()} km` },
    { label: "Calories", value: `${sum("Kcal", date(1 - days)).toLocaleString()} kcal` },
  ];

  return (
    <div className="analytics-page">
      <div className="analytics-toolbar">
        <input
          className="analytics-search"
          placeholder="Search entries..."
          value={q}
          onChange={(e) => Q(e.target.value)}
        />
        <div className="analytics-pills">
          {[1, 7, 30, 365].map((n) => (
            <button
              key={n}
              className={days === n ? "on" : ""}
              onClick={() => D(n)}
            >
              {n === 1 ? "1 day" : `${n} days`}
            </button>
          ))}
        </div>
        <div className="analytics-actions">
          <button onClick={() => print()}>
            <Printer /> Print / PDF
          </button>
          <a
            download="fitness.csv"
            href={
              "data:text/csv;charset=utf-8," +
              encodeURIComponent(
                "Date,Type,Minutes,Steps,Ml,Kcal,Kg\n" +
                  rows
                    .map((r) =>
                      [
                        r.Date,
                        r.type,
                        r.Minutes,
                        r.Steps,
                        r.Ml,
                        r.Kcal,
                        r.Kg,
                      ].join(","),
                    )
                    .join("\n"),
              )
            }
          >
            <Download /> Export CSV
          </a>
        </div>
      </div>

      <div className="analytics-summary">
        {summary.map((s) => (
          <div className="analytics-card" key={s.label}>
            <small>{s.label}</small>
            <b>{s.value}</b>
          </div>
        ))}
      </div>

      <div className="analytics-chart-card">
        <div className="analytics-chart-head">
          <div>
            <b>Active Minutes</b>
            <small>
              Showing last {chartDays} {chartDays === 1 ? "day" : "days"}
            </small>
          </div>
          <div className="analytics-meta">
            <span>
              Peak <b>{peakMin} min</b>
            </span>
            <span>
              Avg <b>{avgMin} min</b>
            </span>
          </div>
        </div>
        <ProgressChart n={chartDays} k="Minutes" variant="columns" />
      </div>

      <EntryList />
    </div>
  );
}
