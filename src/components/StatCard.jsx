import React from "react";
import { date, today } from "../assets/data";
import { Flame, Dumbbell, Clock, Footprints } from "lucide-react";
import { useFitness } from "../context/FitnessContext";
export default function StatCard({ k, i }) {
  const { nav, sum } = useFitness();
  let v = sum(k),
    diff = v - sum(k, date(-1), date(-1)),
    I = [Flame, Dumbbell, Clock, Footprints][i];

  return (
    <button
      key={k}
      className={"stat s" + i}
      onClick={() => nav(i === 1 ? "Workouts" : "Activity")}
    >
      <I />
      <small>
        {
          [
            "Calories burned",
            "Workout sessions",
            "Active minutes",
            "Steps today",
          ][i]
        }
      </small>
      <h2>{v.toLocaleString()}</h2>
      <small>
        {diff >= 0 ? "+" : ""}
        {diff} vs yesterday
      </small>
    </button>
  );
}
