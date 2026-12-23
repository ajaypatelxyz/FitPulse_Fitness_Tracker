import React from "react";
import LogPage from "../components/LogPage";
import { useFitness } from "../context/FitnessContext";
export default function Reminders() {
  const { p } = useFitness();

  return (
    <LogPage>
      <p>Reminders appear while this app is open.</p>
    </LogPage>
  );
}
