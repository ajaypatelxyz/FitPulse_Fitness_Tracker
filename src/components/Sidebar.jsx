import React from "react";
import { pages } from "../assets/data";
import NavButton from "../components/NavButton";
import logoImg from "../assets/exercises/FitPulse Heartbeat Logo.png";
export default function Sidebar({ open }) {
  return (
    <aside className={open ? "open" : ""}>
      <div className="app-logo-pill sidebar-logo" title="FitPulse">
        <img src={logoImg} alt="FitPulse" />
      </div>
      {Object.keys(pages).map((t) => (
        <NavButton key={t} t={t} />
      ))}
    </aside>
  );
}
