import React, { useState } from "react";
import {
  Activity,
  Clock,
  Dumbbell,
  Flag,
  Pause,
  Play,
  RotateCcw,
} from "lucide-react";
import { useFitness } from "../context/FitnessContext";
import { today } from "../assets/data";

const presets = [0, 60, 180, 300, 600, 1200];
const fmt = (s) => new Date(1000 * Math.max(0, s)).toISOString().slice(11, 19);

export default function WorkoutTimer() {
  const { start, S, elapsed, A, limit, L, add, sec, plans, list } = useFitness();

  const [noTransition, setNoTransition] = useState(false);

  const running = !!start;
  const total = limit || 0;
  const remaining = Math.max(0, total - sec);
  const display = fmt(total ? remaining : sec);
  const pct = total ? Math.min(1, sec / total) : (sec % 60) / 60;
  const done = total > 0 && sec >= total;
  const sessions = list("Workouts")
    .filter((s) => s.Date === today)
    .slice(0, 4);

  const status = running ? "Running" : done ? "Complete" : sec ? "Paused" : "Ready";

  const toggle = () => {
    if (running) A(elapsed + Date.now() - start);
    S(running ? 0 : Date.now());
  };
  const reset = () => {
    setNoTransition(true);
    S(0);
    A(0);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => setNoTransition(false));
    });
  };
  const logSession = () => {
    S(0);
    A(sec * 1000);
    add("Workouts", {
      Exercise: plans[0]?.Exercise,
      Minutes: Math.ceil(sec / 60),
    });
  };

  return (
    <div className="timer-page">
      <div className="timer-hero">
        <div className="timer-ring">
          <svg viewBox="0 0 220 220">
            <defs>
              <linearGradient id="timerGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#9a6bff" />
                <stop offset="1" stopColor="#6b21ff" />
              </linearGradient>
            </defs>
            <circle className="timer-track" cx="110" cy="110" r="100" />
            <circle
              className="timer-prog"
              cx="110"
              cy="110"
              r="100"
              style={{
                strokeDasharray: 628,
                strokeDashoffset: 628 * (1 - pct),
                transition: noTransition ? "none" : undefined,
              }}
            />
          </svg>
          <div className="timer-readout">
            <b>{display}</b>
            <span
              className={
                "timer-status " + (running ? "run" : done ? "done" : "")
              }
            >
              {status}
            </span>
          </div>
        </div>

        <div className="timer-presets">
          {presets.map((v) => (
            <button
              key={v}
              className={!running && total === v ? "active" : ""}
              onClick={() => {
                if (!running) {
                  L(v);
                  A(0);
                  setNoTransition(true);
                  requestAnimationFrame(() => {
                    requestAnimationFrame(() => setNoTransition(false));
                  });
                }
              }}
            >
              {v ? `${v / 60} min` : "Stopwatch"}
            </button>
          ))}
        </div>

        <label className="timer-custom">
          <span>Countdown seconds (0 for stopwatch)</span>
          <input
            type="number"
            min="0"
            disabled={running}
            value={limit}
            onChange={(e) => L(+e.target.value)}
          />
        </label>

        <div className="timer-controls">
          <button className="on" onClick={toggle}>
            {running ? <Pause /> : <Play />}
            {running ? "Pause" : "Start / resume"}
          </button>
          <button onClick={reset}>
            <RotateCcw /> Reset
          </button>
          <button onClick={logSession}>
            <Flag /> Log session
          </button>
        </div>

        <div className="timer-stats">
          <div className="timer-stat">
            <small>Elapsed</small>
            <b>{fmt(sec)}</b>
          </div>
          <div className="timer-stat">
            <small>Remaining</small>
            <b>{total ? fmt(remaining) : "—"}</b>
          </div>
          <div className="timer-stat">
            <small>Progress</small>
            <b>{total ? `${Math.round(pct * 100)}%` : "Stopwatch"}</b>
          </div>
        </div>
      </div>

      <div className="timer-recent">
        <div className="timer-recent-head">
          <b>Recent sessions</b>
          <small>Logged from workouts</small>
        </div>
        {sessions.length ? (
          <div className="timer-sessions">
            {sessions.map((s) => (
              <div className="timer-session" key={s.id}>
                <span className="timer-session-icon">
                  <Dumbbell />
                </span>
                <div>
                  <b>{s.Exercise || "Workout"}</b>
                  <small>{s.Date}</small>
                </div>
                <span className="timer-session-min">
                  <Clock />
                  {s.Minutes || 0} min
                </span>
              </div>
            ))}
          </div>
        ) : (
          <div className="timer-recent-empty">
            <Activity />
            <p>No sessions yet — start the timer and log your first workout.</p>
          </div>
        )}
      </div>
    </div>
  );
}
