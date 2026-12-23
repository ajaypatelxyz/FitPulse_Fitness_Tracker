import React from "react";
import LogPage from "../components/LogPage";
import { useFitness } from "../context/FitnessContext";
export default function Goals() {
  const { p } = useFitness();

  return (
    <LogPage>
      <p>Choose a target and a deadline to track your progress.</p>
    </LogPage>
  );
}
