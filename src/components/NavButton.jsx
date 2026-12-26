import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { pages } from "../assets/data";
import { useFitness } from "../context/FitnessContext";

const DELAY = 320;

export default function NavButton({ t, below = false }) {
  const { p, dark, nav } = useFitness();
  const I = pages[t];
  const btn = useRef(null);
  const timer = useRef(null);
  const [pos, setPos] = useState({ left: 0, top: 0, below: false });
  const [open, setOpen] = useState(false);

  const show = () => {
    // only on hover-capable devices; avoids intrusive tooltips on touch
    if (!window.matchMedia("(hover: hover)").matches) return;
    // on small screens the sidebar becomes a labeled drawer -> no tooltip needed
    if (window.matchMedia("(max-width: 760px)").matches) return;
    const el = btn.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    setPos(
      below
        ? { left: r.left + r.width / 2, top: r.bottom + 10, below: true }
        : { left: r.right + 14, top: r.top + r.height / 2, below: false },
    );
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setOpen(true), DELAY);
  };

  const hide = () => {
    clearTimeout(timer.current);
    setOpen(false);
  };

  useEffect(() => () => clearTimeout(timer.current), []);

  const transform = pos.below
    ? `translate(-50%, ${open ? "0" : "-6px"})`
    : `translate(${open ? "0" : "-6px"}, -50%)`;

  return (
    <button
      ref={btn}
      aria-label={t}
      className={p === t ? "on" : ""}
      onClick={() => nav(t)}
      onMouseEnter={show}
      onMouseLeave={hide}
      onFocus={show}
      onBlur={hide}
    >
      <I />
      <span className="nav-label">{t}</span>
      {createPortal(
        <span
          aria-hidden="true"
          className={
            "nav-tip" + (open ? " show" : "") + (dark ? " dark-tip" : "")
          }
          style={{ left: pos.left, top: pos.top, transform }}
        >
          {t}
        </span>,
        document.body,
      )}
    </button>
  );
}
