import React from "react";
import { blank } from "../assets/data";
import LogPage from "../components/LogPage";
import { useFitness } from "../context/FitnessContext";
export default function Settings() {
  const { d, set, B, rows, nav } = useFitness();

  return (
    <LogPage>
      {" "}
      <>
        <a
          download="fit.json"
          href={
            "data:application/json," + encodeURIComponent(JSON.stringify(d))
          }
        >
          Backup JSON
        </a>
        <label>
          Restore JSON
          <input
            type="file"
            onChange={async (e) => {
              try {
                let x = JSON.parse(await e.target.files[0].text());
                if (!Array.isArray(x.rows) || !x.Name) throw Error();
                if (confirm("Replace data?")) set(x);
              } catch {
                B("Invalid backup");
              }
            }}
          />
        </label>
        <button onClick={() => confirm("Erase all logs?") && set(blank)}>
          Reset data
        </button>
        <button onClick={() => nav("Profile")}>Preferences</button>
      </>
    </LogPage>
  );
}
