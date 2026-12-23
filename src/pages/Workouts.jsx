import React from "react";
import { Calendar, Clock, Dumbbell, Flame, Plus, Timer } from "lucide-react";
import { date, today } from "../assets/data";
import EntryList from "../components/EntryList";
import { useFitness } from "../context/FitnessContext";
export default function Workouts() {
  const { nav, add, q, Q, list } = useFitness();
  const workouts = list("Workouts");
  const totalSessions = workouts.length;
  const totalMinutes = workouts.reduce((a, r) => a + (+r.Minutes || 0), 0);
  const totalKcal = workouts.reduce((a, r) => a + (+r.Kcal || 0), 0);
  const weekCutoff = date(-6);
  const weekSessions = workouts.filter((r) => r.Date >= weekCutoff).length;

  const stats = [
    { label: "Total sessions", value: totalSessions, icon: Dumbbell, tone: "w0" },
    {
      label: "Total minutes",
      value: `${totalMinutes.toLocaleString()} min`,
      icon: Clock,
      tone: "w1",
    },
    {
      label: "Calories burned",
      value: `${totalKcal.toLocaleString()} kcal`,
      icon: Flame,
      tone: "w2",
    },
    {
      label: "Last 7 days",
      value: `${weekSessions} workouts`,
      icon: Calendar,
      tone: "w3",
    },
  ];

  return (
    <div className="workouts-page">
      <div className="workouts-toolbar">
        <input
          className="workouts-search"
          placeholder="Search workouts..."
          value={q}
          onChange={(e) => Q(e.target.value)}
        />
        <div className="workouts-actions">
          <button onClick={() => nav("Timer")}>
            <Timer /> Start timer
          </button>
          <button
            className="on"
            onClick={() => add("Workouts", { Date: today })}
          >
            <Plus /> Add workout
          </button>
        </div>
      </div>

      <div className="workouts-stats">
        {stats.map((s) => {
          const Icon = s.icon;
          return (
            <div className={`workout-stat ${s.tone}`} key={s.label}>
              <span className="workout-stat-icon">
                <Icon />
              </span>
              <div>
                <small>{s.label}</small>
                <b>{s.value}</b>
              </div>
            </div>
          );
        })}
      </div>

      <EntryList />
    </div>
  );
}
