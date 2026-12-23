import React from "react";
import { today, foods } from "../assets/data";
import LogPage from "../components/LogPage";
import { useFitness } from "../context/FitnessContext";
export default function Nutrition() {
  const { p, list, add } = useFitness();

  return (
    <LogPage>
      {" "}
      <>
        <h3>Quick foods · estimated per 100 g</h3>
        {Object.entries(foods).map(
          ([Food, [Kcal, Protein, Carbs, Fat, Fibre]]) => (
            <button
              key={Food}
              onClick={() => add(p, { Food, Kcal, Protein, Carbs, Fat, Fibre })}
            >
              {Food}
            </button>
          ),
        )}
        <p>
          Today　
          {["Kcal", "Protein", "Carbs", "Fat", "Fibre"]
            .map(
              (k) =>
                k +
                " " +
                list(p)
                  .reduce((s, x) => s + (x.Date === today ? +x[k] || 0 : 0), 0)
                  .toFixed(1),
            )
            .join("　")}
        </p>
      </>
    </LogPage>
  );
}
