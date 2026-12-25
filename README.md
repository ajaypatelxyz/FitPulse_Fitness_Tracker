# FitPulse

FitPulse is a modular, single-page fitness tracking application built with React and Vite. It lets you log and review workouts, activity, meals, water, sleep, body measurements, goals, reminders, and more — with a polished, professional UI and a client-side PDF report export. All data is stored privately in your browser via `localStorage`; nothing is sent to a server.

---

## Features

### Core tracking
- **Dashboard (Home)** — Bento-grid landing page with a purple gradient hero banner, a circular goal ring for active minutes, animated stat cards (steps, calories, water, sleep) with delta chips, a 12x2 wave grid for water tracking, a "Quick log" panel, and a floating action button for logging workouts.
- **Workouts** — Log exercises with sets, reps, weight, minutes, calories, and notes. Recent entries are listed with an FAB to add new ones.
- **Workout Timer** — Circular SVG progress ring with purple gradient, duration presets (Stopwatch, 1, 3, 5, 10, 20 min), and a recent-sessions list linked to workout logs.
- **Exercise Library** — Browse exercises from `assets/data.js` with images, category/equipment/difficulty filters, search, and incremental (5-at-a-time) image loading for performance.
- **Activity Tracker** — Log steps, distance, minutes, and calories.
- **Water Tracker** — Quick-add chips (2-up grid on mobile) with custom entry, daily goal ring, and a wave-grid visualization.
- **Sleep Tracker** — Bedtime / wake-up inputs, quality rating, and a 2x2 stat grid on mobile.
- **Nutrition (Meals)** — Log meals by type (Breakfast, Lunch, Dinner, Snack) with calories, protein, carbs, fat, and fibre.
- **Measurements (Body)** — Track weight, waist, chest, arm, and height.
- **Planner** — Schedule future workouts with time, duration, and status (Scheduled / Completed / Rest).
- **Goals** — Set goals with metric, target, and deadline; hero summary tiles in a 2x2 grid on mobile.
- **Awards (Achievements)** — Badge/achievement tracking driven by workout, step, water, and streak milestones.
- **Reminders** — Category tiles and timed reminders that trigger in-app toasts.
- **Calculators** — BMI and related fitness calculators.
- **Progress (Analytics)** — Charts summarizing trends over a selectable range (default 7 days).

### History / Daily Log
- **History (Daily Log)** — Pick any past date (with prev/next navigation and a date picker) to review everything logged that day.
  - Per-day summary tiles (Workouts, Active time, Calories, Steps, Distance, Water, Sleep).
  - Grouped sections per activity type (Workouts, Activity, Water, Sleep, Meals, Measurements, Planner, Goals, Reminders) with detail chips.
  - Light themed hero, emoji badges, and 2-up (half-width) entry cards that stack to a single column on mobile.
  - Empty state ("No work logged") when the selected date has no records.
  - **Download PDF** — Generates a professional A4 report matching the app's design (purple gradient header band, logo mark, colored summary cards, clean tables, and a page-count footer). PDF libraries are lazy-loaded only when exporting.

### Account & app
- **Profile** — Name, age, height, weight, experience, interests, and theme preference.
- **Settings** — Theme (Light / Dark / System) and data management (clear records).
- **Global dark mode** — Fully themed light and dark palettes.
- **Daily reset** — Tracking metrics (running, sleep, water, steps) reset to 0 at the start of each new day; past entries remain in history and analytics.
- **Legacy cleanup** — Old `demo: true` sample data is automatically detected and discarded on load.

---

## Tech Stack

| Area | Technology |
| --- | --- |
| Framework | React 19 |
| Build tool | Vite 8 |
| Icons | lucide-react |
| PDF export | jsPDF 4 + jspdf-autotable 5 (lazy-loaded) |
| Styling | Plain CSS with custom properties in `src/index.css` |
| State | React Context (`FitnessContext` + `useTracker` hook) |
| Persistence | Browser `localStorage` |

---

## Project Structure

```
FitPulse-Modular/
├─ index.html
├─ package.json
├─ package-lock.json
└─ src/
   ├─ main.jsx                     # App entry
   ├─ App.jsx                      # Layout, routing map, toast, entry form
   ├─ index.css                    # All styling + theme tokens + dark mode
   ├─ assets/
   │  ├─ data.js                   # Nav pages, field defs, options, exercises, helpers
   │  └─ exercises/                # Exercise images (mapped in ExerciseArtwork.jsx)
   ├─ context/
   │  └─ FitnessContext.jsx        # Provides tracker state to the tree
   ├─ hooks/
   │  └─ useTracker.js             # Central state + localStorage + helpers
   ├─ components/
   │  ├─ Sidebar.jsx               # Navigation drawer (desktop rail + mobile drawer)
   │  ├─ Navbar.jsx                # Two-row header (brand + hamburger / date + greeting)
   │  ├─ NavButton.jsx             # Sidebar item with custom portal tooltip
   │  ├─ EntryForm.jsx             # Shared add/edit modal
   │  ├─ EntryList.jsx             # Shared list renderer
   │  ├─ LogPage.jsx               # Generic log page shell
   │  ├─ StatCard.jsx              # Reusable stat tile
   │  ├─ ProgressChart.jsx         # Chart component
   │  └─ ExerciseArtwork.jsx       # Maps exercise names -> images
   └─ pages/
      ├─ Dashboard.jsx             # Home
      ├─ Analytics.jsx             # Progress
      ├─ DayHistory.jsx            # History / Daily Log + PDF export
      ├─ Workouts.jsx
      ├─ WorkoutTimer.jsx          # Timer
      ├─ ExerciseLibrary.jsx       # Exercises
      ├─ Planner.jsx
      ├─ Nutrition.jsx             # Meals
      ├─ WaterTracker.jsx          # Water
      ├─ ActivityTracker.jsx       # Activity
      ├─ SleepTracker.jsx          # Sleep
      ├─ Measurements.jsx          # Body
      ├─ Goals.jsx
      ├─ Achievements.jsx          # Awards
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
# or, for a clean lockfile-based install:
npm ci
```

### Run in development
```bash
npm run dev
```
Then open the printed URL (default http://localhost:5173/).

### Build for production
```bash
npm run build
```
Output is written to `dist/`.

---

## Available Scripts

| Script | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server with HMR |
| `npm run build` | Create an optimized production bundle in `dist/` |

---

## Navigation

Navigation is driven by the `pages` map in `src/assets/data.js` (order = sidebar order) and the `routes` map in `src/App.jsx` (page name = component).

Sidebar order:
`Home · Progress · Workouts · Planner · Exercises · Timer · Meals · Water · Activity · Sleep · Body · Goals · Awards · Calculators · Reminders · Profile · History · Settings`

- Desktop: a fixed icon rail with custom tooltips (rendered via portal, 320ms delay, high-contrast, hover only — suppressed on touch devices).
- Mobile: a hidden slide-in hamburger drawer; the active item is highlighted in purple and the brand logo ("F.") stays visible in the top bar.

---

## Data & Persistence

- State lives in `src/hooks/useTracker.js`, exposed to the whole tree through `FitnessContext` (`useFitness()`).
- The tracker object exposes: `d, set, p, edit, E, q, Q, days, D, day, Y, now, start, S, elapsed, A, limit, L, notice, B, calc, C, patch, rows, list, add, save, nav, sec, sum, plans, dark`.
- Each record is a row: `{ id, Date, type, ...metric fields, Notes }`.
- Data is persisted to `localStorage` under the key `fitpulse` on every change and reloaded on start. Entries with `demo: true` (legacy sample data) are ignored.
- Field definitions per record type live in the `fields` map; selectable option sets live in the `options` map (both in `src/assets/data.js`).

---

## Design System

- Theme tokens and all component styles live in `src/index.css`.
- Base tokens include `--bg: #faf9fc` / `--paper: #ffffff` (light) and `--bg: #1e1d2b` / `--paper: #13121c` (dark, applied via the `.dark` class).
- Accent purple: `#7126ff` / `#8247ff`.
- Consistent large border radii (24–28px), bento-grid layouts, and card lift effects.
- Emojis are used as badge icons in the History page; lucide icons elsewhere.
- Stat/time values use tabular numerals for readability.
- Responsive breakpoints tune layouts at 1080px, 900px, 760px, and 600px; hero sections stack vertically and stat grids become 2x2 on small screens.

---

## PDF Export

The History page's **Download PDF** button builds an A4 report client-side:

1. `jsPDF` and `jspdf-autotable` are dynamically imported only when the user exports (keeping the main bundle small).
2. The report includes a purple gradient header band (drawn with stepped rectangle fills), a logo mark, the date and user, colored summary cards, per-category tables (purple header, alternating rows), and a footer with the page count.
3. The file is saved as `FitPulse-<YYYY-MM-DD>.pdf`.

---

## Notes & Constraints

- This is a client-only app: there is no backend and no authentication; all data stays in the current browser.
- Clearing browser storage will erase your logs.
- Exercise images are large (~60 MB total in `src/assets/exercises/`), so the Exercise Library loads images incrementally on scroll.

---

## License

ISC
