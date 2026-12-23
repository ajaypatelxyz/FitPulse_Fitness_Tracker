import React from "react";
import LogPage from "../components/LogPage";
import { useFitness } from "../context/FitnessContext";
export default function Calculators() {
  const { p, day, calc, C, sum } = useFitness();
  const [kg, cm, age, km, min, reps] = calc,
    bmr = 10 * kg + 6.25 * cm - 5 * age;

  return (
    <LogPage>
      {" "}
      <>
        <p>
          Adult estimates · BMR and TDEE show both sex coefficients, sedentary
          multiplier 1.2
        </p>
        {[
          "Weight / lift kg",
          "Height cm",
          "Age",
          "Distance km",
          "Minutes",
          "Reps",
        ].map((v, i) => (
          <label key={v}>
            {v}
            <input
              type="number"
              value={calc[i]}
              onChange={(e) =>
                C(calc.map((x, j) => (j === i ? +e.target.value : x)))
              }
            />
          </label>
        ))}
        {kg * cm * km > 0 && (
          <h3>
            BMI {((kg * 10000) / cm / cm).toFixed(1)} · BMR{" "}
            {Math.round(bmr - 161)}–{Math.round(bmr + 5)} · TDEE{" "}
            {Math.round((bmr - 161) * 1.2)}–{Math.round((bmr + 5) * 1.2)}{" "}
            kcal/day · Pace {(min / km).toFixed(2)} min/km · 1RM{" "}
            {(kg * (1 + reps / 30)).toFixed(1)} kg · Walking distance ~
            {((sum("Steps") * cm * 0.00414) / 1000).toFixed(2)} km
          </h3>
        )}
      </>
    </LogPage>
  );
}
