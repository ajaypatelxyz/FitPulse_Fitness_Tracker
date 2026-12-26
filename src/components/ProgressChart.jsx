import React from "react";
import { date } from "../assets/data";
import { useFitness } from "../context/FitnessContext";
export default function ProgressChart({ n, k, variant = "rows" }) {
  const { d, sum } = useFitness();

  if (variant === "columns") {
    const items = Array.from({ length: n }, (_, i) => {
      const ds = date(-(n - 1 - i));
      const v = sum(k, ds, ds);
      const dt = new Date(ds + "T12:00");
      const fullLabel = dt.toLocaleDateString("en", {
        weekday: "short",
        month: "short",
        day: "numeric",
      });
      const label =
        n > 14
          ? dt.toLocaleDateString("en", { day: "numeric" })
          : dt.toLocaleDateString("en", {
              weekday: "short",
              day: "numeric",
            });
      return { ds, v, label, fullLabel };
    });
    const max = Math.max(...items.map((x) => x.v), 1);

    return (
      <div className="vchart">
        <div
          className={`vchart-bars${n === 1 ? " is-single" : ""}`}
          style={{ "--cols": n }}
        >
          {items.map((item, i) => {
            const pct = item.v > 0 ? Math.max(4, (item.v / max) * 100) : 0;
            return (
              <div
                className="vbar"
                key={item.ds}
                title={`${item.fullLabel}: ${item.v} ${k.toLowerCase()}`}
              >
                <small className="vbar-val">{item.v}</small>
                <div className="vbar-track">
                  <i
                    className={i % 2 === 1 ? "alt" : ""}
                    style={{ height: `${pct}%` }}
                  />
                </div>
                <small className="vbar-lbl">{item.label}</small>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <>
      {Array.from({ length: n }, (_, i) => {
        let v = sum(k, date(-i), date(-i));
        return (
          <div className="bar" key={i}>
            <small>
              {new Date(date(-i) + "T12:00").toLocaleDateString("en", {
                weekday: "short",
                day: "numeric",
              })}
            </small>
            <i style={{ width: Math.min(74, (v / (d[k] || 60)) * 74) + "%" }} />
            <small>{v}</small>
          </div>
        );
      })}
    </>
  );
}
