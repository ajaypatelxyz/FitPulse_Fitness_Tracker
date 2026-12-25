import React, { useEffect, useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { FitnessProvider, useFitness } from "./context/FitnessContext";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import Planner from "./pages/Planner";
import Nutrition from "./pages/Nutrition";
import WaterTracker from "./pages/WaterTracker";
import Workouts from "./pages/Workouts";
import WorkoutTimer from "./pages/WorkoutTimer";
import ExerciseLibrary from "./pages/ExerciseLibrary";
import Analytics from "./pages/Analytics";
import DayHistory from "./pages/DayHistory";
import Achievements from "./pages/Achievements";
import Calculators from "./pages/Calculators";
import Settings from "./pages/Settings";
import SleepTracker from "./pages/SleepTracker";
import Measurements from "./pages/Measurements";
import ActivityTracker from "./pages/ActivityTracker";
import Goals from "./pages/Goals";
import Reminders from "./pages/Reminders";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import EntryForm from "./components/EntryForm";
const routes = {
  Home: Dashboard,
  Profile: Profile,
  Planner: Planner,
  Meals: Nutrition,
  Water: WaterTracker,
  Workouts: Workouts,
  Timer: WorkoutTimer,
  Exercises: ExerciseLibrary,
  Progress: Analytics,
  History: DayHistory,
  Awards: Achievements,
  Calculators: Calculators,
  Settings: Settings,
  Sleep: SleepTracker,
  Body: Measurements,
  Activity: ActivityTracker,
  Goals: Goals,
  Reminders: Reminders,
};
function Layout() {
  const { p, d, dark, nav, notice } = useFitness();
  const [menu, setMenu] = useState(false);
  const Page = routes[p];
  useEffect(() => setMenu(false), [p]);
  return (
    <main className={dark ? "dark" : ""}>
      <Sidebar open={menu} />
      <div
        className={"nav-backdrop" + (menu ? " show" : "")}
        onClick={() => setMenu(false)}
      />
      <section>
        <Navbar onMenu={() => setMenu(true)} />{" "}
        <div key={p} className="enter">
          <Page />{" "}
        </div>
        <footer>
          Saved on this browser ·{" "}
          <button onClick={() => nav("Settings")}>Manage data</button>
        </footer>
      </section>
      <EntryForm />{" "}
      {notice && (
        <output className="toast-box" role="status" aria-live="polite">
          <CheckCircle2 />
          <span>{notice}</span>
        </output>
      )}
    </main>
  );
}
export default function App() {
  return (
    <FitnessProvider>
      <Layout />
    </FitnessProvider>
  );
}
