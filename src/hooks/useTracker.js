import React, { useState, useEffect } from "react";
import { blank, today } from "../assets/data";

// legacy sample rows were seeded with small sequential ids (1, 2, 3 …),
// while real entries saved by the user get `id: Date.now()` (a ms timestamp).
const isDemoRow = (r) => Number.isInteger(r.id) && r.id < 1e12;

const load = () => {
  try {
    const saved = JSON.parse(localStorage.fitpulse || "null");
    if (saved && Array.isArray(saved.rows)) {
      // drop any leftover sample rows, keep everything the user logged
      const rows = saved.rows.filter((r) => !isDemoRow(r));
      // a pure legacy sample object with nothing real → start clean
      if (saved.demo && !rows.length) return { ...blank, rows: [], fav: [] };
      return { ...saved, demo: false, rows };
    }
  } catch {}
  return { ...blank, rows: [], fav: [] };
};

export default function useTracker() {
  const [d, set] = useState(load),
    [p, go] = useState("Home"),
    [edit, E] = useState(null),
    [q, Q] = useState(""),
    [days, D] = useState(7),
    [day, Y] = useState(today),
    [now, N] = useState(Date.now()),
    [start, S] = useState(0),
    [elapsed, A] = useState(0),
    [limit, L] = useState(0),
    [notice, B] = useState(""),
    [calc, C] = useState([70, 175, 25, 5, 30, 8]);
  const patch = (o) => set({ ...d, ...o }),
    rows = d.rows,
    list = (t) =>
      rows
        .filter((r) => r.type === t)
        .sort((a, b) => b.Date.localeCompare(a.Date)),
    add = (type, o = {}) => E({ Date: today, type, ...o }),
    save = (r) => {
      patch({
        rows: [
          { ...r, id: r.id || Date.now() },
          ...rows.filter((x) => x.id !== r.id),
        ],
      });
      E(null);
      B("Saved");
    },
    nav = (t) => {
      go(t);
      Q("");
      window.scrollTo(0, 0);
    };
  useEffect(() => {
    localStorage.fitpulse = JSON.stringify(d);
  }, [d]);
  useEffect(() => {
    let i = setInterval(() => N(Date.now()), 500);
    return () => clearInterval(i);
  }, []);
  useEffect(() => {
    let i = setTimeout(() => B(""), 3500);
    return () => clearTimeout(i);
  }, [notice]);
  const time = new Date(now).toTimeString().slice(0, 5);
  useEffect(() => {
    let r = list("Reminders").find((x) => x.Date === today && x.Time === time);
    if (r) B(r.Message);
  }, [time]);
  const sec = Math.floor((elapsed + (start ? now - start : 0)) / 1000);
  useEffect(() => {
    if (start && limit && sec >= limit) {
      S(0);
      A(limit * 1000);
      B("Timer complete");
      try {
        let a = new AudioContext(),
          o = a.createOscillator();
        o.connect(a.destination);
        o.start();
        o.stop(a.currentTime + 0.3);
      } catch {}
    }
  }, [sec]);
  const sum = (k, from = today, to = today) =>
    rows.reduce(
      (v, r) =>
        v +
        (r.Date >= from &&
        r.Date <= to &&
        ["Workouts", "Activity", "Water"].includes(r.type)
          ? k === "Workouts"
            ? Number(r.type === "Workouts")
            : Number(r[k] || 0)
          : 0),
      0,
    );
  const plans = list("Planner")
      .filter((x) => x.Date >= today && x.Status === "Scheduled")
      .sort((a, b) => a.Date.localeCompare(b.Date)),
    dark =
      d.Theme === "Dark" ||
      (d.Theme === "System" &&
        matchMedia("(prefers-color-scheme:dark)").matches);
  return {
    d,
    set,
    p,
    edit,
    E,
    q,
    Q,
    days,
    D,
    day,
    Y,
    now,
    start,
    S,
    elapsed,
    A,
    limit,
    L,
    notice,
    B,
    calc,
    C,
    patch,
    rows,
    list,
    add,
    save,
    nav,
    sec,
    sum,
    plans,
    dark,
  };
}
