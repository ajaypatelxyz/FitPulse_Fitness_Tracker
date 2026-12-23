import React from "react";
import LogPage from "../components/LogPage";
import { useFitness } from "../context/FitnessContext";
export default function WorkoutTimer() {
  const { now, start, S, elapsed, A, limit, L, add, sec, plans } = useFitness();

  return (
    <LogPage>
      {" "}
      <center>
        <h1 style={{ fontSize: "12vw" }}>
          {new Date(1000 * Math.max(0, limit ? limit - sec : sec))
            .toISOString()
            .slice(11, 19)}
        </h1>
        Countdown seconds (0 for stopwatch)
        <input
          type="number"
          min="0"
          disabled={!!start}
          value={limit}
          onChange={(e) => L(+e.target.value)}
        />
        <button
          className="on"
          onClick={() => {
            if (start) A(elapsed + Date.now() - start);
            S(start ? 0 : Date.now());
          }}
        >
          {start ? "Pause" : "Start / resume"}
        </button>
        <button
          onClick={() => {
            S(0);
            A(0);
          }}
        >
          Reset
        </button>
        <button
          onClick={() => {
            S(0);
            A(sec * 1000);
            add("Workouts", {
              Exercise: plans[0]?.Exercise,
              Minutes: Math.ceil(sec / 60),
            });
          }}
        >
          Log session
        </button>
      </center>
    </LogPage>
  );
}
