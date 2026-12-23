import React from "react";
import LogPage from "../components/LogPage";
import { useFitness } from "../context/FitnessContext";
export default function Profile() {
  const { d } = useFitness();

  return (
    <LogPage>
      {" "}
      <h2>
        {d.Name} · {d.Experience} {d.Interests}
      </h2>
    </LogPage>
  );
}
