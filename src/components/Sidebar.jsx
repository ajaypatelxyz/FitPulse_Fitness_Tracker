import React from "react";
import { pages } from "../assets/data";
import NavButton from "../components/NavButton";
export default function Sidebar() {
  return (
    <aside>
      <strong>F.</strong>
      {Object.keys(pages).map((t) => (
        <NavButton key={t} t={t} />
      ))}
    </aside>
  );
}
