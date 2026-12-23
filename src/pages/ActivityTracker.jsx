import React from "react";
import LogPage from "../components/LogPage";
import { useFitness } from "../context/FitnessContext";
export default function ActivityTracker() {
  const { p } = useFitness();

  return (
    <LogPage>
      <p>Log steps, distance and active minutes.</p>
    </LogPage>
  );
}
