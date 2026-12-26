import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Sun, Moon, Menu, LogOut } from "lucide-react";
import NavButton from "../components/NavButton";
import ConfirmModal from "../components/ConfirmModal";
import { useFitness } from "../context/FitnessContext";
import { useAuth } from "../context/AuthContext";
import logoImg from "../assets/exercises/FitPulse Heartbeat Logo.png";

const TIP_DELAY = 320;

function TipButton({ label, dark, className, onClick, children }) {
  const btn = useRef(null);
  const timer = useRef(null);
  const [pos, setPos] = useState({ left: 0, top: 0 });
  const [open, setOpen] = useState(false);

  const show = () => {
    if (!window.matchMedia("(hover: hover)").matches) return;
    if (window.matchMedia("(max-width: 760px)").matches) return;
    const el = btn.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    setPos({ left: r.left + r.width / 2, top: r.bottom + 10 });
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setOpen(true), TIP_DELAY);
  };

  const hide = () => {
    clearTimeout(timer.current);
    setOpen(false);
  };

  useEffect(() => () => clearTimeout(timer.current), []);

  return (
    <button
      ref={btn}
      aria-label={label}
      className={className}
      onClick={onClick}
      onMouseEnter={show}
      onMouseLeave={hide}
      onFocus={show}
      onBlur={hide}
    >
      {children}
      {createPortal(
        <span
          aria-hidden="true"
          className={
            "nav-tip" + (open ? " show" : "") + (dark ? " dark-tip" : "")
          }
          style={{
            left: pos.left,
            top: pos.top,
            transform: `translate(-50%, ${open ? "0" : "-6px"})`,
          }}
        >
          {label}
        </span>,
        document.body,
      )}
    </button>
  );
}

export default function Navbar({ onMenu }) {
  const { d, p, patch, nav, dark } = useFitness();
  const { logout } = useAuth();
  const [confirmLogout, setConfirmLogout] = useState(false);

  return (
    <header>
      <div className="mnav-brand">
        <button className="mnav-toggle" aria-label="Open menu" onClick={onMenu}>
          <Menu />
        </button>
        <div className="app-logo-pill mnav-logo">
          <img src={logoImg} alt="FitPulse" />
        </div>
      </div>
      <div className="nav-head">
        <small>
          {new Date().toLocaleDateString("en", {
            month: "short",
            year: "numeric",
          })}
        </small>
        <h2>{p === "Home" ? "Hello, " + (d.Name || "there") : p}</h2>
      </div>
      <div className="header-quick">
        <NavButton t="Planner" below />
        <NavButton t="Reminders" below />
      </div>
      <div className="head-actions">
        <TipButton
          label={dark ? "Light theme" : "Dark theme"}
          dark={dark}
          onClick={() => patch({ Theme: dark ? "Light" : "Dark" })}
        >
          {dark ? <Sun /> : <Moon />}
        </TipButton>
        <TipButton
          label="Log out"
          dark={dark}
          className="logout-btn"
          onClick={() => setConfirmLogout(true)}
        >
          <LogOut />
        </TipButton>
        <TipButton
          label="Profile"
          dark={dark}
          className="on"
          onClick={() => nav("Profile")}
        >
          {(d.Name || "A")[0]}
        </TipButton>
      </div>
      <ConfirmModal
        open={confirmLogout}
        variant="logout"
        title="Ready to log out?"
        message="Your fitness logs and progress are safely saved on this device. You can sign back in anytime."
        confirmLabel="Log Out"
        cancelLabel="Stay"
        onCancel={() => setConfirmLogout(false)}
        onConfirm={() => {
          setConfirmLogout(false);
          logout();
        }}
      />
    </header>
  );
}
