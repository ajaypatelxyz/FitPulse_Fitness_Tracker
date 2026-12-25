import React from "react";
import yogaImg            from "../assets/exercises/yoga-stretch.jpg";
import hiitImg            from "../assets/exercises/hiit-express.jpg";
import curlImg            from "../assets/exercises/curl.jpg";
import plankImg           from "../assets/exercises/plank.jpg";
import rowImg             from "../assets/exercises/row.jpg";
import deadliftImg        from "../assets/exercises/deadlift.png";
import squatImg           from "../assets/exercises/Squat.png";
import pushupImg          from "../assets/exercises/Push-up.png";
import runningImg         from "../assets/exercises/Running.png";
import benchPressImg      from "../assets/exercises/Bench Press Illustration.png";
import overheadPressImg   from "../assets/exercises/Overhead Press Achievement.png";
import lungeImg           from "../assets/exercises/Lunge.png";
import tricepDipImg       from "../assets/exercises/Tricep Dip.png";
import latPulldownImg     from "../assets/exercises/Lat Pulldown.png";
import legPressImg        from "../assets/exercises/Leg Press.png";
import cableFlyImg        from "../assets/exercises/Cable Fly.png";
import inclinePressImg    from "../assets/exercises/Incline Dumbell Press.png";
import bulgarianImg       from "../assets/exercises/Bulgarian Split Squat.png";
import romanianDeadliftImg from "../assets/exercises/Romanian DeadLift.png";
import hipThrustImg       from "../assets/exercises/Hip Thrust.png";
import facePullImg        from "../assets/exercises/Face Pull.png";
import skullCrusherImg    from "../assets/exercises/Skull Crusher.png";
import jumpRopeImg        from "../assets/exercises/Jump Rope Cartoon Illustration.png";
import cyclingImg         from "../assets/exercises/Cycling.png";
import swimmingImg        from "../assets/exercises/Swimming.png";
import rowingMachineImg   from "../assets/exercises/Rowing Machine.png";
import stairClimberImg    from "../assets/exercises/Stair Climber.png";
import boxJumpImg         from "../assets/exercises/Box Jump.png";
import burpeeImg          from "../assets/exercises/Burpee.png";
import mountainClimberImg from "../assets/exercises/Mountain Climber.png";
import battleRopesImg     from "../assets/exercises/Battle Ropes.png";
import sprintIntervalsImg from "../assets/exercises/Sprint Intervals.png";
import crunchImg          from "../assets/exercises/Crunch.png";
import legRaiseImg        from "../assets/exercises/Leg Raise.png";
import russianTwistImg    from "../assets/exercises/Russian Twist.png";
import abWheelImg         from "../assets/exercises/Ab Wheel Rollout.png";
import hollowHoldImg      from "../assets/exercises/Hollow Hold.png";
import bicycleCrunchImg   from "../assets/exercises/Bicycle Crunch.png";
import sidePlankImg       from "../assets/exercises/Side Plank.png";
import dragonFlagImg      from "../assets/exercises/Dragon Flag.png";
import foamRollingImg     from "../assets/exercises/Foam Rolling.png";
import hipFlexorImg       from "../assets/exercises/Hip Flexor Stretch.png";
import pigeonPoseImg      from "../assets/exercises/Pigeon Pose.png";
import childsPoseImg      from "../assets/exercises/Child's Pose.png";
import downwardDogImg     from "../assets/exercises/Downward Dog.png";
import catCowImg          from "../assets/exercises/Cat-Cow Stretch.png";
import seatedHamstringImg from "../assets/exercises/Seated Hamstring Stretch.png";
import thoracicRotationImg from "../assets/exercises/Thoracic Rotation.png";
import singleLegDeadliftImg from "../assets/exercises/Single-Leg Deadlift.png";
import bosuSquatImg       from "../assets/exercises/Bosu Ball Squat.png";
import turkishGetUpImg    from "../assets/exercises/Turkish Get-Up.png";
import kettlebellSwingImg from "../assets/exercises/Kettlebell Swing.png";
import bearCrawlImg       from "../assets/exercises/Bear Crawl.png";
import farmersWalkImg     from "../assets/exercises/Farmers Walk.png";
import wallSitImg         from "../assets/exercises/Wall Sit.png";
import broadJumpImg       from "../assets/exercises/Broad Jump.png";

const generatedImages = {
  "Yoga Stretch": yogaImg,
  "HIIT Express": hiitImg,
  Curl:           curlImg,
  Plank:          plankImg,
  Row:            rowImg,
  Deadlift:       deadliftImg,
  Squat:          squatImg,
  "Push-up":      pushupImg,
  Running:        runningImg,
  "Bench Press":  benchPressImg,
  "Overhead Press": overheadPressImg,
  Lunge:          lungeImg,
  "Tricep Dip":   tricepDipImg,
  "Lat Pulldown": latPulldownImg,
  "Leg Press":    legPressImg,
  "Cable Fly":    cableFlyImg,
  "Incline Dumbbell Press": inclinePressImg,
  "Bulgarian Split Squat": bulgarianImg,
  "Romanian Deadlift": romanianDeadliftImg,
  "Hip Thrust":   hipThrustImg,
  "Face Pull":    facePullImg,
  "Skull Crusher": skullCrusherImg,
  "Jump Rope":    jumpRopeImg,
  Cycling:        cyclingImg,
  Swimming:       swimmingImg,
  "Rowing Machine": rowingMachineImg,
  "Stair Climber": stairClimberImg,
  "Box Jump":     boxJumpImg,
  Burpee:         burpeeImg,
  "Mountain Climber": mountainClimberImg,
  "Battle Ropes": battleRopesImg,
  "Sprint Intervals": sprintIntervalsImg,
  Crunch:         crunchImg,
  "Leg Raise":    legRaiseImg,
  "Russian Twist": russianTwistImg,
  "Ab Wheel Rollout": abWheelImg,
  "Hollow Hold":  hollowHoldImg,
  "Bicycle Crunch": bicycleCrunchImg,
  "Side Plank":   sidePlankImg,
  "Dragon Flag":  dragonFlagImg,
  "Foam Rolling": foamRollingImg,
  "Hip Flexor Stretch": hipFlexorImg,
  "Pigeon Pose":  pigeonPoseImg,
  "Child's Pose": childsPoseImg,
  "Downward Dog": downwardDogImg,
  "Cat-Cow Stretch": catCowImg,
  "Seated Hamstring Stretch": seatedHamstringImg,
  "Thoracic Rotation": thoracicRotationImg,
  "Single-Leg Deadlift": singleLegDeadliftImg,
  "Bosu Ball Squat": bosuSquatImg,
  "Turkish Get-Up": turkishGetUpImg,
  "Kettlebell Swing": kettlebellSwingImg,
  "Bear Crawl":   bearCrawlImg,
  "Farmers Walk": farmersWalkImg,
  "Wall Sit":     wallSitImg,
  "Broad Jump":   broadJumpImg,
};

const palettes = {
  /* ── Original 8 ── */
  "Yoga Stretch":           { bg: "#efedfb", bgDark: "#25203d", accent: "#7c3aed" },
  "HIIT Express":           { bg: "#e7fbbd", bgDark: "#1f2e1c", accent: "#65a30d" },
  Squat:                    { bg: "#fff1b8", bgDark: "#312816", accent: "#d97706" },
  "Push-up":                { bg: "#f7dbeb", bgDark: "#321f2e", accent: "#db2777" },
  Curl:                     { bg: "#dff3ff", bgDark: "#192938", accent: "#0284c7" },
  Plank:                    { bg: "#dcfce7", bgDark: "#192d22", accent: "#059669" },
  Running:                  { bg: "#ffe8d6", bgDark: "#322219", accent: "#ea580c" },
  Row:                      { bg: "#deddf1", bgDark: "#222139", accent: "#4f46e5" },

  /* ── Strength ── */
  Deadlift:                 { bg: "#fef2f2", bgDark: "#2a1010", accent: "#ef4444" },
  "Bench Press":            { bg: "#ffe8d6", bgDark: "#2a1a10", accent: "#f97316" },
  "Overhead Press":         { bg: "#e0f2fe", bgDark: "#0c1f2e", accent: "#0ea5e9" },
  Lunge:                    { bg: "#f0fdf4", bgDark: "#0a1f12", accent: "#22c55e" },
  "Tricep Dip":             { bg: "#fdf4ff", bgDark: "#2d1a35", accent: "#a855f7" },
  "Lat Pulldown":           { bg: "#eef2ff", bgDark: "#1a1f3a", accent: "#6366f1" },
  "Leg Press":              { bg: "#fef9c3", bgDark: "#2a2210", accent: "#eab308" },
  "Cable Fly":              { bg: "#fce7f3", bgDark: "#2a1020", accent: "#ec4899" },
  "Incline Dumbbell Press": { bg: "#fff7ed", bgDark: "#2a1a08", accent: "#fb923c" },
  "Bulgarian Split Squat":  { bg: "#f0fdfa", bgDark: "#0a2420", accent: "#14b8a6" },
  "Romanian Deadlift":      { bg: "#fef2f2", bgDark: "#2a0a0a", accent: "#dc2626" },
  "Hip Thrust":             { bg: "#fdf4ff", bgDark: "#2a1030", accent: "#c026d3" },
  "Face Pull":              { bg: "#ecfeff", bgDark: "#0a2228", accent: "#06b6d4" },
  "Skull Crusher":          { bg: "#fff1f2", bgDark: "#2a0a10", accent: "#f43f5e" },

  /* ── Cardio ── */
  "Jump Rope":              { bg: "#ecfdf5", bgDark: "#0a2010", accent: "#10b981" },
  Cycling:                  { bg: "#eff6ff", bgDark: "#0a1428", accent: "#3b82f6" },
  Swimming:                 { bg: "#e0f2fe", bgDark: "#091c2c", accent: "#0369a1" },
  "Rowing Machine":         { bg: "#eef2ff", bgDark: "#141828", accent: "#4f46e5" },
  "Stair Climber":          { bg: "#fff7ed", bgDark: "#201408", accent: "#d97706" },
  "Box Jump":               { bg: "#fce7f3", bgDark: "#280c1c", accent: "#db2777" },
  Burpee:                   { bg: "#fef2f2", bgDark: "#280808", accent: "#ef4444" },
  "Mountain Climber":       { bg: "#dcfce7", bgDark: "#0a200e", accent: "#16a34a" },
  "Battle Ropes":           { bg: "#fff7ed", bgDark: "#231408", accent: "#ea580c" },
  "Sprint Intervals":       { bg: "#fef9c3", bgDark: "#201e08", accent: "#ca8a04" },

  /* ── Core ── */
  Crunch:                   { bg: "#e0f2fe", bgDark: "#0a1c2c", accent: "#0284c7" },
  "Leg Raise":              { bg: "#f0fdf4", bgDark: "#0a1c10", accent: "#15803d" },
  "Russian Twist":          { bg: "#fdf4ff", bgDark: "#1e0e28", accent: "#9333ea" },
  "Ab Wheel Rollout":       { bg: "#fef2f2", bgDark: "#1e0808", accent: "#b91c1c" },
  "Hollow Hold":            { bg: "#ecfeff", bgDark: "#081c20", accent: "#0e7490" },
  "Bicycle Crunch":         { bg: "#fffbeb", bgDark: "#1c1808", accent: "#b45309" },
  "Side Plank":             { bg: "#f0fdfa", bgDark: "#081c18", accent: "#0f766e" },
  "Dragon Flag":            { bg: "#fef2f2", bgDark: "#200808", accent: "#dc2626" },

  /* ── Flexibility & Recovery ── */
  "Foam Rolling":           { bg: "#f5f3ff", bgDark: "#1a1428", accent: "#7c3aed" },
  "Hip Flexor Stretch":     { bg: "#ecfdf5", bgDark: "#081c10", accent: "#059669" },
  "Pigeon Pose":            { bg: "#fdf4ff", bgDark: "#1c1028", accent: "#a855f7" },
  "Child's Pose":           { bg: "#eef2ff", bgDark: "#10142a", accent: "#4f46e5" },
  "Downward Dog":           { bg: "#f0fdf4", bgDark: "#0a1c0e", accent: "#16a34a" },
  "Cat-Cow Stretch":        { bg: "#fffbeb", bgDark: "#1a1608", accent: "#d97706" },
  "Seated Hamstring Stretch":{ bg:"#e0f2fe", bgDark: "#091820", accent: "#0369a1" },
  "Thoracic Rotation":      { bg: "#fce7f3", bgDark: "#200c18", accent: "#be185d" },

  /* ── Balance & Functional ── */
  "Single-Leg Deadlift":    { bg: "#fef9c3", bgDark: "#1c1808", accent: "#a16207" },
  "Bosu Ball Squat":        { bg: "#ecfeff", bgDark: "#081820", accent: "#0891b2" },
  "Turkish Get-Up":         { bg: "#fef2f2", bgDark: "#200c0c", accent: "#dc2626" },
  "Kettlebell Swing":       { bg: "#fff7ed", bgDark: "#201208", accent: "#ea580c" },
  "Bear Crawl":             { bg: "#f0fdf4", bgDark: "#081808", accent: "#15803d" },
  "Farmers Walk":           { bg: "#eef2ff", bgDark: "#10142a", accent: "#4338ca" },
  "Wall Sit":               { bg: "#f5f3ff", bgDark: "#16122a", accent: "#6d28d9" },
  "Broad Jump":             { bg: "#fffbeb", bgDark: "#1c1808", accent: "#b45309" },
};

function YogaArt() {
  return (
    <g>
      <circle cx="110" cy="68" r="46" fill="#d9d1fa" opacity="0.55" />
      {/* Mat */}
      <rect x="34" y="138" width="152" height="10" rx="5" fill="#9b7bf7" />
      <ellipse cx="110" cy="148" rx="70" ry="4" fill="#6f47d6" opacity="0.18" />
      {/* Legs seated cross-legged / butterfly */}
      <path d="M90 128 C72 128 62 138 78 140 L108 139" fill="#312e81" />
      <path d="M130 128 C148 128 158 138 142 140 L112 139" fill="#4338ca" />
      {/* Torso side bend */}
      <path d="M96 128 C98 106 108 88 122 80 L132 90 C122 104 118 118 118 128 Z" fill="#7c3aed" />
      {/* Supporting arm */}
      <path d="M100 102 C88 112 78 124 72 136" stroke="#f7b99b" strokeWidth="9" strokeLinecap="round" fill="none" />
      {/* Overhead stretching arm */}
      <path d="M126 84 C138 66 126 42 100 36" stroke="#f7b99b" strokeWidth="9" strokeLinecap="round" fill="none" />
      {/* Head */}
      <circle cx="122" cy="66" r="13" fill="#f7b99b" />
      <path d="M110 64 C110 53 128 50 134 61 C134 61 124 57 110 64 Z" fill="#2d1e4a" />
      <circle cx="132" cy="52" r="5" fill="#2d1e4a" />
      <path d="M118 69 Q121 72 124 69" stroke="#2d1e4a" strokeWidth="1.6" strokeLinecap="round" fill="none" />
      {/* Sparkles */}
      <circle cx="62" cy="56" r="3" fill="#a78bfa" />
      <circle cx="164" cy="62" r="2.5" fill="#f472b6" />
      <path d="M158 40 l2.5 5 5 2.5 -5 2.5 -2.5 5 -2.5 -5 -5 -2.5 5 -2.5z" fill="#7c3aed" opacity="0.55" />
    </g>
  );
}

function HiitArt() {
  return (
    <g>
      <circle cx="110" cy="76" r="46" fill="#d2f28f" opacity="0.6" />
      {/* Ground shadow */}
      <ellipse cx="110" cy="144" rx="34" ry="5" fill="#4d7c0f" opacity="0.2" />
      {/* Motion arcs */}
      <path d="M52 72 Q46 50 62 34" stroke="#65a30d" strokeWidth="2.5" strokeDasharray="4 4" strokeLinecap="round" fill="none" opacity="0.7" />
      <path d="M168 72 Q174 50 158 34" stroke="#65a30d" strokeWidth="2.5" strokeDasharray="4 4" strokeLinecap="round" fill="none" opacity="0.7" />
      {/* Legs jumping wide */}
      <path d="M102 98 L76 130 L68 134" stroke="#1f2937" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d="M118 98 L144 130 L152 134" stroke="#1f2937" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      {/* Sneakers */}
      <ellipse cx="66" cy="135" rx="9" ry="5" fill="#7c3aed" />
      <ellipse cx="154" cy="135" rx="9" ry="5" fill="#7c3aed" />
      {/* Raised arms */}
      <path d="M98 68 L64 40" stroke="#f7b99b" strokeWidth="9" strokeLinecap="round" />
      <path d="M122 68 L156 40" stroke="#f7b99b" strokeWidth="9" strokeLinecap="round" />
      {/* Torso */}
      <rect x="96" y="64" width="28" height="38" rx="12" fill="#7c3aed" />
      <rect x="96" y="88" width="28" height="14" rx="6" fill="#1f2937" />
      {/* Head */}
      <circle cx="110" cy="46" r="13" fill="#f7b99b" />
      <path d="M97 44 C98 31 122 31 123 44 C118 39 102 39 97 44 Z" fill="#1f2937" />
      <circle cx="106" cy="46" r="1.4" fill="#1f2937" />
      <circle cx="114" cy="46" r="1.4" fill="#1f2937" />
      <path d="M106 52 Q110 55 114 52" stroke="#1f2937" strokeWidth="1.6" strokeLinecap="round" fill="none" />
      {/* Energy sparks */}
      <path d="M110 18 L110 26 M96 22 L100 28 M124 22 L120 28" stroke="#65a30d" strokeWidth="2.5" strokeLinecap="round" />
    </g>
  );
}

function SquatArt() {
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* Ground shadow */}
      <ellipse cx="110" cy="147" rx="46" ry="5.5" fill="#d9c27a" opacity="0.55" />

      {/* Back arm (reaching forward for balance) */}
      <path
        d="M114 68 C130 69 144 68 156 66 C160 65.5 162 67 161 69 C160 71 157 72 154 72 C142 74 128 75 113 75 Z"
        fill="#f1b493"
        stroke="#2f2440"
        strokeWidth="1.9"
      />
      {/* Back hand fingers */}
      <path
        d="M156 66 C161 64 166 65 165 68 C164 70 158 72 154 71"
        fill="#f1b493"
        stroke="#2f2440"
        strokeWidth="1.7"
      />

      {/* Back leg */}
      <path
        d="M89 96 C103 95 118 98 128 103 C131 105 131 109 129 115 L124 137 L113 136 L116 112 C104 109 92 108 86 105 Z"
        fill="#273248"
        stroke="#2f2440"
        strokeWidth="1.9"
      />
      {/* Back sock & shoe */}
      <path d="M114 132 L125 133 L124 140 L114 139 Z" fill="#f3f4f6" stroke="#2f2440" strokeWidth="1.6" />
      <path
        d="M112 138 L128 139 C134 140 137 142 136 146 L111 146 C109 144 110 140 112 138 Z"
        fill="#0d9488"
        stroke="#2f2440"
        strokeWidth="1.8"
      />
      <path d="M111 144 L136 144" stroke="#ffffff" strokeWidth="2.1" />

      {/* Front leg (thigh + calf) */}
      <path
        d="M80 94 C98 92 117 97 126 104 C130 107 130 112 127 119 L121 138 L108 137 L112 114 C98 112 85 110 78 104 C74 101 75 95 80 94 Z"
        fill="#334155"
        stroke="#2f2440"
        strokeWidth="2"
      />
      {/* Shorts fold highlight */}
      <path d="M84 99 C96 99 109 102 119 107" stroke="#475569" strokeWidth="1.8" fill="none" />
      {/* Front sock & sneaker */}
      <path d="M109 133 L121 134 L120 140 L108 139 Z" fill="#ffffff" stroke="#2f2440" strokeWidth="1.7" />
      <path
        d="M107 139 L124 139 C132 140 136 143 135 147 L106 147 C104 145 105 141 107 139 Z"
        fill="#14b8a6"
        stroke="#2f2440"
        strokeWidth="1.9"
      />
      <path d="M106 145 L135 145" stroke="#ffffff" strokeWidth="2.2" />
      <path d="M118 140 L122 142 M122 140 L126 142" stroke="#ffffff" strokeWidth="1.4" />

      {/* Torso (purple athletic tee, hinged forward) */}
      <path
        d="M93 58 C101 56 112 58 118 64 L104 99 C95 101 84 100 77 95 L88 64 C89 61 91 59 93 58 Z"
        fill="#8b5cf6"
        stroke="#2f2440"
        strokeWidth="2"
      />
      {/* Shirt shadow side */}
      <path
        d="M92 60 L82 95 C80 95 78 95 77 95 L88 64 Z"
        fill="#7c3aed"
        opacity="0.7"
      />
      {/* Neckline */}
      <path d="M97 58 C102 64 109 64 113 60" stroke="#2f2440" strokeWidth="1.8" fill="none" />
      {/* Shirt crease */}
      <path d="M89 80 Q97 82 104 79" stroke="#6d28d9" strokeWidth="1.4" fill="none" opacity="0.6" />

      {/* Neck */}
      <path
        d="M102 52 L100 59 C104 62 110 62 113 59 L111 52 Z"
        fill="#f7c4a5"
        stroke="#2f2440"
        strokeWidth="1.8"
      />

      {/* Head */}
      <circle cx="110" cy="41" r="14.5" fill="#fbd0b6" stroke="#2f2440" strokeWidth="2" />
      {/* Soft cheek blush */}
      <ellipse cx="114" cy="45" rx="3.2" ry="1.8" fill="#f49d9d" opacity="0.45" />
      {/* Ear */}
      <path
        d="M96.5 40 C93.5 40 93.5 46 97 46"
        fill="#fbd0b6"
        stroke="#2f2440"
        strokeWidth="1.8"
      />
      {/* Hair (clean dark styled hair + ponytail) */}
      <path
        d="M95 40 C92 27 104 20 116 24 C123 26 126 32 124 37 C120 33 113 31 106 33 C103 34 100 38 99 42 Z"
        fill="#3a2f4d"
        stroke="#2f2440"
        strokeWidth="2"
      />
      {/* Hair highlight */}
      <path d="M102 27 Q110 24 117 28" stroke="#5b4d73" strokeWidth="2" fill="none" opacity="0.7" />
      {/* Hair tie / ponytail */}
      <path
        d="M95 36 C86 35 81 42 84 50 C88 47 91 45 96 42 Z"
        fill="#3a2f4d"
        stroke="#2f2440"
        strokeWidth="1.9"
      />
      <circle cx="94" cy="39" r="2.6" fill="#7c3aed" stroke="#2f2440" strokeWidth="1.3" />
      {/* Facial features */}
      <path d="M113 36 Q117 34.5 120 36" stroke="#2f2440" strokeWidth="1.6" fill="none" />
      <circle cx="117" cy="40.5" r="1.6" fill="#2f2440" />
      <path d="M121 43 L122.5 45 L120.5 45.5" stroke="#c98d70" strokeWidth="1.4" fill="none" />
      <path d="M114 48.5 Q118 51.5 121.5 48.5" stroke="#2f2440" strokeWidth="1.6" fill="none" />

      {/* Front shoulder sleeve */}
      <path
        d="M96 63 C101 59 109 61 112 66 L108 75 L95 72 Z"
        fill="#8b5cf6"
        stroke="#2f2440"
        strokeWidth="1.9"
      />
      {/* Front arm extended straight forward */}
      <path
        d="M106 67 L146 69 C150 69.2 152 72 151 74 C150 76 147 76.8 144 76.8 L104 74.5 Z"
        fill="#fbd0b6"
        stroke="#2f2440"
        strokeWidth="1.9"
      />
      {/* Front hand */}
      <path
        d="M145 69 C150 66.5 156 67.5 157 70.5 C158 73 155 76 149 76.5 L144 76"
        fill="#fbd0b6"
        stroke="#2f2440"
        strokeWidth="1.8"
      />
      <path d="M150 71 L156 71 M150 73.5 L155 73.5" stroke="#c98d70" strokeWidth="1.2" />
    </g>
  );
}

function PushupArt() {
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* Yoga mat / floor */}
      <rect
        x="24"
        y="128"
        width="172"
        height="10"
        rx="5"
        fill="#f0a8cf"
        stroke="#2f2440"
        strokeWidth="1.8"
      />
      <ellipse cx="110" cy="139" rx="76" ry="3.5" fill="#b45a8a" opacity="0.22" />

      {/* Back arm */}
      <path
        d="M145 86 L151 124 C151 126 154 128 159 128 L161 125 L154 122 L151 86 Z"
        fill="#f0b291"
        stroke="#2f2440"
        strokeWidth="1.8"
      />

      {/* Back leg */}
      <path
        d="M48 119 L92 100 L96 111 L52 126 Z"
        fill="#273248"
        stroke="#2f2440"
        strokeWidth="1.9"
      />

      {/* Front leg */}
      <path
        d="M44 121 L94 98 L99 110 L49 127 Z"
        fill="#334155"
        stroke="#2f2440"
        strokeWidth="2"
      />
      {/* Highlight on leg */}
      <path d="M54 120 L89 104" stroke="#475569" strokeWidth="1.6" fill="none" />

      {/* Sock & Sneaker */}
      <path
        d="M40 116 C43 114 48 116 49 121 L47 128 L37 128 C35 124 37 118 40 116 Z"
        fill="#8b5cf6"
        stroke="#2f2440"
        strokeWidth="1.9"
      />
      <path d="M37 126 L47 126" stroke="#ffffff" strokeWidth="2.1" />
      <path d="M40 120 L43 122" stroke="#ffffff" strokeWidth="1.4" />

      {/* Torso (straight plank line in push-up top position) */}
      <path
        d="M88 97 L142 74 C149 71 154 76 152 84 L148 92 L95 113 C90 114 86 108 88 97 Z"
        fill="#8b5cf6"
        stroke="#2f2440"
        strokeWidth="2"
      />
      {/* Torso shadow */}
      <path
        d="M93 108 L148 86 L147 92 L95 113 Z"
        fill="#7c3aed"
        opacity="0.7"
      />
      {/* Shirt fold */}
      <path d="M108 93 Q111 98 110 104" stroke="#6d28d9" strokeWidth="1.4" fill="none" opacity="0.6" />

      {/* Neck */}
      <path
        d="M148 75 L156 72 L159 81 L151 84 Z"
        fill="#fbd0b6"
        stroke="#2f2440"
        strokeWidth="1.8"
      />

      {/* Head (neutral spine looking down at mat) */}
      <circle cx="166" cy="79" r="13.5" fill="#fbd0b6" stroke="#2f2440" strokeWidth="2" />
      {/* Cheek blush */}
      <ellipse cx="169" cy="84" rx="2.8" ry="1.6" fill="#f49d9d" opacity="0.45" />
      {/* Ear */}
      <path
        d="M159 71 C157 68 152 70 155 75"
        fill="#fbd0b6"
        stroke="#2f2440"
        strokeWidth="1.7"
      />
      {/* Hair */}
      <path
        d="M155 72 C156 62 172 60 178 70 C181 74 180 79 178 82 C175 76 168 72 155 72 Z"
        fill="#3a2f4d"
        stroke="#2f2440"
        strokeWidth="2"
      />
      <path d="M162 66 Q169 65 174 70" stroke="#5b4d73" strokeWidth="1.8" fill="none" opacity="0.7" />
      {/* Eye & determined brow & smile */}
      <path d="M170 79 Q174 79 176 80" stroke="#2f2440" strokeWidth="1.5" fill="none" />
      <circle cx="172" cy="82.5" r="1.5" fill="#2f2440" />
      <path d="M168 88 Q172 90 174 87.5" stroke="#2f2440" strokeWidth="1.5" fill="none" />

      {/* Front shoulder sleeve */}
      <path
        d="M136 78 C141 73 149 74 150 81 L148 91 L136 88 Z"
        fill="#8b5cf6"
        stroke="#2f2440"
        strokeWidth="1.9"
      />
      {/* Front arm supporting body */}
      <path
        d="M139 87 L142 124 L152 124 L147 87 Z"
        fill="#fbd0b6"
        stroke="#2f2440"
        strokeWidth="1.9"
      />
      {/* Flat palm / hand on mat */}
      <path
        d="M141 123 L156 123 C159 123.5 161 126 159 128 L140 128 C138 127 139 124 141 123 Z"
        fill="#fbd0b6"
        stroke="#2f2440"
        strokeWidth="1.8"
      />
      <path d="M151 125 L157 125" stroke="#c98d70" strokeWidth="1.2" />

      {/* Subtle motion arrow above back */}
      <path
        d="M116 48 L116 64 M110 58 L116 64 L122 58"
        stroke="#db2777"
        strokeWidth="2.4"
        opacity="0.65"
        fill="none"
      />
    </g>
  );
}

function RunningArt() {
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* Ground shadow */}
      <ellipse cx="110" cy="147" rx="48" ry="5" fill="#e5b899" opacity="0.55" />

      {/* Clean speed lines */}
      <path d="M28 62 L54 62 M20 77 L48 77 M34 92 L58 92" stroke="#ea580c" strokeWidth="2.5" opacity="0.45" fill="none" />

      {/* Back arm */}
      <path
        d="M106 67 L89 79 L78 68 C75 65 71 69 74 73 L87 86 C89 88 92 88 95 86 L112 73 Z"
        fill="#f0b291"
        stroke="#2f2440"
        strokeWidth="1.8"
      />

      {/* Back leg (trailing) */}
      <path
        d="M95 96 L79 112 L62 103 L58 112 L79 124 C83 126 86 124 89 121 L107 104 Z"
        fill="#273248"
        stroke="#2f2440"
        strokeWidth="1.9"
      />
      {/* Back shoe */}
      <path
        d="M54 98 C58 96 63 99 63 105 L58 114 L50 111 C49 106 51 101 54 98 Z"
        fill="#ea580c"
        stroke="#2f2440"
        strokeWidth="1.8"
      />
      <path d="M51 110 L58 113" stroke="#ffffff" strokeWidth="2" />

      {/* Front leg (driving forward) */}
      <path
        d="M102 96 L126 111 C130 113 131 117 130 121 L126 138 L114 137 L118 119 L95 106 Z"
        fill="#334155"
        stroke="#2f2440"
        strokeWidth="2"
      />
      <path d="M104 102 L120 112" stroke="#475569" strokeWidth="1.8" fill="none" />
      {/* Front sock & sneaker */}
      <path d="M115 133 L126 134 L125 140 L114 139 Z" fill="#ffffff" stroke="#2f2440" strokeWidth="1.7" />
      <path
        d="M112 138 L131 139 C137 140 140 143 139 147 L111 147 C109 144 110 140 112 138 Z"
        fill="#f97316"
        stroke="#2f2440"
        strokeWidth="1.9"
      />
      <path d="M111 145 L139 145" stroke="#ffffff" strokeWidth="2.1" />
      <path d="M123 140 L127 142 M127 140 L131 142" stroke="#ffffff" strokeWidth="1.4" />

      {/* Torso (purple athletic tee leaning forward) */}
      <path
        d="M108 58 C117 57 126 60 129 67 L117 101 C107 103 97 100 92 94 L102 64 C103 60 105 58 108 58 Z"
        fill="#8b5cf6"
        stroke="#2f2440"
        strokeWidth="2"
      />
      {/* Shirt shadow */}
      <path d="M104 61 L96 95 L92 94 L102 64 Z" fill="#7c3aed" opacity="0.7" />
      {/* Neckline */}
      <path d="M111 58 C116 63 122 63 126 60" stroke="#2f2440" strokeWidth="1.8" fill="none" />
      {/* Shirt crease */}
      <path d="M103 80 Q111 83 118 81" stroke="#6d28d9" strokeWidth="1.4" fill="none" opacity="0.6" />

      {/* Neck */}
      <path
        d="M115 52 L114 59 C117 62 123 62 126 59 L125 51 Z"
        fill="#fbd0b6"
        stroke="#2f2440"
        strokeWidth="1.8"
      />

      {/* Head */}
      <circle cx="123" cy="40" r="14" fill="#fbd0b6" stroke="#2f2440" strokeWidth="2" />
      {/* Cheek blush */}
      <ellipse cx="127" cy="44.5" rx="3" ry="1.8" fill="#f49d9d" opacity="0.45" />
      {/* Ear */}
      <path
        d="M110 39 C107 39 107 45 110.5 45"
        fill="#fbd0b6"
        stroke="#2f2440"
        strokeWidth="1.8"
      />
      {/* Hair */}
      <path
        d="M109 39 C106 26 118 19 130 23 C136 25 139 30 137 36 C133 32 125 30 119 32 C115 33 113 37 112 41 Z"
        fill="#3a2f4d"
        stroke="#2f2440"
        strokeWidth="2"
      />
      <path d="M116 26 Q124 24 131 28" stroke="#5b4d73" strokeWidth="1.9" fill="none" opacity="0.7" />
      {/* Flowing running hair */}
      <path
        d="M109 35 C101 33 97 38 99 44 C103 42 106 40 110 39 Z"
        fill="#3a2f4d"
        stroke="#2f2440"
        strokeWidth="1.8"
      />
      {/* Face */}
      <path d="M126 35 Q130 33.5 133 35" stroke="#2f2440" strokeWidth="1.6" fill="none" />
      <circle cx="130" cy="39.5" r="1.6" fill="#2f2440" />
      <path d="M134 42 L135.5 44 L133.5 44.5" stroke="#c98d70" strokeWidth="1.4" fill="none" />
      <path d="M127 47.5 Q131 50.5 134.5 47.5" stroke="#2f2440" strokeWidth="1.6" fill="none" />

      {/* Front sleeve */}
      <path
        d="M115 62 C121 59 128 62 130 68 L124 77 L113 73 Z"
        fill="#8b5cf6"
        stroke="#2f2440"
        strokeWidth="1.9"
      />
      {/* Front arm swinging forward */}
      <path
        d="M121 71 L136 86 C138 88 141 88 143 85 L153 71 C155 68 152 64 148 66 L138 77 L128 67 Z"
        fill="#fbd0b6"
        stroke="#2f2440"
        strokeWidth="1.9"
      />
      {/* Front hand */}
      <circle cx="151" cy="67" r="4.2" fill="#fbd0b6" stroke="#2f2440" strokeWidth="1.7" />
    </g>
  );
}

function RowArt() {
  return (
    <g>
      <circle cx="110" cy="74" r="46" fill="#c7c6eb" opacity="0.6" />
      <ellipse cx="106" cy="144" rx="40" ry="5" fill="#3730a3" opacity="0.18" />
      {/* Legs hinged */}
      <path d="M94 96 L84 138" stroke="#1e293b" strokeWidth="11" strokeLinecap="round" />
      <path d="M104 98 L98 138" stroke="#334155" strokeWidth="10" strokeLinecap="round" />
      <rect x="78" y="135" width="20" height="8" rx="4" fill="#7c3aed" />
      <rect x="92" y="135" width="20" height="8" rx="4" fill="#4f46e5" />
      {/* Hinged torso */}
      <path d="M88 94 L126 68 L136 82 L98 108 Z" fill="#7c3aed" />
      {/* Pulling arm bent back */}
      <path d="M124 78 L108 62 L114 92" stroke="#f7b99b" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      {/* Dumbbell */}
      <rect x="104" y="96" width="22" height="5" rx="2.5" fill="#334155" />
      <rect x="102" y="91" width="6" height="15" rx="3" fill="#4f46e5" />
      <rect x="122" y="91" width="6" height="15" rx="3" fill="#4f46e5" />
      {/* Head */}
      <circle cx="142" cy="64" r="12.5" fill="#f7b99b" />
      <path d="M130 60 C134 50 150 51 154 62 C146 57 137 57 130 60 Z" fill="#1e293b" />
      <circle cx="147" cy="65" r="1.4" fill="#1e293b" />
      {/* Pull-up arrows */}
      <path d="M150 116 L150 92 M144 98 L150 92 L156 98" stroke="#4f46e5" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" opacity="0.65" />
    </g>
  );
}

/* ── Generic fallback artworks by category ──────────── */
function StrengthArt({ accent = "#6366f1" }) {
  return (
    <g>
      <circle cx="110" cy="80" r="48" fill={accent} opacity="0.1" />
      {/* Barbell */}
      <rect x="50" y="88" width="120" height="10" rx="5" fill="#334155" />
      {/* Left plates */}
      <rect x="48" y="72" width="14" height="42" rx="6" fill={accent} />
      <rect x="58" y="76" width="10" height="34" rx="5" fill={accent} opacity="0.7" />
      {/* Right plates */}
      <rect x="158" y="72" width="14" height="42" rx="6" fill={accent} />
      <rect x="152" y="76" width="10" height="34" rx="5" fill={accent} opacity="0.7" />
      {/* Collar rings */}
      <rect x="68" y="84" width="8" height="18" rx="4" fill="#94a3b8" />
      <rect x="144" y="84" width="8" height="18" rx="4" fill="#94a3b8" />
      {/* Hands grip */}
      <ellipse cx="85" cy="93" rx="8" ry="6" fill="#fbd0b6" />
      <ellipse cx="135" cy="93" rx="8" ry="6" fill="#fbd0b6" />
      {/* Person torso simplified */}
      <rect x="98" y="52" width="24" height="38" rx="12" fill={accent} opacity="0.8" />
      <circle cx="110" cy="40" r="13" fill="#fbd0b6" />
      <path d="M97 38 C100 27 120 27 123 38 C116 33 104 33 97 38 Z" fill="#2d1e4a" />
    </g>
  );
}

function CardioArt({ accent = "#ef4444" }) {
  return (
    <g>
      <circle cx="110" cy="80" r="48" fill={accent} opacity="0.1" />
      {/* Heart rate line */}
      <polyline
        points="30,90 55,90 65,60 75,118 88,70 100,100 112,50 124,110 136,80 155,80 170,80"
        fill="none"
        stroke={accent}
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.85"
      />
      {/* Person running */}
      <circle cx="110" cy="32" r="11" fill="#fbd0b6" />
      <path d="M99 30 C101 21 119 21 121 30 C115 26 105 26 99 30 Z" fill="#2d1e4a" />
      <rect x="102" y="42" width="16" height="26" rx="8" fill={accent} opacity="0.9" />
      {/* Legs stride */}
      <path d="M106 66 L96 100 M114 66 L126 100" stroke="#334155" strokeWidth="8" strokeLinecap="round" />
      {/* Arms swing */}
      <path d="M104 50 L84 66 M116 50 L136 66" stroke="#fbd0b6" strokeWidth="7" strokeLinecap="round" />
    </g>
  );
}

function CoreArt({ accent = "#0ea5e9" }) {
  return (
    <g>
      <circle cx="110" cy="80" r="48" fill={accent} opacity="0.1" />
      {/* Mat */}
      <rect x="30" y="130" width="160" height="10" rx="5" fill={accent} opacity="0.3" />
      {/* Plank body */}
      <rect x="50" y="108" width="120" height="22" rx="11" fill={accent} opacity="0.75" />
      {/* Arms */}
      <rect x="50" y="118" width="18" height="22" rx="9" fill="#fbd0b6" />
      {/* Head */}
      <circle cx="167" cy="104" r="13" fill="#fbd0b6" />
      <path d="M155 101 C157 92 177 92 179 101 C173 97 162 97 155 101 Z" fill="#2d1e4a" />
      {/* Legs */}
      <rect x="152" y="108" width="40" height="22" rx="11" fill="#334155" />
      {/* Core glow */}
      <ellipse cx="110" cy="119" rx="28" ry="6" fill={accent} opacity="0.25" />
      {/* Abs lines */}
      <line x1="98" y1="110" x2="98" y2="128" stroke={accent} strokeWidth="2" opacity="0.5" />
      <line x1="110" y1="110" x2="110" y2="128" stroke={accent} strokeWidth="2" opacity="0.5" />
      <line x1="122" y1="110" x2="122" y2="128" stroke={accent} strokeWidth="2" opacity="0.5" />
    </g>
  );
}

function FlexArt({ accent = "#7c3aed" }) {
  return (
    <g>
      <circle cx="110" cy="80" r="48" fill={accent} opacity="0.1" />
      {/* Mat */}
      <rect x="30" y="136" width="160" height="10" rx="5" fill={accent} opacity="0.25" />
      {/* Person seated forward fold */}
      <path d="M60 100 Q110 60 160 100" fill="none" stroke={accent} strokeWidth="3" strokeDasharray="6 4" opacity="0.5" />
      {/* Legs extended */}
      <rect x="55" y="118" width="110" height="20" rx="10" fill="#334155" />
      {/* Torso hinged forward */}
      <path d="M70 118 L110 70 L150 118" fill={accent} opacity="0.7" />
      {/* Arms reaching */}
      <path d="M110 70 L160 115" stroke="#fbd0b6" strokeWidth="9" strokeLinecap="round" />
      <path d="M110 70 L60 115"  stroke="#fbd0b6" strokeWidth="9" strokeLinecap="round" />
      {/* Head */}
      <circle cx="110" cy="58" r="13" fill="#fbd0b6" />
      <path d="M97 55 C100 45 120 45 123 55 C116 50 104 50 97 55 Z" fill="#2d1e4a" />
      {/* Sparkles */}
      <circle cx="62"  cy="62" r="3" fill={accent} opacity="0.6" />
      <circle cx="158" cy="62" r="3" fill={accent} opacity="0.6" />
    </g>
  );
}

function BalanceArt({ accent = "#f59e0b" }) {
  return (
    <g>
      <circle cx="110" cy="80" r="48" fill={accent} opacity="0.1" />
      {/* Ground */}
      <ellipse cx="110" cy="148" rx="40" ry="5" fill={accent} opacity="0.2" />
      {/* One-leg balance person */}
      {/* Standing leg */}
      <path d="M110 100 L106 142" stroke="#334155" strokeWidth="11" strokeLinecap="round" />
      {/* Raised leg back */}
      <path d="M110 100 L130 118 L148 112" stroke="#334155" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
      {/* Torso upright */}
      <rect x="98" y="68" width="24" height="34" rx="12" fill={accent} opacity="0.85" />
      {/* Arms out for balance */}
      <path d="M100 78 L66 72" stroke="#fbd0b6" strokeWidth="9" strokeLinecap="round" />
      <path d="M120 78 L154 72" stroke="#fbd0b6" strokeWidth="9" strokeLinecap="round" />
      {/* Head */}
      <circle cx="110" cy="54" r="13" fill="#fbd0b6" />
      <path d="M97 51 C100 41 120 41 123 51 C116 46 104 46 97 51 Z" fill="#2d1e4a" />
      {/* Balance lines */}
      <path d="M62 148 L158 148" stroke={accent} strokeWidth="2" strokeDasharray="4 4" opacity="0.4" />
    </g>
  );
}

const artworkMap = {
  /* Existing hand-drawn artworks */
  "Yoga Stretch": YogaArt,
  "HIIT Express": HiitArt,
  Squat:          SquatArt,
  "Push-up":      PushupArt,
  Running:        RunningArt,
};

/* Category mapping for fallback artworks */
const categoryArt = {
  Strength:    StrengthArt,
  Cardio:      CardioArt,
  Core:        CoreArt,
  Flexibility: FlexArt,
  Balance:     BalanceArt,
};

const exerciseCategory = {
  /* Strength */
  Deadlift: "Strength", "Bench Press": "Strength", "Overhead Press": "Strength",
  Lunge: "Strength", "Tricep Dip": "Strength", "Lat Pulldown": "Strength",
  "Leg Press": "Strength", "Cable Fly": "Strength", "Incline Dumbbell Press": "Strength",
  "Bulgarian Split Squat": "Strength", "Romanian Deadlift": "Strength",
  "Hip Thrust": "Strength", "Face Pull": "Strength", "Skull Crusher": "Strength",
  Curl: "Strength", Row: "Strength",
  /* Cardio */
  "Jump Rope": "Cardio", Cycling: "Cardio", Swimming: "Cardio",
  "Rowing Machine": "Cardio", "Stair Climber": "Cardio", "Box Jump": "Cardio",
  Burpee: "Cardio", "Mountain Climber": "Cardio", "Battle Ropes": "Cardio",
  "Sprint Intervals": "Cardio",
  /* Core */
  Plank: "Core", Crunch: "Core", "Leg Raise": "Core", "Russian Twist": "Core",
  "Ab Wheel Rollout": "Core", "Hollow Hold": "Core", "Bicycle Crunch": "Core",
  "Side Plank": "Core", "Dragon Flag": "Core",
  /* Flexibility */
  "Foam Rolling": "Flexibility", "Hip Flexor Stretch": "Flexibility",
  "Pigeon Pose": "Flexibility", "Child's Pose": "Flexibility",
  "Downward Dog": "Flexibility", "Cat-Cow Stretch": "Flexibility",
  "Seated Hamstring Stretch": "Flexibility", "Thoracic Rotation": "Flexibility",
  "Yoga Stretch": "Flexibility",
  /* Balance */
  "Single-Leg Deadlift": "Balance", "Bosu Ball Squat": "Balance",
  "Turkish Get-Up": "Balance", "Kettlebell Swing": "Balance",
  "Bear Crawl": "Balance", "Farmers Walk": "Balance",
  "Wall Sit": "Balance", "Broad Jump": "Balance",
};

export default function ExerciseArtwork({ name }) {
  const pal    = palettes[name] || palettes["Yoga Stretch"];
  const imgSrc = generatedImages[name];

  /* pick hand-drawn art first, then category fallback, then generic */
  const HandDrawn = artworkMap[name];
  const cat       = exerciseCategory[name];
  const CatArt    = cat ? categoryArt[cat] : null;

  return (
    <div
      className="ex-art"
      style={{
        "--ex-bg":      pal.bg,
        "--ex-bg-dark": pal.bgDark,
        "--ex-accent":  pal.accent,
      }}
    >
      {imgSrc ? (
        <img src={imgSrc} alt={`${name} illustration`} loading="lazy" />
      ) : (
        <svg
          viewBox="0 0 220 160"
          role="img"
          aria-label={`${name} illustration`}
        >
          {HandDrawn ? (
            <HandDrawn />
          ) : CatArt ? (
            <CatArt accent={pal.accent} />
          ) : (
            <YogaArt />
          )}
        </svg>
      )}
    </div>
  );
}
