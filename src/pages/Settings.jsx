import React, { useState } from "react";
import { blank } from "../assets/data";
import LogPage from "../components/LogPage";
import { useFitness } from "../context/FitnessContext";
import {
  Settings,
  Download,
  Upload,
  Trash2,
  Moon,
  Sun,
  Monitor,
  Bell,
  Shield,
  Database,
  Palette,
  User,
  ChevronRight,
  Check,
  AlertTriangle,
  Info,
  RefreshCw,
  Footprints,
  Droplets,
  Clock,
  Zap,
  Eye,
  Lock,
  HelpCircle,
} from "lucide-react";

/* ── helpers ──────────────────────────────────────────── */
const THEME_OPTIONS = [
  { value: "Light",  icon: Sun,     label: "Light",  desc: "Clean white interface" },
  { value: "Dark",   icon: Moon,    label: "Dark",   desc: "Easy on the eyes"      },
  { value: "System", icon: Monitor, label: "System", desc: "Follows your OS"       },
];

const ACCENT_COLORS = [
  { name: "Violet",  value: "#7c3aed" },
  { name: "Blue",    value: "#2563eb" },
  { name: "Emerald", value: "#059669" },
  { name: "Rose",    value: "#e11d48" },
  { name: "Orange",  value: "#ea580c" },
  { name: "Cyan",    value: "#0891b2" },
];

const formatBytes = (obj) => {
  const str = JSON.stringify(obj);
  const bytes = new Blob([str]).size;
  return bytes < 1024 ? bytes + " B" : (bytes / 1024).toFixed(1) + " KB";
};

/* ── component ────────────────────────────────────────── */
export default function SettingsPage() {
  const { d, set, patch, B, rows, nav } = useFitness();

  const [confirmReset, setConfirmReset] = useState(false);
  const [showImport,   setShowImport  ] = useState(false);
  const [saved,        setSaved       ] = useState(false);

  /* goals state (mirror profile fields) */
  const [stepGoal,  setStepGoal ] = useState(d.Steps   || 10000);
  const [waterGoal, setWaterGoal] = useState(d.Ml      || 2500);
  const [minGoal,   setMinGoal  ] = useState(d.Minutes || 60);

  const theme  = d.Theme  || "Light";
  const name   = d.Name   || "Athlete";
  const dataSize = formatBytes(d);
  const entryCount = rows.length;

  const setTheme = (t) => patch({ Theme: t });

  const saveGoals = () => {
    patch({ Steps: +stepGoal, Ml: +waterGoal, Minutes: +minGoal });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
    B("Goals updated");
  };

  const handleBackup = () => {
    const a = document.createElement("a");
    a.download = `fitpulse-backup-${new Date().toISOString().slice(0,10)}.json`;
    a.href = "data:application/json," + encodeURIComponent(JSON.stringify(d));
    a.click();
    B("Backup downloaded");
  };

  const handleRestore = async (e) => {
    try {
      const x = JSON.parse(await e.target.files[0].text());
      if (!Array.isArray(x.rows) || !x.Name) throw new Error();
      if (confirm("Replace all current data with backup?")) {
        set(x);
        B("Data restored successfully");
      }
    } catch {
      B("Invalid backup file");
    }
  };

  const handleReset = () => {
    if (confirmReset) {
      set(blank);
      setConfirmReset(false);
      B("Data reset to blank");
    } else {
      setConfirmReset(true);
      setTimeout(() => setConfirmReset(false), 5000);
    }
  };

  const SECTIONS = [
    {
      id: "appearance", label: "Appearance", icon: Palette, color: "#6366f1", bg: "#eef2ff",
      desc: "Theme and display preferences",
    },
    {
      id: "goals", label: "Daily Goals", icon: Zap, color: "#f97316", bg: "#fff7ed",
      desc: "Step, water and activity targets",
    },
    {
      id: "data", label: "Data & Backup", icon: Database, color: "#0ea5e9", bg: "#e0f2fe",
      desc: "Backup, restore and manage your data",
    },
    {
      id: "privacy", label: "Privacy", icon: Shield, color: "#10b981", bg: "#f0fdf4",
      desc: "Data stored locally on this browser",
    },
  ];

  return (
    <LogPage>
      <div className="set-page">

        {/* ── Hero ──────────────────────────────────────── */}
        <div className="set-hero">
          <div className="set-hero-left">
            <div className="set-hero-eyebrow">
              <Settings size={16} /> App Settings
            </div>
            <h2 className="set-hero-title">Customise FitPulse</h2>
            <p className="set-hero-desc">
              Manage your theme, daily goals, data backup, and privacy preferences.
            </p>
            <div className="set-hero-chips">
              <div className="set-chip">
                <Database size={12} /> {entryCount} entries
              </div>
              <div className="set-chip">
                <Shield size={12} /> {dataSize} stored
              </div>
              <div className="set-chip">
                <User size={12} /> {name}
              </div>
            </div>
          </div>
          <div className="set-hero-orb"><span>⚙️</span></div>
        </div>

        {/* ── Appearance ────────────────────────────────── */}
        <div className="set-section">
          <div className="set-section-head">
            <div className="set-section-icon" style={{ background: "#eef2ff", color: "#6366f1" }}>
              <Palette size={16} />
            </div>
            <div>
              <b>Appearance</b>
              <span>Theme and display preferences</span>
            </div>
          </div>

          <div className="set-card">
            <div className="set-row-label">
              <Eye size={14} /> Theme
            </div>
            <div className="set-theme-grid">
              {THEME_OPTIONS.map(({ value, icon: Icon, label, desc }) => (
                <button
                  key={value}
                  className={"set-theme-btn" + (theme === value ? " active" : "")}
                  onClick={() => setTheme(value)}
                >
                  <div className="set-theme-icon">
                    <Icon size={22} />
                  </div>
                  <b>{label}</b>
                  <span>{desc}</span>
                  {theme === value && <Check size={14} className="set-theme-check" />}
                </button>
              ))}
            </div>
          </div>

          <div className="set-card">
            <div className="set-row-label">
              <Palette size={14} /> Accent colour
            </div>
            <div className="set-accent-row">
              {ACCENT_COLORS.map(({ name: n, value }) => (
                <button
                  key={value}
                  className="set-accent-swatch"
                  style={{ background: value }}
                  title={n}
                  onClick={() => B(`${n} accent (coming soon)`)}
                />
              ))}
              <span className="set-accent-hint">More colours coming soon</span>
            </div>
          </div>
        </div>

        {/* ── Daily Goals ───────────────────────────────── */}
        <div className="set-section">
          <div className="set-section-head">
            <div className="set-section-icon" style={{ background: "#fff7ed", color: "#f97316" }}>
              <Zap size={16} />
            </div>
            <div>
              <b>Daily Goals</b>
              <span>Targets used across the app</span>
            </div>
          </div>

          <div className="set-card">
            <div className="set-goals-grid">
              {[
                { label: "Step goal",         icon: Footprints, color: "#6366f1", val: stepGoal,  set: setStepGoal,  unit: "steps", min: 1000,  max: 50000, step: 500  },
                { label: "Water goal",        icon: Droplets,   color: "#0ea5e9", val: waterGoal, set: setWaterGoal, unit: "ml",    min: 500,   max: 6000,  step: 250  },
                { label: "Active minutes",    icon: Clock,      color: "#10b981", val: minGoal,   set: setMinGoal,   unit: "min",   min: 10,    max: 240,   step: 5    },
              ].map(({ label, icon: Icon, color, val, set: setVal, unit, min, max, step }) => (
                <div className="set-goal-item" key={label}>
                  <div className="set-goal-icon" style={{ background: color + "18", color }}>
                    <Icon size={16} />
                  </div>
                  <div className="set-goal-body">
                    <span>{label}</span>
                    <div className="set-goal-val-row">
                      <input
                        type="number"
                        min={min}
                        max={max}
                        step={step}
                        value={val}
                        onChange={(e) => setVal(+e.target.value)}
                        className="set-goal-input"
                        style={{ color }}
                      />
                      <span className="set-goal-unit">{unit}</span>
                    </div>
                    <input
                      type="range"
                      min={min}
                      max={max}
                      step={step}
                      value={val}
                      onChange={(e) => setVal(+e.target.value)}
                      className="set-goal-slider"
                      style={{ "--sc": color }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <button
              className={"set-save-btn" + (saved ? " saved" : "")}
              onClick={saveGoals}
            >
              {saved ? <><Check size={15} /> Saved!</> : <><Zap size={15} /> Save goals</>}
            </button>
          </div>
        </div>

        {/* ── Data & Backup ─────────────────────────────── */}
        <div className="set-section">
          <div className="set-section-head">
            <div className="set-section-icon" style={{ background: "#e0f2fe", color: "#0ea5e9" }}>
              <Database size={16} />
            </div>
            <div>
              <b>Data &amp; Backup</b>
              <span>All data is saved in your browser's localStorage</span>
            </div>
          </div>

          <div className="set-data-grid">

            {/* Backup */}
            <div className="set-data-card">
              <div className="set-data-card-icon" style={{ background: "#e0f2fe", color: "#0ea5e9" }}>
                <Download size={20} />
              </div>
              <b>Backup data</b>
              <p>Download a JSON file of all your logs, settings, and profile.</p>
              <div className="set-data-meta">
                <span><Database size={11} /> {dataSize}</span>
                <span><Zap size={11} /> {entryCount} entries</span>
              </div>
              <button className="set-data-btn blue" onClick={handleBackup}>
                <Download size={14} /> Download backup
              </button>
            </div>

            {/* Restore */}
            <div className="set-data-card">
              <div className="set-data-card-icon" style={{ background: "#f0fdf4", color: "#10b981" }}>
                <Upload size={20} />
              </div>
              <b>Restore data</b>
              <p>Upload a previously downloaded FitPulse backup JSON file.</p>
              <div className="set-data-meta">
                <span><Shield size={11} /> Replaces all data</span>
                <span><Info size={11} /> JSON only</span>
              </div>
              <label className="set-data-btn green">
                <Upload size={14} /> Choose backup file
                <input type="file" accept=".json" onChange={handleRestore} style={{ display: "none" }} />
              </label>
            </div>

            {/* Reset */}
            <div className={"set-data-card danger" + (confirmReset ? " confirming" : "")}>
              <div className="set-data-card-icon" style={{ background: "#fef2f2", color: "#ef4444" }}>
                <Trash2 size={20} />
              </div>
              <b>Reset all data</b>
              <p>Permanently erase all logs and reset the app to a clean slate.</p>
              <div className="set-data-meta">
                <span><AlertTriangle size={11} /> Cannot be undone</span>
                <span><Shield size={11} /> Clears localStorage</span>
              </div>
              <button
                className={"set-data-btn red" + (confirmReset ? " confirm-active" : "")}
                onClick={handleReset}
              >
                {confirmReset
                  ? <><AlertTriangle size={14} /> Click again to confirm</>
                  : <><Trash2 size={14} /> Reset all data</>}
              </button>
            </div>

          </div>
        </div>

        {/* ── Privacy & Info ────────────────────────────── */}
        <div className="set-section">
          <div className="set-section-head">
            <div className="set-section-icon" style={{ background: "#f0fdf4", color: "#10b981" }}>
              <Shield size={16} />
            </div>
            <div>
              <b>Privacy &amp; Info</b>
              <span>How FitPulse handles your data</span>
            </div>
          </div>

          <div className="set-privacy-grid">
            {[
              { icon: Lock,     color: "#10b981", bg: "#f0fdf4", title: "100% Private",      desc: "All data stays on your device. Nothing is sent to any server." },
              { icon: Database, color: "#0ea5e9", bg: "#e0f2fe", title: "localStorage",      desc: "Data is stored in your browser's localStorage. Clearing browser data will erase it." },
              { icon: RefreshCw,color: "#6366f1", bg: "#eef2ff", title: "No account needed", desc: "FitPulse works fully offline with no sign-in required." },
              { icon: HelpCircle,color: "#f59e0b",bg: "#fffbeb", title: "Backup often",      desc: "Use the backup feature regularly to avoid data loss on browser resets." },
            ].map(({ icon: Icon, color, bg, title, desc }) => (
              <div className="set-privacy-card" key={title}>
                <div className="set-privacy-icon" style={{ background: bg, color }}>
                  <Icon size={18} />
                </div>
                <div>
                  <b>{title}</b>
                  <p>{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── Quick links ───────────────────────────────── */}
        <div className="set-quick-links">
          {[
            { label: "Edit profile",    sub: "Name, age, height, weight",  icon: User,     page: "Profile"  },
            { label: "Manage reminders",sub: "Add or remove reminders",    icon: Bell,     page: "Reminders"},
            { label: "View achievements",sub: "Badges and XP progress",   icon: Zap,      page: "Awards"   },
          ].map(({ label, sub, icon: Icon, page }) => (
            <button key={label} className="set-quick-link" onClick={() => nav(page)}>
              <div className="set-quick-icon"><Icon size={16} /></div>
              <div className="set-quick-text">
                <b>{label}</b>
                <span>{sub}</span>
              </div>
              <ChevronRight size={15} className="set-quick-arrow" />
            </button>
          ))}
        </div>

        {/* ── Footer ────────────────────────────────────── */}
        <div className="set-footer">
          <span>FitPulse · v1.0</span>
          <span>·</span>
          <span>All data saved locally · No account required</span>
          <span>·</span>
          <span>Made with ❤️</span>
        </div>

      </div>
    </LogPage>
  );
}
