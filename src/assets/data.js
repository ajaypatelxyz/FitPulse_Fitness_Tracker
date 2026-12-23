import {
  House,
  ChartColumn,
  CalendarDays,
  Dumbbell,
  Apple,
  Droplet,
  Moon,
  Target,
  Settings,
  Bell,
  Sun,
  Plus,
  Timer,
  BookOpen,
  Calculator,
  User,
  Footprints,
  Scale,
  Trophy,
  Flame,
  Clock,
  Activity,
  Trash,
  Pen,
  Heart,
  X,
} from "lucide-react";
const pages = {
  Home: House,
  Progress: ChartColumn,
  Workouts: Dumbbell,
  Planner: CalendarDays,
  Exercises: BookOpen,
  Timer,
  Meals: Apple,
  Water: Droplet,
  Activity: Footprints,
  Sleep: Moon,
  Body: Scale,
  Goals: Target,
  Awards: Trophy,
  Calculators: Calculator,
  Reminders: Bell,
  Profile: User,
  Settings,
};
const fields = {
  Workouts: "Exercise Minutes Sets Reps Kg Kcal Notes",
  Planner: "Exercise Time Minutes Status",
  Meals: "Meal Food Kcal Protein Carbs Fat Fibre",
  Water: "Ml",
  Activity: "Steps Km Minutes Kcal",
  Sleep: "Bedtime Wake Quality",
  Body: "Kg Waist Chest Arm Height",
  Goals: "Goal Metric Target Deadline",
  Reminders: "Message Time",
  Profile: "Name Age Height Kg Experience Interests Steps Ml Minutes Theme",
};
const options = {
  Theme: ["Light", "Dark", "System"],
  Metric: ["Steps", "Minutes", "Ml", "Workouts", "Km"],
  Status: ["Scheduled", "Completed", "Rest"],
  Meal: ["Breakfast", "Lunch", "Dinner", "Snack"],
  Quality: ["Good", "Fair", "Poor"],
};
const date = (n = 0) => {
  let d = new Date();
  d.setDate(d.getDate() + n);
  return [
    d.getFullYear(),
    String(d.getMonth() + 1).padStart(2, "0"),
    String(d.getDate()).padStart(2, "0"),
  ].join("-");
};
const today = date(),
  blank = {
    Name: "Ajay",
    Steps: 10000,
    Ml: 2500,
    Minutes: 60,
    Theme: "Light",
    rows: [],
    fav: [],
  };
const demo = {
  ...blank,
  demo: true,
  rows: [
    ...[74.5, 73.4, 72.9, 72.4, 72.2, 71.4].map((Kg, i) => ({
      Kg,
      type: "Body",
      Date: date((i - 5) * 30),
    })),
    ...[
      30, 50, 45, 42, 38, 26, 45, 30, 25, 28, 30, 20, 32, 25, 34, 35, 32, 22,
      40, 35, 30, 22, 30,
    ].map((Minutes, i) => ({
      Minutes,
      type: "Workouts",
      Exercise: i % 2 ? "Yoga Stretch" : "HIIT Express",
      Date: date(-i - Math.floor(i / 5) * 2),
      Kcal: Minutes * 4,
    })),
    { type: "Activity", Steps: 8450, Minutes: 115, Kcal: 400, Date: today },
    { type: "Water", Ml: 1800, Date: today },
    {
      type: "Planner",
      Exercise: "Yoga Stretch",
      Minutes: 30,
      Date: today,
      Status: "Scheduled",
    },
    {
      type: "Planner",
      Exercise: "HIIT Express",
      Minutes: 20,
      Date: today,
      Status: "Scheduled",
    },
  ].map((r, i) => ({ ...r, id: i + 1 })),
};
const exercises = [
  "Yoga Stretch|Full body|Mat|Easy|Move slowly through comfortable stretches.",
  "HIIT Express|Cardio|None|Advanced|Alternate short bursts of movement with recovery.",
  "Squat|Legs|None|Easy|Sit hips back, bend knees and stand tall.",
  "Push-up|Chest|None|Medium|Keep your body straight as you lower and press up.",
  "Curl|Arms|Dumbbells|Easy|Keep elbows close and curl toward shoulders.",
  "Plank|Core|Mat|Medium|Balance on forearms and toes with a straight back.",
  "Running|Cardio|None|Medium|Use relaxed shoulders and even strides.",
  "Row|Back|Dumbbells|Medium|Hinge at hips and pull elbows back.",
];
const foods = {
  Banana: [89, 1, 23, 0.3, 2.6],
  Rice: [130, 2.7, 28, 0.3, 0.4],
  Oats: [389, 17, 66, 7, 11],
  Egg: [155, 13, 1, 11, 0],
};
export { pages, fields, options, date, today, blank, demo, exercises, foods };
