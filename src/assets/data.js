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
  /* ── Original 8 ── */
  "Yoga Stretch|Full body|Mat|Easy|Move slowly through comfortable stretches.",
  "HIIT Express|Cardio|None|Advanced|Alternate short bursts of movement with recovery.",
  "Squat|Legs|None|Easy|Sit hips back, bend knees and stand tall.",
  "Push-up|Chest|None|Medium|Keep your body straight as you lower and press up.",
  "Curl|Arms|Dumbbells|Easy|Keep elbows close and curl toward shoulders.",
  "Plank|Core|Mat|Medium|Balance on forearms and toes with a straight back.",
  "Running|Cardio|None|Medium|Use relaxed shoulders and even strides.",
  "Row|Back|Dumbbells|Medium|Hinge at hips and pull elbows back.",

  /* ── Strength ── */
  "Deadlift|Back|Barbell|Advanced|Keep your back flat and drive through your heels.",
  "Bench Press|Chest|Barbell|Medium|Lower the bar to your chest, then press up explosively.",
  "Overhead Press|Shoulders|Barbell|Medium|Press the bar straight overhead, keeping your core tight.",
  "Lunge|Legs|None|Easy|Step forward and lower your back knee toward the floor.",
  "Tricep Dip|Arms|Bench|Easy|Lower your body by bending elbows, then press back up.",
  "Lat Pulldown|Back|Cable Machine|Medium|Pull the bar to your upper chest, squeezing your lats.",
  "Leg Press|Legs|Leg Press Machine|Medium|Push the platform away with both feet evenly.",
  "Cable Fly|Chest|Cable Machine|Medium|Keep a slight bend in the elbows and squeeze at the top.",
  "Incline Dumbbell Press|Chest|Dumbbells|Medium|Press dumbbells up from an inclined bench.",
  "Bulgarian Split Squat|Legs|Bench|Advanced|Rear foot elevated, sink straight down on front leg.",
  "Romanian Deadlift|Hamstrings|Barbell|Medium|Hinge at hips, keep the bar close to your legs.",
  "Hip Thrust|Glutes|Barbell|Easy|Drive hips up with upper back on a bench.",
  "Face Pull|Shoulders|Cable Machine|Easy|Pull the rope to your face, elbows flared high.",
  "Skull Crusher|Arms|Barbell|Medium|Lower the bar toward your forehead, extend to press up.",

  /* ── Cardio ── */
  "Jump Rope|Cardio|Jump Rope|Easy|Keep elbows in and use wrist rotation to swing the rope.",
  "Cycling|Cardio|Bike|Easy|Maintain a steady cadence and keep your back upright.",
  "Swimming|Full body|Pool|Medium|Use a smooth stroke and breathe rhythmically.",
  "Rowing Machine|Cardio|Rowing Machine|Medium|Drive with legs first, then lean back and pull.",
  "Stair Climber|Cardio|Stair Climber|Medium|Engage your glutes fully with each step.",
  "Box Jump|Legs|Plyo Box|Advanced|Land softly with knees bent, absorbing the impact.",
  "Burpee|Full body|None|Advanced|Combine a squat, jump back to plank, push-up, then jump up.",
  "Mountain Climber|Core|None|Medium|Drive knees alternately to your chest in a plank position.",
  "Battle Ropes|Cardio|Battle Ropes|Medium|Alternate powerful waves to keep constant tension.",
  "Sprint Intervals|Cardio|None|Advanced|Go all-out for 20 seconds, rest 40, repeat 8 times.",

  /* ── Core ── */
  "Crunch|Core|Mat|Easy|Curl your shoulders toward your knees, keeping lower back down.",
  "Leg Raise|Core|Mat|Medium|Keep legs straight as you raise and lower them slowly.",
  "Russian Twist|Core|Mat|Medium|Rotate your torso side to side, keeping your feet elevated.",
  "Ab Wheel Rollout|Core|Ab Wheel|Advanced|Roll out slowly, then pull back using your core.",
  "Hollow Hold|Core|Mat|Medium|Flatten your lower back into the floor while extending arms and legs.",
  "Bicycle Crunch|Core|Mat|Easy|Alternate elbow to opposite knee in a pedalling motion.",
  "Side Plank|Core|Mat|Medium|Hold your body in a straight line on one forearm and foot.",
  "Dragon Flag|Core|Bench|Advanced|Keep your body rigid as you lower and raise on your upper back.",

  /* ── Flexibility & Recovery ── */
  "Foam Rolling|Full body|Foam Roller|Easy|Apply steady pressure, pausing on tender spots.",
  "Hip Flexor Stretch|Hips|Mat|Easy|Kneel on one knee and gently shift weight forward.",
  "Pigeon Pose|Hips|Mat|Easy|Hold the hip-opening stretch for 60 seconds each side.",
  "Child's Pose|Full body|Mat|Easy|Sit back on your heels, arms stretched forward on the mat.",
  "Downward Dog|Full body|Mat|Easy|Form an inverted V-shape, pressing heels toward the floor.",
  "Cat-Cow Stretch|Spine|Mat|Easy|Alternate arching and rounding your back on each breath.",
  "Seated Hamstring Stretch|Hamstrings|Mat|Easy|Hinge forward from your hips toward straight legs.",
  "Thoracic Rotation|Back|Mat|Easy|Rotate your upper back while keeping your hips still.",

  /* ── Balance & Functional ── */
  "Single-Leg Deadlift|Balance|Dumbbells|Medium|Hinge on one leg, keeping back flat and hips square.",
  "Bosu Ball Squat|Balance|Bosu Ball|Medium|Perform a squat on the unstable bosu dome side up.",
  "Turkish Get-Up|Full body|Kettlebell|Advanced|Move through each step slowly under full control.",
  "Kettlebell Swing|Full body|Kettlebell|Medium|Drive the swing with your hips, not your arms.",
  "Bear Crawl|Full body|None|Medium|Move opposite hand and foot together, keeping hips low.",
  "Farmers Walk|Full body|Dumbbells|Easy|Hold heavy weights at your sides and walk tall.",
  "Wall Sit|Legs|None|Easy|Hold a seated position against the wall for time.",
  "Broad Jump|Legs|None|Medium|Swing arms back, then explode forward for maximum distance.",
];
const foods = {
  Banana: [89, 1, 23, 0.3, 2.6],
  Rice: [130, 2.7, 28, 0.3, 0.4],
  Oats: [389, 17, 66, 7, 11],
  Egg: [155, 13, 1, 11, 0],
};
export { pages, fields, options, date, today, blank, demo, exercises, foods };
