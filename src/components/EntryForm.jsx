import React from "react";
import { fields, options, date } from "../assets/data";
import { X } from "lucide-react";
import { useFitness } from "../context/FitnessContext";
export default function EntryForm() {
  const { edit, E, patch, rows, save } = useFitness();

  return (
    <>
      {" "}
      {edit && (
        <div className="shade">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (edit.type === "Profile") {
                let { type, rows, ...rest } = edit;
                patch(rest);
                E(null);
              } else save(edit);
            }}
          >
            <button
              type="button"
              style={{ float: "right" }}
              onClick={() => E(null)}
            >
              <X />
            </button>
            <h2>{edit.type}</h2>
            {(edit.type === "Profile" ? [] : ["Date"])
              .concat(fields[edit.type].split(" "))
              .map((k) => {
                let props = {
                  value: edit[k] ?? "",
                  onChange: (e) => E({ ...edit, [k]: e.target.value }),
                  required:
                    [
                      "Name",
                      "Exercise",
                      "Date",
                      "Time",
                      "Goal",
                      "Metric",
                      "Target",
                      "Deadline",
                      "Food",
                      "Message",
                      "Bedtime",
                      "Wake",
                      "Status",
                    ].includes(k) || edit.type === "Water",
                };
                return (
                  <label key={k}>
                    {k}
                    {options[k] ? (
                      <select {...props}>
                        <option value="">Choose</option>
                        {options[k].map((v) => (
                          <option key={v}>{v}</option>
                        ))}
                      </select>
                    ) : (
                      <input
                        {...props}
                        min={k === "Deadline" ? edit.Date : 0}
                        step="any"
                        type={
                          ["Date", "Deadline"].includes(k)
                            ? "date"
                            : ["Bedtime", "Time", "Wake"].includes(k)
                              ? "time"
                              : "Name Exercise Notes Goal Message Food Experience Interests"
                                    .split(" ")
                                    .includes(k)
                                ? "text"
                                : "number"
                        }
                      />
                    )}
                  </label>
                );
              })}
            <button className="on">Save changes</button>
          </form>
        </div>
      )}
    </>
  );
}
