import React, { useEffect, useRef, useState } from "react";
import { CalendarPlus, Heart, Plus } from "lucide-react";
import { exercises } from "../assets/data";
import ExerciseArtwork from "../components/ExerciseArtwork";
import { useFitness } from "../context/FitnessContext";

const filters = ["All", "Easy", "Medium", "Advanced", "Favorites"];
const PAGE = 5;

export default function ExerciseLibrary() {
  const { d, q, Q, patch, add } = useFitness();
  const [filter, setFilter] = useState("All");
  const [visible, setVisible] = useState(PAGE);
  const sentinel = useRef(null);

  const items = exercises
    .map((raw) => {
      const [name, muscle, equipment, level, desc] = raw.split("|");
      return { raw, name, muscle, equipment, level, desc };
    })
    .filter((ex) => {
      const matchesQuery = ex.raw.toLowerCase().includes(q.toLowerCase());
      if (!matchesQuery) return false;
      if (filter === "All") return true;
      if (filter === "Favorites") return d.fav.includes(ex.raw);
      return ex.level === filter;
    });

  const shown = items.slice(0, visible);
  const hasMore = visible < items.length;

  // reset the page size whenever the search or filter changes
  useEffect(() => {
    setVisible(PAGE);
  }, [q, filter]);

  // load the next batch when the sentinel scrolls into view
  useEffect(() => {
    if (!hasMore) return;
    const el = sentinel.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) setVisible((v) => v + PAGE);
      },
      { rootMargin: "200px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [hasMore, visible]);

  return (
    <div className="ex-page">
      <div className="ex-toolbar">
        <input
          className="ex-search"
          placeholder="Search exercises..."
          value={q}
          onChange={(e) => Q(e.target.value)}
        />
        <div className="ex-filters">
          {filters.map((f) => (
            <button
              key={f}
              type="button"
              className={filter === f ? "on" : ""}
              onClick={() => setFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {items.length ? (
        <>
          <div className="ex-grid">
            {shown.map((ex) => {
              const isFav = d.fav.includes(ex.raw);
              return (
                <div className="ex-card" key={ex.raw}>
                  <div className="ex-media">
                    <ExerciseArtwork name={ex.name} />
                    <span className={`ex-level lvl-${ex.level.toLowerCase()}`}>
                      {ex.level}
                    </span>
                    <button
                      type="button"
                      className={`ex-fav${isFav ? " active" : ""}`}
                      title={isFav ? "Remove favorite" : "Add to favorites"}
                      onClick={() =>
                        patch({
                          fav: isFav
                            ? d.fav.filter((x) => x !== ex.raw)
                            : [...d.fav, ex.raw],
                        })
                      }
                    >
                      <Heart fill={isFav ? "currentColor" : "none"} />
                    </button>
                  </div>

                  <div className="ex-body">
                    <h2>{ex.name}</h2>
                    <div className="ex-tags">
                      <span>{ex.muscle}</span>
                      {ex.equipment && ex.equipment !== "None" && (
                        <span>{ex.equipment}</span>
                      )}
                    </div>
                    <p className="ex-desc">{ex.desc}</p>

                    <div className="ex-actions">
                      <button
                        type="button"
                        className="on ex-btn"
                        onClick={() => add("Workouts", { Exercise: ex.name })}
                      >
                        <Plus /> Log
                      </button>
                      <button
                        type="button"
                        className="ex-btn secondary"
                        onClick={() => add("Planner", { Exercise: ex.name })}
                      >
                        <CalendarPlus /> Plan
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {hasMore ? (
            <div ref={sentinel} className="ex-sentinel" aria-hidden="true">
              Loading more…
            </div>
          ) : (
            items.length > PAGE && (
              <div className="ex-sentinel done">
                All {items.length} exercises loaded
              </div>
            )
          )}
        </>
      ) : (
        <div className="entry-empty">
          <Heart />
          <b>No matching exercises</b>
          <small>Try switching filters or searching another exercise name.</small>
        </div>
      )}
    </div>
  );
}
