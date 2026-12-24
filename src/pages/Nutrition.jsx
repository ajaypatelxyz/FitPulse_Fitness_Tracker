import React, { useState } from "react";
import { today, foods } from "../assets/data";
import LogPage from "../components/LogPage";
import { useFitness } from "../context/FitnessContext";
import {
  Apple,
  Flame,
  Beef,
  Wheat,
  Droplets,
  Leaf,
  TrendingUp,
  Utensils,
  Coffee,
  Sun,
  Moon,
  Cookie,
  Plus,
} from "lucide-react";

const MEAL_META = {
  Breakfast: { icon: Coffee, color: "#fff1b8", accent: "#d97706", label: "Breakfast" },
  Lunch:     { icon: Sun,    color: "#dcfce7", accent: "#16a34a", label: "Lunch" },
  Dinner:    { icon: Moon,   color: "#ede9fe", accent: "#7c3aed", label: "Dinner" },
  Snack:     { icon: Cookie, color: "#fce7f3", accent: "#db2777", label: "Snack" },
};

const MACRO_META = [
  { key: "Kcal",    label: "Calories",  icon: Flame,    color: "#f97316", unit: "kcal", goal: 2000 },
  { key: "Protein", label: "Protein",   icon: Beef,     color: "#8b5cf6", unit: "g",    goal: 150  },
  { key: "Carbs",   label: "Carbs",     icon: Wheat,    color: "#f59e0b", unit: "g",    goal: 250  },
  { key: "Fat",     label: "Fat",       icon: Droplets, color: "#ec4899", unit: "g",    goal: 65   },
  { key: "Fibre",   label: "Fibre",     icon: Leaf,     color: "#10b981", unit: "g",    goal: 30   },
];

export default function Nutrition() {
  const { p, list, add } = useFitness();
  const [activeMeal, setActiveMeal] = useState(null);

  const rows = list(p).filter((r) => r.Date === today);

  const total = (key) => rows.reduce((s, r) => s + (+r[key] || 0), 0);

  const byMeal = Object.fromEntries(
    Object.keys(MEAL_META).map((meal) => [
      meal,
      rows.filter((r) => r.Meal === meal),
    ])
  );

  const addQuickFood = (Food) => {
    const [Kcal, Protein, Carbs, Fat, Fibre] = foods[Food];
    add(p, {
      Food,
      Kcal,
      Protein,
      Carbs,
      Fat,
      Fibre,
      Meal: activeMeal || "Snack",
    });
  };

  return (
    <LogPage>
      <div className="nutr-page">

        {/* ── Macro summary cards ───────────────────────── */}
        <div className="nutr-macros">
          {MACRO_META.map(({ key, label, icon: Icon, color, unit, goal }) => {
            const val = total(key);
            const pct = Math.min(100, Math.round((val / goal) * 100));
            return (
              <div className="nutr-macro-card" key={key}>
                <div className="nutr-macro-icon" style={{ background: color + "22", color }}>
                  <Icon size={18} />
                </div>
                <div className="nutr-macro-info">
                  <span className="nutr-macro-label">{label}</span>
                  <span className="nutr-macro-val">
                    <b>{val.toFixed(key === "Kcal" ? 0 : 1)}</b>
                    <small>/ {goal} {unit}</small>
                  </span>
                </div>
                <div className="nutr-macro-bar-wrap">
                  <div
                    className="nutr-macro-bar"
                    style={{ width: pct + "%", background: color }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* ── Calorie ring + meal breakdown ─────────────── */}
        <div className="nutr-middle">

          {/* Donut ring */}
          <div className="nutr-ring-card">
            <div className="nutr-ring-label">
              <b>{total("Kcal").toFixed(0)}</b>
              <span>kcal today</span>
            </div>
            <svg viewBox="0 0 120 120" className="nutr-ring-svg">
              {(() => {
                const kcal = total("Kcal");
                const goal = 2000;
                const pct = Math.min(1, kcal / goal);
                const r = 46;
                const circ = 2 * Math.PI * r;
                return (
                  <>
                    <circle cx="60" cy="60" r={r} fill="none" stroke="#eae6f6" strokeWidth="12" />
                    <circle
                      cx="60" cy="60" r={r}
                      fill="none"
                      stroke="url(#nutrGrad)"
                      strokeWidth="12"
                      strokeLinecap="round"
                      strokeDasharray={circ}
                      strokeDashoffset={circ * (1 - pct)}
                      transform="rotate(-90 60 60)"
                      style={{ transition: "stroke-dashoffset 0.6s ease" }}
                    />
                    <defs>
                      <linearGradient id="nutrGrad" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0" stopColor="#f97316" />
                        <stop offset="1" stopColor="#ec4899" />
                      </linearGradient>
                    </defs>
                  </>
                );
              })()}
            </svg>
            <div className="nutr-ring-goal">Goal: 2000 kcal</div>
          </div>

          {/* Meal type breakdown */}
          <div className="nutr-meals-grid">
            {Object.entries(MEAL_META).map(([meal, { icon: Icon, color, accent }]) => {
              const mealRows = byMeal[meal] || [];
              const mealKcal = mealRows.reduce((s, r) => s + (+r.Kcal || 0), 0);
              const isActive = activeMeal === meal;
              return (
                <div
                  key={meal}
                  className={"nutr-meal-card" + (isActive ? " active" : "")}
                  style={{ "--meal-color": color, "--meal-accent": accent }}
                  onClick={() => setActiveMeal(isActive ? null : meal)}
                >
                  <div className="nutr-meal-icon" style={{ background: color, color: accent }}>
                    <Icon size={18} />
                  </div>
                  <div className="nutr-meal-meta">
                    <b>{meal}</b>
                    <span>{mealRows.length} item{mealRows.length !== 1 ? "s" : ""}</span>
                  </div>
                  <div className="nutr-meal-kcal" style={{ color: accent }}>
                    {mealKcal.toFixed(0)} <small>kcal</small>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ── Quick-add foods ───────────────────────────── */}
        <div className="nutr-quick">
          <div className="nutr-quick-head">
            <Utensils size={16} />
            <span>Quick add · per 100 g</span>
            {activeMeal && (
              <span className="nutr-quick-pill" style={{ background: MEAL_META[activeMeal].color, color: MEAL_META[activeMeal].accent }}>
                Adding to {activeMeal}
              </span>
            )}
          </div>
          <div className="nutr-quick-foods">
            {Object.entries(foods).map(([Food, [Kcal, Protein, Carbs]]) => (
              <button key={Food} className="nutr-food-chip" onClick={() => addQuickFood(Food)}>
                <Plus size={13} />
                <span>{Food}</span>
                <small>{Kcal} kcal</small>
              </button>
            ))}
          </div>
        </div>

        {/* ── Weekly trend ─────────────────────────────── */}
        <div className="nutr-trend">
          <div className="nutr-trend-head">
            <TrendingUp size={16} />
            <span>7-day calorie trend</span>
          </div>
          <div className="nutr-trend-bars">
            {Array.from({ length: 7 }, (_, i) => {
              const d = new Date();
              d.setDate(d.getDate() - (6 - i));
              const dStr = d.toISOString().slice(0, 10);
              const dayLabel = d.toLocaleDateString("en", { weekday: "short" });
              const isToday = dStr === today;
              const all = list(p);
              const dayKcal = all
                .filter((r) => r.Date === dStr)
                .reduce((s, r) => s + (+r.Kcal || 0), 0);
              const pct = Math.min(100, (dayKcal / 2000) * 100);
              return (
                <div className="nutr-trend-col" key={i}>
                  <span className="nutr-trend-val">{dayKcal > 0 ? dayKcal.toFixed(0) : ""}</span>
                  <div className="nutr-trend-bar-wrap">
                    <div
                      className={"nutr-trend-bar" + (isToday ? " today" : "")}
                      style={{ height: Math.max(4, pct) + "%" }}
                    />
                  </div>
                  <span className={"nutr-trend-day" + (isToday ? " today" : "")}>{dayLabel}</span>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </LogPage>
  );
}
