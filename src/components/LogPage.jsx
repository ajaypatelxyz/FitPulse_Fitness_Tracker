import React from "react";
import { fields, today } from "../assets/data";
import EntryList from "../components/EntryList";
import { useFitness } from "../context/FitnessContext";
export default function LogPage({ children }) {
  const { d, p, E, q, Q, day, add } = useFitness();

  return (
    <>
      {" "}
      {fields[p] && (
        <button
          className="on"
          onClick={() =>
            p === "Profile"
              ? E({ ...d, type: p })
              : add(p, { Date: p === "Planner" ? day : today })
          }
        >
          {p === "Profile" ? "Edit profile" : "+ Add entry"}
        </button>
      )}
      {["Exercises", "Workouts", "Progress"].includes(p) && (
        <input
          placeholder="Search"
          value={q}
          onChange={(e) => Q(e.target.value)}
        />
      )}
      {children}
      <EntryList />
    </>
  );
}
