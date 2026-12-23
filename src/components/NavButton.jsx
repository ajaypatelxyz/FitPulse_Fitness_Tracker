import React from "react";
import { pages } from "../assets/data";
import { useFitness } from "../context/FitnessContext";
export default function NavButton({ t }) {
  const { p, nav } = useFitness();
  const I = pages[t];
  return (
    <button
      key={t}
      title={t}
      aria-label={t}
      className={p === t ? "on" : ""}
      onClick={() => nav(t)}
    >
      <I />
    </button>
  );
}
