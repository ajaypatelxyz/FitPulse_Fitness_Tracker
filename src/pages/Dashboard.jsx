import React from "react";
import { date, today } from "../assets/data";
import { Flame, Clock, Droplet, Pen } from "lucide-react";
import StatCard from "../components/StatCard";
import ProgressChart from "../components/ProgressChart";
import { useFitness } from "../context/FitnessContext";
import logoImg from "../assets/exercises/FitPulse Heartbeat Logo.png";
export default function Dashboard() {
  const { d, p, days, L, list, add, nav, sum, plans } = useFitness();
  const weights = list("Body")
      .filter((x) => x.Kg)
      .slice(0, 6)
      .reverse(),
    w = weights.map((x) => +x.Kg),
    pts = w.map((x, i) => [
      12 + (i * 216) / Math.max(1, w.length - 1),
      20 + (76 * (Math.max(...w) - x)) / (Math.max(...w) - Math.min(...w) || 1),
    ]);
  return (
    <>
      <div className="upper">
        <div className="hero">
          <div>
            <h1>
              Today —<br />
              Smart Plan
            </h1>
            <small>Your daily workout</small>
            <p>
              <Clock /> {plans[0]?.Minutes || 45} min
            </p>
            <p>
              <Flame /> {sum("Kcal")} kcal today
            </p>
            <button className="on" onClick={() => nav("Timer")}>
              Start Now
            </button>
          </div>
          <div className="orb">
            <img className="orb-logo" src={logoImg} alt="FitPulse" />
          </div>
        </div>
        {["Kcal", "Workouts", "Minutes", "Steps"].map((k, i) => (
          <StatCard key={k} i={i} k={k} />
        ))}
        <div className="water" onClick={() => add("Water", { Ml: 250 })}>
          <b>
            <Droplet /> Water goal <em>{d.Ml / 1000} L</em>
          </b>
          <p>
            Today's water <em>{sum("Ml") / 1000} L</em>
          </p>
          <div className="waves">
            {Array.from({ length: 24 }, (_, i) => (
              <i
                key={i}
                style={{
                  opacity:
                    i >= 24 - Math.round((sum("Ml") / d.Ml) * 24) ? 1 : 0.1,
                }}
              />
            ))}
          </div>
        </div>
        <div className="trend" onClick={() => nav("Body")}>
          <b>
            Weight trend <em>{w.at(-1) || "—"} kg</em>
          </b>
          <small>Recent measurements</small>
          <svg viewBox="0 0 240 132">
            <defs>
              <linearGradient id="g" x2="0" y2="1">
                <stop stopColor="#9955ff" />
                <stop offset="1" stopColor="#fff" stopOpacity="0" />
              </linearGradient>
            </defs>
            <polygon
              points={"12,112 " + pts.join(" ") + " 228,112"}
              fill="url(#g)"
            />
            <polyline
              points={pts.join(" ")}
              fill="none"
              stroke="#8642ed"
              strokeWidth="2"
            />
            {pts.map(([x, y], i) => (
              <g key={i}>
                <circle cx={x} cy={y} r="4" />
                <text x={x} y={y - 9} textAnchor="middle">
                  {w[i]}
                </text>
                <text x={x} y="126" textAnchor="middle">
                  {weights[i].Date.slice(5)}
                </text>
              </g>
            ))}
          </svg>
        </div>
      </div>
      <div className="lower">
        <div onClick={() => nav("Progress")}>
          <b>
            Activity Progress <em>{d.Minutes} min</em>
          </b>
          <small>Active minutes · 6 days</small>
          <ProgressChart n={6} k="Minutes" />
        </div>
        <div className="bubble" onClick={() => nav("Planner")}>
          {plans.slice(0, 2).map((r, i) => (
            <React.Fragment key={i}>
              <p>✦　{r.Exercise}</p>
              <div className={"ball b" + i}>
                {r.Exercise}
                <h2>{r.Minutes} min</h2>
              </div>
            </React.Fragment>
          ))}
          {!plans.length && "＋ Plan a workout"}
        </div>
        <div className="weeks" onClick={() => nav("Workouts")}>
          <b>Workouts per Week</b>
          <small>Last 4 weeks</small>
          <div>
            {[3, 2, 1, 0].map((i) => {
              let v = sum("Workouts", date(-7 * i - 6), date(-7 * i));
              return (
                <center key={i}>
                  {v}
                  <i style={{ height: 8 + Math.min(120, v * 16) }} />W{4 - i}
                </center>
              );
            })}
          </div>
        </div>
      </div>
      <button
        className="float"
        title="Log workout"
        aria-label="Log workout"
        onClick={() => add("Workouts")}
      >
        <Pen />
      </button>
    </>
  );
}
