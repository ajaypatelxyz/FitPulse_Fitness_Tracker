import React from "react";
import { Sun, Moon } from "lucide-react";
import NavButton from "../components/NavButton";
import { useFitness } from "../context/FitnessContext";
export default function Navbar() {
  const { d, p, patch, nav, dark } = useFitness();

  return (
    <header>
      <div>
        <small>
          {new Date().toLocaleDateString("en", {
            month: "short",
            year: "numeric",
          })}
        </small>
        <h2>{p === "Home" ? "Hello, " + d.Name : p}</h2>
      </div>
      <NavButton t="Planner" />
      <NavButton t="Reminders" />
      <button
        title="Switch theme"
        onClick={() => patch({ Theme: dark ? "Light" : "Dark" })}
      >
        {dark ? <Sun /> : <Moon />}
      </button>
      <button className="on" onClick={() => nav("Profile")}>
        {d.Name[0]}
      </button>
    </header>
  );
}
