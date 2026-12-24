import React, { useState } from "react";
import LogPage from "../components/LogPage";
import { useFitness } from "../context/FitnessContext";
import {
  Trophy,
  Star,
  Flame,
  Zap,
  Footprints,
  Droplets,
  Moon,
  Dumbbell,
  TrendingUp,
  Award,
  Lock,
  CheckCircle,
  Crown,
  Shield,
  Target,
} from "lucide-react";

/* ── badge definitions ───────────────────────────────── */
const BADGES = [
  /* Workouts */
  { id:"w1",  cat:"Workouts", icon:"🏋️", label:"First Rep",       desc:"Complete 1 workout",           xp:50,   req:(s)=> s.workouts >= 1   },
  { id:"w5",  cat:"Workouts", icon:"💪", label:"Consistent",      desc:"Complete 5 workouts",          xp:150,  req:(s)=> s.workouts >= 5   },
  { id:"w10", cat:"Workouts", icon:"🔥", label:"On Fire",         desc:"Complete 10 workouts",         xp:300,  req:(s)=> s.workouts >= 10  },
  { id:"w30", cat:"Workouts", icon:"⚡", label:"Powerhouse",      desc:"Complete 30 workouts",         xp:600,  req:(s)=> s.workouts >= 30  },
  { id:"w100",cat:"Workouts", icon:"👑", label:"Legend",          desc:"Complete 100 workouts",        xp:2000, req:(s)=> s.workouts >= 100 },

  /* Steps */
  { id:"s1",  cat:"Steps",    icon:"🚶", label:"First Steps",     desc:"Log 1,000 steps",              xp:50,   req:(s)=> s.steps >= 1000   },
  { id:"s2",  cat:"Steps",    icon:"🏃", label:"Daily Walker",    desc:"Log 10,000 steps in a day",   xp:200,  req:(s)=> s.steps >= 10000  },
  { id:"s3",  cat:"Steps",    icon:"🌍", label:"Marathoner",      desc:"Log 42,195 total steps",      xp:500,  req:(s)=> s.steps >= 42195  },
  { id:"s4",  cat:"Steps",    icon:"🛤️", label:"Distance King",  desc:"Log 100,000 total steps",     xp:1000, req:(s)=> s.steps >= 100000 },

  /* Hydration */
  { id:"h1",  cat:"Hydration",icon:"💧", label:"Hydrated",        desc:"Log 1 L of water",             xp:50,   req:(s)=> s.water >= 1000   },
  { id:"h2",  cat:"Hydration",icon:"🌊", label:"Water Warrior",   desc:"Log 2.5 L in a day",          xp:150,  req:(s)=> s.water >= 2500   },
  { id:"h3",  cat:"Hydration",icon:"🏄", label:"Ocean Mind",      desc:"Log 50 L total",              xp:400,  req:(s)=> s.water >= 50000  },

  /* Sleep */
  { id:"sl1", cat:"Sleep",    icon:"😴", label:"Early Riser",     desc:"Log first sleep entry",        xp:50,   req:(s)=> s.sleep >= 1      },
  { id:"sl2", cat:"Sleep",    icon:"🌙", label:"Night Owl",       desc:"Log 7 sleep entries",          xp:200,  req:(s)=> s.sleep >= 7      },
  { id:"sl3", cat:"Sleep",    icon:"⭐", label:"Dream Big",       desc:"Log 30 sleep entries",         xp:500,  req:(s)=> s.sleep >= 30     },

  /* Streak */
  { id:"st1", cat:"Streak",   icon:"🗓️", label:"3-Day Streak",   desc:"Work out 3 days in a row",    xp:100,  req:(s)=> s.streak >= 3     },
  { id:"st2", cat:"Streak",   icon:"📅", label:"Week Strong",    desc:"Work out 7 days in a row",    xp:300,  req:(s)=> s.streak >= 7     },
  { id:"st3", cat:"Streak",   icon:"🏆", label:"Unstoppable",    desc:"Work out 30 days in a row",   xp:1500, req:(s)=> s.streak >= 30    },
];

const CATS = ["All", "Workouts", "Steps", "Hydration", "Sleep", "Streak"];

const CAT_META = {
  Workouts:  { icon: Dumbbell,  color: "#f97316", bg: "#fff7ed"  },
  Steps:     { icon: Footprints,color: "#6366f1", bg: "#eef2ff"  },
  Hydration: { icon: Droplets,  color: "#0ea5e9", bg: "#e0f2fe"  },
  Sleep:     { icon: Moon,      color: "#8b5cf6", bg: "#f5f3ff"  },
  Streak:    { icon: Flame,     color: "#ef4444", bg: "#fef2f2"  },
};

const LEVEL_NAMES = ["Rookie","Bronze","Silver","Gold","Platinum","Diamond","Legend"];

/* streak helper: consecutive days with ≥1 workout */
const calcStreak = (rows) => {
  const dates = [...new Set(
    rows.filter((r) => r.type === "Workouts").map((r) => r.Date)
  )].sort().reverse();
  if (!dates.length) return 0;
  let streak = 0;
  const today = new Date().toISOString().slice(0, 10);
  let cur = new Date(today);
  for (const d of dates) {
    const dd = cur.toISOString().slice(0, 10);
    if (d === dd) { streak++; cur.setDate(cur.getDate() - 1); }
    else break;
  }
  return streak;
};

/* ── component ───────────────────────────────────────── */
export default function Achievements() {
  const { list, rows, sum } = useFitness();
  const [cat, setCat] = useState("All");

  const workouts = list("Workouts").length;
  const sleepEntries = list("Sleep").length;
  const streak = calcStreak(rows);

  /* total steps and water ever logged */
  const totalSteps = rows.filter((r) => r.type === "Activity").reduce((s, r) => s + (+r.Steps || 0), 0);
  const totalWater = rows.filter((r) => r.type === "Water").reduce((s, r) => s + (+r.Ml || 0), 0);

  const stats = { workouts, steps: totalSteps, water: totalWater, sleep: sleepEntries, streak };

  const allUnlocked = BADGES.filter((b) => b.req(stats));
  const totalXP     = allUnlocked.reduce((s, b) => s + b.xp, 0);
  const level       = Math.min(LEVEL_NAMES.length - 1, Math.floor(totalXP / 500));
  const xpInLevel   = totalXP - level * 500;
  const xpToNext    = 500;
  const levelPct    = Math.min(100, Math.round((xpInLevel / xpToNext) * 100));

  const filtered = cat === "All" ? BADGES : BADGES.filter((b) => b.cat === cat);
  const unlockedIds = new Set(allUnlocked.map((b) => b.id));

  const unlockedCount = filtered.filter((b) => unlockedIds.has(b.id)).length;
  const lockedCount   = filtered.filter((b) => !unlockedIds.has(b.id)).length;

  /* next badge to unlock */
  const nextBadge = BADGES.find((b) => !unlockedIds.has(b.id));

  return (
    <LogPage>
      <div className="ach-page">

        {/* ── Hero ──────────────────────────────────────── */}
        <div className="ach-hero">

          {/* Left: XP + level */}
          <div className="ach-hero-left">
            <div className="ach-hero-eyebrow">
              <Crown size={16} /> Your Rank
            </div>
            <div className="ach-xp-row">
              <span className="ach-xp-num">{totalXP.toLocaleString()}</span>
              <span className="ach-xp-label">XP</span>
            </div>
            <div className="ach-level-row">
              <Shield size={14} />
              <span>Level {level + 1} — {LEVEL_NAMES[level]}</span>
            </div>
            {/* XP progress to next level */}
            <div className="ach-xp-bar-wrap">
              <div className="ach-xp-bar" style={{ width: levelPct + "%" }} />
            </div>
            <div className="ach-xp-hint">
              {xpInLevel} / {xpToNext} XP to Level {level + 2}
            </div>
            <div className="ach-hero-chips">
              <div className="ach-chip gold">
                <Trophy size={12} /> {allUnlocked.length} unlocked
              </div>
              <div className="ach-chip grey">
                <Lock size={12} /> {BADGES.length - allUnlocked.length} locked
              </div>
              {streak > 0 && (
                <div className="ach-chip red">
                  <Flame size={12} /> {streak}d streak
                </div>
              )}
            </div>
          </div>

          {/* Centre: trophy orb */}
          <div className="ach-hero-centre">
            <div className="ach-trophy-orb">
              <span>🏆</span>
            </div>
            <div className="ach-level-badge">
              <Star size={12} />
              {LEVEL_NAMES[level]}
            </div>
          </div>

          {/* Right: live stats + next badge */}
          <div className="ach-hero-right">
            <div className="ach-stats-grid">
              {[
                { label: "Workouts",  val: workouts,                    icon: Dumbbell,  color: "#f97316", bg: "#fff7ed" },
                { label: "Steps",     val: totalSteps.toLocaleString(), icon: Footprints,color: "#6366f1", bg: "#eef2ff" },
                { label: "Water (L)", val: (totalWater/1000).toFixed(1),icon: Droplets,  color: "#0ea5e9", bg: "#e0f2fe" },
                { label: "Streak",    val: streak + "d",                icon: Flame,     color: "#ef4444", bg: "#fef2f2" },
              ].map(({ label, val, icon: Icon, color, bg }) => (
                <div className="ach-stat-tile" key={label}>
                  <div className="ach-stat-icon" style={{ background: bg, color }}>
                    <Icon size={15} />
                  </div>
                  <div>
                    <span>{label}</span>
                    <b>{val}</b>
                  </div>
                </div>
              ))}
            </div>

            {nextBadge && (
              <div className="ach-next-badge">
                <div className="ach-next-emoji">{nextBadge.icon}</div>
                <div className="ach-next-info">
                  <span>Next badge</span>
                  <b>{nextBadge.label}</b>
                  <small>{nextBadge.desc}</small>
                </div>
                <div className="ach-next-xp">+{nextBadge.xp} XP</div>
              </div>
            )}
          </div>
        </div>

        {/* ── Category filter tabs ──────────────────────── */}
        <div className="ach-tabs">
          {CATS.map((c) => {
            const meta = CAT_META[c];
            const count = c === "All"
              ? BADGES.length
              : BADGES.filter((b) => b.cat === c).length;
            const unl = c === "All"
              ? allUnlocked.length
              : BADGES.filter((b) => b.cat === c && unlockedIds.has(b.id)).length;
            return (
              <button
                key={c}
                className={"ach-tab" + (cat === c ? " active" : "")}
                style={cat === c && meta ? { background: meta.bg, color: meta.color, borderColor: meta.color + "55" } : {}}
                onClick={() => setCat(c)}
              >
                {meta ? React.createElement(meta.icon, { size: 13 }) : <Award size={13} />}
                <span>{c}</span>
                <span className="ach-tab-count">{unl}/{count}</span>
              </button>
            );
          })}
        </div>

        {/* ── Badge grid ───────────────────────────────── */}
        <div className="ach-badges-wrap">
          <div className="ach-badges-head">
            <TrendingUp size={14} />
            <span>{unlockedCount} unlocked · {lockedCount} locked</span>
          </div>
          <div className="ach-badges-grid">
            {filtered.map((b) => {
              const unlocked = unlockedIds.has(b.id);
              const meta = CAT_META[b.cat];
              return (
                <div
                  key={b.id}
                  className={"ach-badge-card" + (unlocked ? " unlocked" : " locked")}
                  style={unlocked ? { "--badge-color": meta.color, "--badge-bg": meta.bg } : {}}
                >
                  <div className="ach-badge-emoji-wrap">
                    <span className="ach-badge-emoji">{unlocked ? b.icon : "🔒"}</span>
                    {unlocked && <CheckCircle size={14} className="ach-badge-check" />}
                  </div>
                  <div className="ach-badge-body">
                    <b className="ach-badge-name">{b.label}</b>
                    <span className="ach-badge-desc">{b.desc}</span>
                    <div className="ach-badge-footer">
                      <span
                        className="ach-badge-xp"
                        style={unlocked ? { color: meta.color, background: meta.bg } : {}}
                      >
                        <Zap size={10} /> {b.xp} XP
                      </span>
                      <span
                        className={"ach-badge-status " + (unlocked ? "unlocked" : "locked")}
                      >
                        {unlocked ? "Unlocked" : "Locked"}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ── Category progress summary ─────────────────── */}
        <div className="ach-cat-progress">
          {Object.entries(CAT_META).map(([c, meta]) => {
            const total = BADGES.filter((b) => b.cat === c).length;
            const done  = BADGES.filter((b) => b.cat === c && unlockedIds.has(b.id)).length;
            const pct   = Math.round((done / total) * 100);
            const Icon  = meta.icon;
            return (
              <div className="ach-cat-card" key={c}>
                <div className="ach-cat-icon" style={{ background: meta.bg, color: meta.color }}>
                  <Icon size={18} />
                </div>
                <div className="ach-cat-body">
                  <div className="ach-cat-top">
                    <span>{c}</span>
                    <b style={{ color: meta.color }}>{done}/{total}</b>
                  </div>
                  <div className="ach-cat-bar-wrap">
                    <div
                      className="ach-cat-bar"
                      style={{ width: pct + "%", background: meta.color }}
                    />
                  </div>
                  <span className="ach-cat-pct">{pct}% complete</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </LogPage>
  );
}
