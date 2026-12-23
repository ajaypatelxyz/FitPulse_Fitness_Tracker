import React from "react";
import { Trophy } from "lucide-react";
import LogPage from "../components/LogPage";
import { useFitness } from "../context/FitnessContext";
export default function Achievements() {
  const { list } = useFitness();

  return (
    <LogPage>
      {" "}
      <>
        <h2>
          {list("Workouts").length * 50} XP · Level{" "}
          {1 + Math.floor(list("Workouts").length / 10)}
        </h2>
        {[1, 5, 10, 30, 100].map((n) => (
          <article key={n}>
            <Trophy color={list("Workouts").length >= n ? "orange" : "gray"} />
            {n} workouts ·{" "}
            {list("Workouts").length >= n ? "Unlocked" : "Locked"}
          </article>
        ))}
      </>
    </LogPage>
  );
}
