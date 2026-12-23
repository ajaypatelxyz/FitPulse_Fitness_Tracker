import React from "react";
import LogPage from "../components/LogPage";
import { useFitness } from "../context/FitnessContext";
export default function SleepTracker() {
  const { p } = useFitness();

  return (
    <LogPage>
      <p>Track bedtime, wake time and sleep quality.</p>
    </LogPage>
  );
}
