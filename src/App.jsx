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
import Landing from "./pages/Landing";
import { AuthProvider, useAuth } from "./context/AuthContext";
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
  const { p, d, dark, nav, notice, patch } = useFitness();
  const { user } = useAuth();
  const [menu, setMenu] = useState(false);
  const Page = routes[p];
  useEffect(() => setMenu(false), [p]);
  // keep the signed-in user's name in sync with the tracker
  useEffect(() => {
    if (user && d.Name !== user.name) patch({ Name: user.name });
  }, [user]);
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
function Root() {
  const { user } = useAuth();
  if (!user) return <Landing />;
  return (
    <FitnessProvider>
      <Layout />
    </FitnessProvider>
  );
}
export default function App() {
  return (
    <AuthProvider>
      <Root />
    </AuthProvider>
  );
}
