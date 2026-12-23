import React from "react";
import { date } from "../assets/data";
import LogPage from "../components/LogPage";
import { useFitness } from "../context/FitnessContext";
export default function Planner() {
  const { p, day, Y, rows, list, add, save, plans } = useFitness();

  return (
    <LogPage>
      {" "}
      <>
        <input type="date" value={day} onChange={(e) => Y(e.target.value)} />
        <div className="cards">
          {Array.from({ length: 7 }, (_, i) => {
            let dt = date(i);
            return (
              <button
                key={i}
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  let r = rows.find(
                    (x) => x.id == e.dataTransfer.getData("text"),
                  );
                  if (r) save({ ...r, Date: dt });
                }}
                onClick={() => {
                  Y(dt);
                  add(p, { Date: dt });
                }}
              >
                {dt} · {list(p).filter((x) => x.Date === dt).length} plans
              </button>
            );
          })}
        </div>
      </>
    </LogPage>
  );
}
