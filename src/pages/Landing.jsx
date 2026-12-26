import React, { useEffect, useState } from "react";
import {
  Zap,
  Dumbbell,
  BarChart3,
  Apple,
  Target,
  ArrowRight,
  Activity,
  Check,
  Droplet,
  Moon,
  Flame,
  Menu,
  X,
  Sparkles,
  Trophy,
  Clock,
  Heart,
  Star,
  Smartphone,
} from "lucide-react";
import AuthModal from "../components/AuthModal";
import heroImg from "../assets/exercises/FitPulse Progress in the Neon Gym.png";
import logoImg from "../assets/exercises/FitPulse Heartbeat Logo.png";

const NAV = [
  { label: "Home", href: "#home" },
  { label: "Features", href: "#features" },
  { label: "Workouts", href: "#workouts" },
  { label: "Nutrition", href: "#nutrition" },
  { label: "Pricing", href: "#pricing" },
];

const HERO_FEATURES = [
  { icon: Dumbbell, label: "Custom\nWorkouts" },
  { icon: BarChart3, label: "Progress\nTracking" },
  { icon: Apple, label: "Nutrition\nPlans" },
  { icon: Target, label: "Goal\nSetting" },
];

const STEPS = [
  {
    n: 1,
    icon: Target,
    title: "Set Your Goal",
    text: "Choose your fitness goal (e.g., fat loss, muscle gain, or stay fit).",
  },
  {
    n: 2,
    icon: Dumbbell,
    title: "Follow a Plan",
    text: "Get personalized workouts and nutrition plans.",
  },
  {
    n: 3,
    icon: BarChart3,
    title: "Track Progress",
    text: "Monitor your results and stay motivated.",
  },
];

const FEATURES = [
  {
    icon: Dumbbell,
    title: "Workout Library",
    text: "Hundreds of guided exercises and ready-made routines for every level.",
    tone: "violet",
  },
  {
    icon: Apple,
    title: "Nutrition Plans",
    text: "Log meals, track macros and build a diet that fits your lifestyle.",
    tone: "green",
  },
  {
    icon: BarChart3,
    title: "Progress Analytics",
    text: "Clear charts for weight, activity and streaks so you always know where you stand.",
    tone: "blue",
  },
  {
    icon: Droplet,
    title: "Hydration Reminders",
    text: "Hit your daily water goal with smart reminders throughout the day.",
    tone: "cyan",
  },
  {
    icon: Moon,
    title: "Sleep Tracking",
    text: "Understand your recovery and improve the quality of your rest.",
    tone: "indigo",
  },
  {
    icon: Flame,
    title: "Goals & Streaks",
    text: "Stay motivated with daily streaks, achievements and milestone badges.",
    tone: "orange",
  },
];

const PRICING = [
  {
    name: "Free",
    price: "0",
    tag: "Get started",
    items: ["Daily activity tracking", "Water & sleep logs", "Basic workout library"],
  },
  {
    name: "Pro",
    price: "9",
    tag: "Most popular",
    featured: true,
    items: [
      "Everything in Free",
      "Personalized workout plans",
      "Nutrition & macro tracking",
      "Advanced progress analytics",
    ],
  },
  {
    name: "Elite",
    price: "19",
    tag: "Go all-in",
    items: [
      "Everything in Pro",
      "Custom goal coaching",
      "Priority support",
      "Export & backup any time",
    ],
  },
];

function Logo() {
  return (
    <a className="lp-logo" href="#home">
      <img className="lp-logo-img" src={logoImg} alt="FitPulse" />
    </a>
  );
}

function PhoneMockup({ user }) {
  return (
    <div className="lp-phone">
      <div className="lp-phone-screen">
        <div className="lp-phone-top">
          <span className="lp-phone-brand">
            <img className="lp-phone-logo" src={logoImg} alt="FitPulse" />
          </span>
          <span className="lp-phone-dot" />
        </div>
        <p className="lp-phone-hi">
          Good Morning{user ? ", " + user : ""}! <span>👋</span>
        </p>
        <div className="lp-phone-ring">
          <div className="lp-phone-ring-in">
            <small>Today&apos;s Progress</small>
            <b>78%</b>
          </div>
        </div>
        <div className="lp-phone-grid">
          <span><Dumbbell size={14} /> Workouts</span>
          <span><Apple size={14} /> Nutrition</span>
          <span><BarChart3 size={14} /> Progress</span>
          <span><Target size={14} /> Goals</span>
        </div>
        <div className="lp-phone-bar">
          <span className="on"><Heart size={14} /></span>
          <span><Clock size={14} /></span>
          <span><BarChart3 size={14} /></span>
          <span><Trophy size={14} /></span>
        </div>
      </div>
    </div>
  );
}

export default function Landing() {
  const [auth, setAuth] = useState(null); // "login" | "signup" | null
  const [comingSoon, setComingSoon] = useState(false);
  const [menu, setMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [active, setActive] = useState("#home");

  useEffect(() => {
    if (!comingSoon) return;
    const onKey = (e) => {
      if (e.key === "Escape") setComingSoon(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [comingSoon]);

  // scroll effects: sticky-nav state, scroll progress bar, active link
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, y / max) : 0);

      let current = "#home";
      for (const n of NAV) {
        const el = document.querySelector(n.href);
        if (el && el.getBoundingClientRect().top <= 160) {
          current = n.href;
        }
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.15 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const go = (e, href) => {
    e.preventDefault();
    setMenu(false);
    setActive(href);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    else window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="lp">
      <div className="lp-progress" style={{ width: progress * 100 + "%" }} />

      {/* ── Navbar ─────────────────────────────────── */}
      <nav className={"lp-nav" + (scrolled ? " scrolled" : "") + (menu ? " menu-open" : "")}>
        <div className="lp-nav-inner">
          <Logo />
          <div className="lp-links">
            {NAV.map((n) => (
              <a
                key={n.href}
                href={n.href}
                className={"lp-link" + (active === n.href ? " active" : "")}
                onClick={(e) => go(e, n.href)}
              >
                {n.label}
              </a>
            ))}
          </div>
          <div className="lp-nav-actions">
            <button className="lp-btn ghost" onClick={() => setAuth("login")}>
              Log In
            </button>
            <button className="lp-btn primary" onClick={() => setComingSoon(true)}>
              Get the App <ArrowRight size={16} />
            </button>
          </div>
          <button
            className="lp-burger"
            aria-label="Menu"
            onClick={() => setMenu((m) => !m)}
          >
            {menu ? <X /> : <Menu />}
          </button>
        </div>

        {menu && (
          <div className="lp-mobile">
            {NAV.map((n) => (
              <a key={n.href} href={n.href} onClick={(e) => go(e, n.href)}>
                {n.label}
              </a>
            ))}
            <button className="lp-btn ghost" onClick={() => { setMenu(false); setAuth("login"); }}>
              Log In
            </button>
            <button className="lp-btn primary" onClick={() => { setMenu(false); setComingSoon(true); }}>
              Get the App <ArrowRight size={16} />
            </button>
          </div>
        )}
      </nav>

      {/* ── Hero (artwork fills the top, copy is laid over it) ── */}
      <div className="lp-hero" id="home">
        <img
          className="lp-hero-img"
          src={heroImg}
          alt="FitPulse athletes training in a neon gym, with the FitPulse app"
          loading="eager"
        />

        <div className="lp-hero-copy reveal">
          <span className="lp-badge">
            <Zap size={14} /> All-in-One Fitness App
          </span>
          <h1 className="lp-h1">
            Train Smarter, Stay Healthier, with{" "}
            <em className="lp-accent">FitPulse</em>
          </h1>
          <p className="lp-lead">
            Your personal fitness companion to plan workouts, track progress,
            manage nutrition, and build a healthier, stronger you.
          </p>

          <div className="lp-hero-feats">
            {HERO_FEATURES.map(({ icon: Icon, label }, i) => (
              <div className="lp-hero-feat" key={label}>
                {i > 0 && <span className="lp-feat-div" />}
                <Icon size={26} />
                <span className="lp-feat-label">{label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* How FitPulse Works — sits inside the artwork's step tiles on
            wide screens, and stacks underneath on smaller ones */}
        <div className="lp-hero-how">
          <h2 className="lp-how-title reveal">
            How <em className="lp-accent">FitPulse</em> Works
          </h2>

          <div className="lp-how-cards">
            {STEPS.map(({ n, icon: Icon, title, text }, i) => (
              <div
                className="lp-how-card reveal"
                key={n}
                style={{ transitionDelay: `${i * 90}ms` }}
              >
                <span className="lp-how-icon">
                  <Icon size={30} />
                </span>
                <div className="lp-how-body">
                  <div className="lp-how-head">
                    <span className="lp-how-num">{n}</span>
                    <b>{title}</b>
                  </div>
                  <p>{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Features grid ──────────────────────────── */}
      <div className="lp-section" id="features">
        <h2 className="lp-sec-title reveal">
          Everything you need to <em className="lp-accent">stay on track</em>
        </h2>
        <p className="lp-sec-sub reveal">
          Powerful tools that work together to keep you moving.
        </p>
        <div className="lp-features">
          {FEATURES.map(({ icon: Icon, title, text, tone }, i) => (
            <div
              className="lp-feature reveal"
              key={title}
              style={{ transitionDelay: `${i * 60}ms` }}
            >
              <span className={"lp-feature-icon " + tone}>
                <Icon size={22} />
              </span>
              <b>{title}</b>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ── Workouts ───────────────────────────────── */}
      <div className="lp-section lp-split" id="workouts">
        <div className="lp-split-art reveal">
          <PhoneMockup />
        </div>
        <div className="lp-split-copy reveal">
          <span className="lp-eyebrow">
            <Dumbbell size={14} /> Workouts
          </span>
          <h2 className="lp-h2">
            Workouts that adapt to <em className="lp-accent">you</em>
          </h2>
          <p>
            From quick bodyweight sessions to full gym programmes, FitPulse
            builds a plan around your goal, schedule and equipment.
          </p>
          <ul className="lp-list">
            {[
              "Step-by-step guided exercises",
              "Live workout timer & rest tracking",
              "Strength, cardio, mobility & HIIT",
              "Progress synced to your dashboard",
            ].map((t) => (
              <li key={t}>
                <Check size={16} /> {t}
              </li>
            ))}
          </ul>
          <button className="lp-btn primary" onClick={() => setAuth("signup")}>
            Start training free <ArrowRight size={16} />
          </button>
        </div>
      </div>

      {/* ── Nutrition ──────────────────────────────── */}
      <div className="lp-section lp-split reverse" id="nutrition">
        <div className="lp-split-art reveal">
          <div className="lp-nutri-card">
            <div className="lp-nutri-head">
              <Apple size={18} /> Today&apos;s Nutrition
            </div>
            {[
              ["Protein", "120 g", 78, "violet"],
              ["Carbs", "210 g", 62, "blue"],
              ["Fats", "54 g", 48, "orange"],
              ["Water", "2.1 L", 84, "cyan"],
            ].map(([label, val, pct, tone]) => (
              <div className="lp-nutri-row" key={label}>
                <span>{label}</span>
                <div className="lp-nutri-bar">
                  <i className={tone} style={{ width: pct + "%" }} />
                </div>
                <b>{val}</b>
              </div>
            ))}
          </div>
        </div>
        <div className="lp-split-copy reveal">
          <span className="lp-eyebrow">
            <Apple size={14} /> Nutrition
          </span>
          <h2 className="lp-h2">
            Fuel your body <em className="lp-accent">the right way</em>
          </h2>
          <p>
            Track meals and macros in seconds, hit your hydration goal, and let
            FitPulse keep your nutrition aligned with your training.
          </p>
          <ul className="lp-list">
            {[
              "Meal & macro logging made simple",
              "Personalised daily targets",
              "Hydration reminders that work",
              "Weekly nutrition insights",
            ].map((t) => (
              <li key={t}>
                <Check size={16} /> {t}
              </li>
            ))}
          </ul>
          <button className="lp-btn primary" onClick={() => setAuth("signup")}>
            Plan your meals <ArrowRight size={16} />
          </button>
        </div>
      </div>

      {/* ── Pricing ────────────────────────────────── */}
      <div className="lp-section" id="pricing">
        <h2 className="lp-sec-title reveal">
          Simple, <em className="lp-accent">flexible</em> pricing
        </h2>
        <p className="lp-sec-sub reveal">
          Start free. Upgrade whenever you&apos;re ready.
        </p>
        <div className="lp-pricing">
          {PRICING.map(({ name, price, tag, items, featured }, i) => (
            <div
              className={"lp-price reveal" + (featured ? " featured" : "")}
              key={name}
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              {featured && (
                <span className="lp-price-badge">
                  <Star size={12} /> {tag}
                </span>
              )}
              {!featured && <span className="lp-price-tag">{tag}</span>}
              <h3>{name}</h3>
              <div className="lp-price-amount">
                <span>$</span>
                <b>{price}</b>
                <small>/mo</small>
              </div>
              <ul>
                {items.map((t) => (
                  <li key={t}>
                    <Check size={15} /> {t}
                  </li>
                ))}
              </ul>
              <button
                className={"lp-btn " + (featured ? "primary" : "ghost")}
                onClick={() => setAuth("signup")}
              >
                Get started <ArrowRight size={15} />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* ── Final CTA ──────────────────────────────── */}
      <div className="lp-section">
        <div className="lp-cta reveal">
          <Sparkles size={26} />
          <h2>
            Ready to build a <em className="lp-accent">stronger you</em>?
          </h2>
          <p>Create your free FitPulse account and start today.</p>
          <button className="lp-btn primary big" onClick={() => setComingSoon(true)}>
            Get the App <ArrowRight size={18} />
          </button>
        </div>
      </div>

      {/* ── Footer ─────────────────────────────────── */}
      <div className="lp-footer">
        <Logo />
        <p>Your all-in-one fitness companion.</p>
        <small>© {new Date().getFullYear()} FitPulse. All rights reserved.</small>
      </div>

      {auth && <AuthModal mode={auth} onClose={() => setAuth(null)} />}

      {comingSoon && (
        <div
          className="auth-overlay cs-overlay"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cs-title"
          onClick={() => setComingSoon(false)}
        >
          <div className="cs-card" onClick={(e) => e.stopPropagation()}>
            <button
              className="cs-close"
              aria-label="Close"
              onClick={() => setComingSoon(false)}
            >
              <X size={18} />
            </button>

            <div className="cs-hero">
              <div className="cs-glow" />
              <div className="cs-icon">
                <Smartphone size={30} />
              </div>
              <span className="cs-badge">
                <Sparkles size={13} /> Coming Soon
              </span>
            </div>

            <div className="cs-body">
              <h3 id="cs-title" className="cs-title">
                The FitPulse App is <em className="lp-accent">Almost Here</em>
              </h3>
              <p className="cs-text">
                Thank you for being excited about FitPulse! We&apos;re putting
                the finishing touches on our iOS and Android experience so you
                can track workouts, nutrition, and progress effortlessly
                wherever life takes you.
              </p>

              <div className="cs-platforms">
                <span className="cs-chip">
                  <Sparkles size={13} /> iOS · App Store
                </span>
                <span className="cs-chip">
                  <Zap size={13} /> Android · Google Play
                </span>
              </div>

              <div className="cs-actions">
                <button
                  className="cs-btn-primary"
                  onClick={() => setComingSoon(false)}
                >
                  Got It, Can&apos;t Wait!
                </button>
                <button
                  className="cs-btn-link"
                  onClick={() => {
                    setComingSoon(false);
                    setAuth("signup");
                  }}
                >
                  Continue on the web app <ArrowRight size={14} />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
