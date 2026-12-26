# FitPulse

FitPulse is a modular, single-page fitness tracking web application built with **React 19** and **Vite 8**. It pairs a responsive neon-purple **Landing Page** and local **Authentication** flow with a full-featured **Fitness Dashboard** for tracking workouts, activity, meals, water, sleep, body measurements, goals, reminders, and analytics — plus client-side **PDF report export**.

All user accounts and fitness logs are stored privately in the browser via `localStorage`; no backend server is required.

---

## Features

### Landing Page & Onboarding
- **Hero & Showcase** — Responsive full-bleed desktop artwork hero with overlaid copy and a dedicated neon gradient hero for tablets and mobile devices.
- **Fixed Navigation Bar** — Smoothly transitions to a frosted dark bar on scroll, includes a live scroll-progress indicator, and tracks the active section underline automatically on click and scroll.
- **Mobile Overlay Menu** — Opens as a frosted dropdown directly over page content without pushing the page down, with a matching dark top bar.
- **Feature Sections** — Highlights workouts, nutrition macro previews, "How It Works" steps, and equal-height pricing tiers (`Free`, `Pro`, `Elite`) with aligned **Get started** actions.
- **Coming Soon Modal** — Clicking any **Get the App** button opens a polished popup previewing the upcoming iOS and Android apps (with option to continue on the web app).
- **Auth Modal** — Clean **Log In / Sign Up** modal backed by `AuthContext` (`localStorage`), with tab switching, inline validation errors, and instant redirect into the dashboard.
- **Custom Branding** — Uses `FitPulse Heartbeat Logo.png` across the landing page, auth modal, sidebar, mobile header, dashboard hero orb, and browser favicon.

### Core Fitness Tracking
- **Dashboard (Home)** — Bento-grid layout with a purple gradient hero banner, custom logo orb, active-minute goal ring, animated stat cards (calories, workouts, minutes, steps), 24-bar water wave grid, and quick actions.
- **Workouts** — Log exercises with sets, reps, weight, minutes, calories, and notes.
- **Workout Timer** — Circular SVG progress ring with duration presets (Stopwatch, 1, 3, 5, 10, 20 min) and recent sessions linked to workout logs.
- **Exercise Library** — Browse exercises with images, category/equipment/difficulty filters, search, and incremental loading for performance.
- **Activity Tracker** — Log steps, distance, minutes, and calories.
- **Water Tracker** — Quick-add chips, custom entries, daily goal ring, and wave-grid visualization.
- **Sleep Tracker** — Bedtime / wake-up inputs, automatic duration calculation, and quality tracking.
- **Nutrition (Meals)** — Log meals by type (Breakfast, Lunch, Dinner, Snack) with calories, protein, carbs, fat, and fibre.
- **Measurements (Body)** — Track weight, waist, chest, arm, and height.
- **Planner** — Schedule upcoming workouts with time, duration, and status (`Scheduled`, `Completed`, `Rest`).
- **Goals** — Set goals with metric, target, and deadline with live progress bars.
- **Awards (Achievements)** — Milestones and badges driven by workout, step, water, and streak progress.
- **Reminders** — Timed reminders with category tiles and in-app toast notifications.
- **Calculators** — BMI and related fitness calculators.
- **Progress (Analytics)** — Trend charts across selectable date ranges and CSV export.

### History / Daily Log & PDF Export
- **History (Daily Log)** — Pick any past date with prev/next navigation or a date picker to review everything logged that day.
  - Per-day summary tiles (Workouts, Active time, Calories, Steps, Distance, Water, Sleep).
  - Grouped sections per activity type with detail chips.
  - Empty state when no entries exist for the selected date.
- **Download PDF** — Generates a styled A4 report client-side (`FitPulse-<YYYY-MM-DD>.pdf`) using lazy-loaded `jsPDF` + `jspdf-autotable` with a purple gradient header band, summary cards, tables, and page numbers.

### UX & Polish
- **Redesigned Add/Edit Form (`EntryForm`)** — Modal with pinned header and footer, thin custom scrollbar inside rounded corners, smart 2-column grid (full-width for text fields), custom select chevron, dark mode support, and `Escape` / click-outside dismissal.
- **Custom Confirmation Modals (`ConfirmModal`)** — Portal-rendered dialogs replacing native browser popups for **Delete entry** (crimson badge with entry name/date pill) and **Log out** (purple badge).
- **Consistent Header Tooltips** — Portal-rendered `.nav-tip` pill tooltips across both the sidebar rail and top navbar buttons (`Planner`, `Reminders`, theme toggle, logout, and profile), positioned cleanly without native browser tooltips or icon overlap.
- **Global Dark Mode** — Full light and dark palettes toggled from the navbar or Settings.
- **Backup & Restore** — Export/import JSON backups and reset data from Settings.
- **Daily Reset & Legacy Cleanup** — Daily tracking views show today's entries while preserving full history; old `demo: true` records are discarded on load.

---

## Tech Stack

| Area | Technology |
| --- | --- |
| Framework | React 19 |
| Build tool | Vite 8 |
| Icons | lucide-react |
| PDF export | jsPDF 4 + jspdf-autotable 5 (lazy-loaded) |
| Styling | Plain CSS with custom properties (`src/index.css` & `src/landing.css`) |
| State | React Context (`AuthContext`, `FitnessContext` + `useTracker`) |
| Persistence | Browser `localStorage` |

---

## Project Structure

```text
FitPulse-Modular/
├─ index.html                       # App shell, Google Fonts (Poppins), favicon
├─ package.json                     # Dependencies and npm scripts
├─ package-lock.json
└─ src/
   ├─ main.jsx                      # React entry point
   ├─ App.jsx                       # Auth gate, layout shell, routing map, modals, toast
   ├─ index.css                     # Dashboard styles, theme tokens, dark mode, modal styles
   ├─ landing.css                   # Scoped landing page, auth modal, and coming-soon styles
   ├─ assets/
   │  ├─ data.js                    # Nav pages, field defs, options, exercises, helpers
   │  └─ exercises/                 # Exercise artwork, hero banner, FitPulse Heartbeat Logo
   ├─ context/
   │  ├─ AuthContext.jsx            # Local signup/login/logout session management
   │  └─ FitnessContext.jsx         # Provides tracker state across the app
   ├─ hooks/
   │  └─ useTracker.js              # Central state, localStorage sync, and helper actions
   ├─ components/
   │  ├─ AuthModal.jsx              # Log In / Sign Up modal
   │  ├─ ConfirmModal.jsx           # Reusable portal confirmation dialog (delete/logout/warning)
   │  ├─ EntryForm.jsx              # Redesigned shared add/edit entry modal
   │  ├─ EntryList.jsx              # Entry card list with edit & custom delete confirm
   │  ├─ ExerciseArtwork.jsx        # Maps exercise names to bundled images
   │  ├─ LogPage.jsx                # Generic log page shell
   │  ├─ Navbar.jsx                 # Header with custom tooltips, theme toggle & logout confirm
   │  ├─ NavButton.jsx              # Sidebar/header button with portal tooltip
   │  ├─ ProgressChart.jsx          # Chart component
   │  ├─ Sidebar.jsx                # Desktop icon rail & mobile slide-in drawer
   │  └─ StatCard.jsx               # Reusable stat tile
   └─ pages/
      ├─ Landing.jsx                # Public marketing landing page
      ├─ Dashboard.jsx              # Home
      ├─ Analytics.jsx              # Progress & CSV export
      ├─ DayHistory.jsx             # History / Daily Log & PDF export
      ├─ Workouts.jsx
      ├─ WorkoutTimer.jsx           # Timer
      ├─ ExerciseLibrary.jsx        # Exercises
      ├─ Planner.jsx
      ├─ Nutrition.jsx              # Meals
      ├─ WaterTracker.jsx           # Water
      ├─ ActivityTracker.jsx        # Activity
      ├─ SleepTracker.jsx           # Sleep
      ├─ Measurements.jsx           # Body
      ├─ Goals.jsx
      ├─ Achievements.jsx           # Awards
      ├─ Calculators.jsx
      ├─ Reminders.jsx
      ├─ Profile.jsx
      └─ Settings.jsx
```

---

## Getting Started

### Prerequisites
- Node.js 22.12+ (recommended)
- npm

### Install
```bash
npm install
# or, for a clean lockfile install:
npm ci
```

### Run in development
```bash
npm run dev
```
Open the local URL printed by Vite (default: `http://localhost:5173/`).

### Build for production
```bash
npm run build
```
The production bundle is generated in `dist/`.

---

## Available Scripts

| Script | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server with HMR |
| `npm run build` | Build the optimized production bundle into `dist/` |

---

## Navigation

Navigation inside the authenticated app is driven by the `pages` map in `src/assets/data.js` (order = sidebar order) and the `routes` map in `src/App.jsx` (page name = component).

Sidebar order:
`Home · Progress · Workouts · Planner · Exercises · Timer · Meals · Water · Activity · Sleep · Body · Goals · Awards · Calculators · Reminders · Profile · History · Settings`

- **Desktop**: Fixed icon rail with hover tooltips (rendered via portal, 320ms delay, high contrast, suppressed on touch devices).
- **Mobile (`<= 760px`)**: Slide-in hamburger drawer with the scaled FitPulse logo at the top and active item highlighted in purple.

---

## Data & Persistence

- **Auth state** (`src/context/AuthContext.jsx`):
  - `fitpulse_users` — Registered local user accounts.
  - `fitpulse_session` — Currently signed-in session.
- **Fitness state** (`src/hooks/useTracker.js` via `FitnessContext`):
  - Stored under `fitpulse` in `localStorage` and reloaded on startup.
  - Each record is a row: `{ id, Date, type, ...metric fields, Notes }`.
  - Field definitions live in `fields` and dropdown choices live in `options` inside `src/assets/data.js`.
  - Legacy `demo: true` entries are automatically ignored.

---

## Design System

- **App tokens** (`src/index.css`): Light (`--bg: #faf9fc`, `--paper: #ffffff`) and dark (`.dark` — `--bg: #1e1d2b`, `--paper: #13121c`) palettes with purple accents (`#7c3aed`, `#a855f7`, `#d946ef`).
- **Landing tokens** (`src/landing.css`): Scoped under `.lp` with `--lp-purple: #a855f7`, `--lp-violet: #7c3aed`, `--lp-ink: #17141b`, `--lp-muted: #5c5872`, and `--lp-bg: #f6f4fb`.
- **Typography**: `Poppins` (Google Fonts) with tabular numerals for metrics and timers.
- **Responsive breakpoints**: Tuned across desktop, tablet, and mobile (`1024px`, `820px`, `760px`, `600px`, `520px`).

---

## Notes & Constraints

- FitPulse is a client-only application with no backend server; clearing browser storage will remove saved accounts and logs.
- Exercise artwork in `src/assets/exercises/` is high-resolution (~60 MB total), so the Exercise Library loads images incrementally on scroll.

---

## License

ISC
