import React from "react";
import { today } from "../assets/data";
import LogPage from "../components/LogPage";
import { useFitness } from "../context/FitnessContext";
export default function WaterTracker() {
  const { d, p, save, sum } = useFitness();

  return (
    <LogPage>
      {" "}
      <h2>
        {sum("Ml")} / {d.Ml} ml <progress value={sum("Ml")} max={d.Ml} />
        <button onClick={() => save({ Date: today, type: p, Ml: 250 })}>
          +250 ml
        </button>
      </h2>
    </LogPage>
  );
}
