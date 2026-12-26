import React, { useState } from "react";
import { today } from "../assets/data";
import {
  Activity,
  Award,
  Bell,
  Calendar,
  Clock,
  Droplet,
  Dumbbell,
  Flame,
  Footprints,
  Moon,
  Pen,
  Ruler,
  Target,
  Trash,
  Utensils,
} from "lucide-react";
import { useFitness } from "../context/FitnessContext";
import ConfirmModal from "../components/ConfirmModal";

const typeIcons = {
  Workouts: Dumbbell,
  Planner: Calendar,
  Meals: Utensils,
  Water: Droplet,
  Sleep: Moon,
  Body: Ruler,
  Activity: Footprints,
  Goals: Target,
  Reminders: Bell,
  Awards: Award,
};

const metricIcons = {
  Minutes: Clock,
  Kcal: Flame,
  Steps: Footprints,
  Ml: Droplet,
};

export default function EntryList() {
  const { p, E, q, patch, rows, list, save, sum } = useFitness();
  const [pendingDelete, setPendingDelete] = useState(null);
  // show only today's entries on every page; past days live in the History page
  const filtered = (p === "Progress" ? rows : list(p))
    .filter((x) => x.Date === today)
    .filter((x) => JSON.stringify(x).toLowerCase().includes(q.toLowerCase()));

  if (!filtered.length) {
    return (
      <div className="entry-empty">
        <Activity />
        <b>No entries found</b>
        <small>
          {q
            ? "Try a different search keyword."
            : "Click + Add entry to log your first item."}
        </small>
      </div>
    );
  }

  return (
    <div className="entry-grid">
      {filtered.map((r) => {
        const TypeIcon = typeIcons[r.type] || Activity;
        const meta = Object.entries(r).filter(
          ([k, v]) =>
            v &&
            ![
              "Date",
              "type",
              "id",
              "Exercise",
              "Food",
              "Message",
              "Goal",
            ].includes(k),
        );

        return (
          <article
            className="entry-card"
            key={r.id}
            draggable
            onDragStart={(e) => e.dataTransfer.setData("text", r.id)}
          >
            <div className="entry-head">
              <div className="entry-meta">
                <span className={`entry-icon t-${r.type}`}>
                  <TypeIcon />
                </span>
                <div className="entry-title-wrap">
                  <small>
                    {r.Date} · {r.type}
                  </small>
                  <h3>
                    {r.Exercise || r.Food || r.Message || r.Goal || r.type}
                  </h3>
                </div>
              </div>
              <div className="entry-actions">
                <button
                  type="button"
                  className="icon-btn"
                  title="Edit"
                  onClick={() => E(r)}
                >
                  <Pen />
                </button>
                <button
                  type="button"
                  className="icon-btn danger"
                  title="Delete"
                  onClick={() => setPendingDelete(r)}
                >
                  <Trash />
                </button>
              </div>
            </div>

            {meta.length > 0 && (
              <div className="entry-chips">
                {meta.map(([k, v]) => {
                  const MIcon = metricIcons[k];
                  return (
                    <span className="entry-chip" key={k}>
                      {MIcon && <MIcon />}
                      <span className="chip-key">{k}</span>
                      <b>{v}</b>
                    </span>
                  );
                })}
                {r.type === "Sleep" && r.Wake && r.Bedtime && (
                  <span className="entry-chip accent">
                    <Clock />
                    <b>
                      {(
                        ((Date.parse(today + "T" + r.Wake) -
                          Date.parse(today + "T" + r.Bedtime) +
                          86400000) %
                          86400000) /
                        3600000
                      ).toFixed(1)}{" "}
                      h
                    </b>
                  </span>
                )}
              </div>
            )}

            {r.Metric && (
              <div className="entry-progress">
                <small>
                  {sum(r.Metric, r.Date, r.Deadline)} / {r.Target}
                </small>
                <progress
                  value={sum(r.Metric, r.Date, r.Deadline)}
                  max={r.Target}
                />
              </div>
            )}

            {r.type === "Planner" && r.Status === "Scheduled" && (
              <button
                type="button"
                className="entry-complete"
                onClick={() => save({ ...r, Status: "Completed" })}
              >
                Mark complete
              </button>
            )}
          </article>
        );
      })}

      <ConfirmModal
        open={Boolean(pendingDelete)}
        variant="danger"
        title="Delete this entry?"
        message="This action cannot be undone. The entry will be permanently removed from your log."
        detail={
          pendingDelete
            ? `${pendingDelete.Exercise || pendingDelete.Food || pendingDelete.Message || pendingDelete.Goal || pendingDelete.type} · ${pendingDelete.Date}`
            : ""
        }
        confirmLabel="Delete"
        cancelLabel="Keep it"
        onCancel={() => setPendingDelete(null)}
        onConfirm={() => {
          if (pendingDelete) {
            patch({ rows: rows.filter((x) => x.id !== pendingDelete.id) });
          }
          setPendingDelete(null);
        }}
      />
    </div>
  );
}
