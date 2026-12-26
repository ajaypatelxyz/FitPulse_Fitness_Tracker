import React, { useState } from "react";
import { X, Mail, Lock, User, ArrowRight } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import logoImg from "../assets/exercises/FitPulse Heartbeat Logo.png";

export default function AuthModal({ mode = "signup", onClose }) {
  const { login, signup } = useAuth();
  const [tab, setTab] = useState(mode);
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [err, setErr] = useState("");

  const change = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));
  const switchTab = (t) => {
    setTab(t);
    setErr("");
  };

  const submit = (e) => {
    e.preventDefault();
    setErr("");
    try {
      if (tab === "signup") signup(form);
      else login(form);
      // on success the app re-renders into the dashboard automatically
    } catch (ex) {
      setErr(ex.message);
    }
  };

  return (
    <div className="auth-overlay" onMouseDown={onClose}>
      <div className="auth-card" onMouseDown={(e) => e.stopPropagation()}>
        <button className="auth-close" onClick={onClose} aria-label="Close">
          <X size={18} />
        </button>

        <div className="auth-brand">
          <img className="auth-brand-logo" src={logoImg} alt="FitPulse" />
        </div>

        <div className="auth-tabs">
          <button
            className={tab === "login" ? "on" : ""}
            onClick={() => switchTab("login")}
          >
            Log In
          </button>
          <button
            className={tab === "signup" ? "on" : ""}
            onClick={() => switchTab("signup")}
          >
            Sign Up
          </button>
        </div>

        <h2 className="auth-title">
          {tab === "login" ? "Welcome back" : "Create your account"}
        </h2>
        <p className="auth-sub">
          {tab === "login"
            ? "Log in to continue to your dashboard."
            : "Sign up to unlock your personal fitness dashboard."}
        </p>

        <form onSubmit={submit} className="auth-form">
          {tab === "signup" && (
            <label className="auth-field">
              <User size={16} />
              <input
                placeholder="Your name"
                value={form.name}
                onChange={change("name")}
                autoComplete="name"
              />
            </label>
          )}
          <label className="auth-field">
            <Mail size={16} />
            <input
              type="email"
              placeholder="Email address"
              value={form.email}
              onChange={change("email")}
              autoComplete="email"
            />
          </label>
          <label className="auth-field">
            <Lock size={16} />
            <input
              type="password"
              placeholder="Password"
              value={form.password}
              onChange={change("password")}
              autoComplete={tab === "login" ? "current-password" : "new-password"}
            />
          </label>

          {err && <p className="auth-err">{err}</p>}

          <button type="submit" className="auth-submit">
            {tab === "login" ? "Log In" : "Sign Up"} <ArrowRight size={16} />
          </button>
        </form>

        <p className="auth-switch">
          {tab === "login" ? "New here? " : "Already have an account? "}
          <button onClick={() => switchTab(tab === "login" ? "signup" : "login")}>
            {tab === "login" ? "Create an account" : "Log in"}
          </button>
        </p>
      </div>
    </div>
  );
}
