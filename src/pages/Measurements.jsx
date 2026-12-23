import React from "react";
import LogPage from "../components/LogPage";
import { useFitness } from "../context/FitnessContext";
export default function Measurements() {
  const { p } = useFitness();

  return (
    <LogPage>
      <p>Record weight in kg and measurements in cm.</p>
    </LogPage>
  );
}
