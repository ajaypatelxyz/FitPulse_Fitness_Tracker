import React from "react";
import { Sun, Moon, Menu } from "lucide-react";
import NavButton from "../components/NavButton";
import { useFitness } from "../context/FitnessContext";
export default function Navbar({ onMenu }) {
  const { d, p, patch, nav, dark } = useFitness();

  return (
    <header>
      <div className="mnav-brand">
        <button className="mnav-toggle" aria-label="Open menu" onClick={onMenu}>
          <Menu />
        </button>
        <strong>F.</strong>
      </div>
      <div className="nav-head">
        <small>
          {new Date().toLocaleDateString("en", {
            month: "short",
            year: "numeric",
          })}
        </small>
        <h2>{p === "Home" ? "Hello, " + d.Name : p}</h2>
      </div>
      <div className="header-quick">
        <NavButton t="Planner" />
        <NavButton t="Reminders" />
      </div>
      <div className="head-actions">
        <button
          title="Switch theme"
          onClick={() => patch({ Theme: dark ? "Light" : "Dark" })}
        >
          {dark ? <Sun /> : <Moon />}
        </button>
        <button className="on" onClick={() => nav("Profile")}>
          {d.Name[0]}
        </button>
      </div>
    </header>
  );
}
