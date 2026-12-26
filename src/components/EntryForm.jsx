import React, { useEffect } from "react";
import { fields, options } from "../assets/data";
import { X, Check, Sparkles } from "lucide-react";
import { useFitness } from "../context/FitnessContext";

const FULL_WIDTH = new Set([
  "Name",
  "Exercise",
  "Food",
  "Notes",
  "Goal",
  "Message",
  "Experience",
  "Interests",
]);

const REQUIRED_FIELDS = new Set([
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
]);

export default function EntryForm() {
  const { edit, E, patch, save } = useFitness();

  useEffect(() => {
    if (!edit) return;
    const onKey = (e) => {
      if (e.key === "Escape") E(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [edit, E]);

  if (!edit) return null;

  const isEditing = Boolean(edit.id);
  const fieldList = (edit.type === "Profile" ? [] : ["Date"]).concat(
    fields[edit.type].split(" "),
  );

  return (
    <div
      className="shade ef-shade"
      role="dialog"
      aria-modal="true"
      aria-labelledby="ef-title"
      onMouseDown={() => E(null)}
    >
      <form
        className="ef-card"
        onMouseDown={(e) => e.stopPropagation()}
        onSubmit={(e) => {
          e.preventDefault();
          if (edit.type === "Profile") {
            let { type, rows, ...rest } = edit;
            patch(rest);
            E(null);
          } else save(edit);
        }}
      >
        <div className="ef-head">
          <div className="ef-head-left">
            <span className="ef-icon">
              <Sparkles size={18} />
            </span>
            <div>
              <h2 id="ef-title" className="ef-title">
                {edit.type}
              </h2>
              <p className="ef-sub">
                {edit.type === "Profile"
                  ? "Update your personal details"
                  : isEditing
                    ? "Edit entry details below"
                    : "Fill in the details to log this entry"}
              </p>
            </div>
          </div>
          <button
            type="button"
            className="ef-close"
            aria-label="Close"
            onClick={() => E(null)}
          >
            <X size={18} />
          </button>
        </div>

        <div className="ef-body">
          <div className="ef-grid">
            {fieldList.map((k) => {
              const isRequired =
                REQUIRED_FIELDS.has(k) || edit.type === "Water";
              const isFull = FULL_WIDTH.has(k) || fieldList.length <= 2;
              const props = {
                value: edit[k] ?? "",
                onChange: (e) => E({ ...edit, [k]: e.target.value }),
                required: isRequired,
              };
              const type = ["Date", "Deadline"].includes(k)
                ? "date"
                : ["Bedtime", "Time", "Wake"].includes(k)
                  ? "time"
                  : FULL_WIDTH.has(k)
                    ? "text"
                    : "number";

              return (
                <label
                  key={k}
                  className={"ef-field" + (isFull ? " ef-full" : "")}
                >
                  <span className="ef-label">
                    {k}
                    {isRequired && <em className="ef-req">*</em>}
                  </span>
                  {options[k] ? (
                    <select className="ef-input ef-select" {...props}>
                      <option value="">Choose...</option>
                      {options[k].map((v) => (
                        <option key={v}>{v}</option>
                      ))}
                    </select>
                  ) : (
                    <input
                      className="ef-input"
                      {...props}
                      min={k === "Deadline" ? edit.Date : 0}
                      step="any"
                      type={type}
                      placeholder={
                        type === "number"
                          ? "0"
                          : type === "text"
                            ? `Enter ${k.toLowerCase()}`
                            : undefined
                      }
                    />
                  )}
                </label>
              );
            })}
          </div>
        </div>

        <div className="ef-foot">
          <button
            type="button"
            className="ef-btn-cancel"
            onClick={() => E(null)}
          >
            Cancel
          </button>
          <button type="submit" className="ef-btn-save">
            <Check size={16} /> Save changes
          </button>
        </div>
      </form>
    </div>
  );
}
