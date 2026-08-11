// Training program data — generated from the Vertical Jump Training Manual
// Phases -> Weeks -> Days -> Exercises

const PROGRAM = {
  name: "Vertical Jump Training Program",
  totalWeeks: 12,
  phases: [
    {
      id: "base-prep",
      name: "Base / Approach Jump Foundation",
      description: "Establish the approach-jump pattern while beginning the strength/tendon block.",
      weeks: [1, 2, 3, 4],
    },
    {
      id: "maximal-strength",
      name: "Maximal Strength",
      description: "Raise the force-production ceiling while retaining low-volume jumping.",
      weeks: [5, 6, 7, 8],
    },
    {
      id: "power-rfd",
      name: "Power / RFD",
      description: "Olympic lifts, loaded jumps, sprints and maximal jumps for force expression.",
      weeks: [9, 10],
    },
    {
      id: "reactive-approach",
      name: "Reactive + Maximal Approach Jump",
      description: "Depth jumps, approach jumps, standing jumps and sprinting with reduced strength volume.",
      weeks: [11],
    },
    {
      id: "taper-peak",
      name: "Taper / Peak",
      description: "Maintain intensity while substantially reducing volume. Express everything you've built.",
      weeks: [12],
    },
  ],
  weeks: [
    // ===== WEEK 1 =====
    {
      week: 1,
      phase: "base-prep",
      label: "Week 1",
      days: {
        Mon: {
          label: "Monday",
          type: "workout",
          focus: "Approach Jump / Strength",
          exercises: [
            { exerciseId: "max-approach-jump", sets: 4, reps: 2, rest: "2–3 min", effort: "90–95%" },
            { exerciseId: "standing-vertical-jump", sets: 3, reps: 2, rest: "2–3 min", effort: "90%" },
            { exerciseId: "power-clean", sets: 4, reps: 3, rest: "2–3 min", effort: "65%" },
            { exerciseId: "full-depth-back-squat", sets: 4, reps: 6, rest: "2–3 min", effort: "72.5%" },
            { exerciseId: "hip-thrust", sets: 3, reps: 8, rest: "2 min", effort: "RPE 7" },
            { exerciseId: "isometric-calf-raise", sets: 3, reps: "15 sec total waves", rest: "90 sec", effort: "30–50→50–80→80–110%" },
          ],
        },
        Tue: { label: "Tuesday", type: "recovery", exerciseId: "walking-mobility" },
        Wed: {
          label: "Wednesday",
          type: "workout",
          focus: "Plyo / Speed / Accessory",
          exercises: [
            { exerciseId: "broad-jump", sets: 3, reps: 3, rest: "2–3 min", effort: "Max quality" },
            { exerciseId: "pogos", sets: 3, reps: 10, rest: "60 sec", effort: "Crisp" },
            { exerciseId: "sprint", sets: 5, reps: "20 m", rest: "Full recovery", effort: "90–95%" },
            { exerciseId: "deep-belt-squat", sets: 3, reps: 8, rest: "2 min", effort: "RPE 7" },
            { exerciseId: "hamstring-curl", sets: 3, reps: 10, rest: "90 sec", effort: "RPE 7" },
          ],
        },
        Thu: { label: "Thursday", type: "rest", exerciseId: "rest" },
        Fri: {
          label: "Friday",
          type: "workout",
          focus: "Approach Jump / Strength",
          exercises: [
            { exerciseId: "max-approach-jump", sets: 4, reps: 2, rest: "2–3 min", effort: "90–95%" },
            { exerciseId: "squat-jump", sets: 3, reps: 3, rest: "2–3 min", effort: "Max" },
            { exerciseId: "power-clean", sets: 4, reps: 3, rest: "2–3 min", effort: "65%" },
            { exerciseId: "full-depth-back-squat", sets: 3, reps: 6, rest: "2–3 min", effort: "75%" },
            { exerciseId: "hip-thrust", sets: 3, reps: 8, rest: "2 min", effort: "RPE 7" },
            { exerciseId: "isometric-hamstring-curl", sets: 3, reps: "15 sec total waves", rest: "90 sec", effort: "Progressive" },
          ],
        },
        Sat: {
          label: "Saturday",
          type: "workout",
          focus: "Plyo / Recovery",
          exercises: [
            { exerciseId: "pogos", sets: 2, reps: 10, rest: "60 sec", effort: "Crisp" },
            { exerciseId: "mobility", sets: 1, reps: "–", rest: "–", effort: "Easy" },
          ],
        },
        Sun: { label: "Sunday", type: "rest", exerciseId: "rest" },
      },
    },
    // ===== WEEK 2 =====
    {
      week: 2,
      phase: "base-prep",
      label: "Week 2",
      days: {
        Mon: {
          label: "Monday",
          type: "workout",
          focus: "Approach Jump / Strength",
          exercises: [
            { exerciseId: "max-approach-jump", sets: 5, reps: 2, rest: "2–3 min", effort: "95%+" },
            { exerciseId: "standing-vertical-jump", sets: 3, reps: 2, rest: "2–3 min", effort: "Max" },
            { exerciseId: "power-clean", sets: 5, reps: 2, rest: "2–3 min", effort: "70%" },
            { exerciseId: "full-depth-back-squat", sets: 4, reps: 5, rest: "2–3 min", effort: "77.5%" },
            { exerciseId: "hip-thrust", sets: 3, reps: 8, rest: "2 min", effort: "RPE 8" },
            { exerciseId: "isometric-calf-raise", sets: 3, reps: "12 sec total waves", rest: "90 sec", effort: "Progressive" },
          ],
        },
        Tue: { label: "Tuesday", type: "recovery", exerciseId: "walking-mobility" },
        Wed: {
          label: "Wednesday",
          type: "workout",
          focus: "Plyo / Speed / Accessory",
          exercises: [
            { exerciseId: "broad-jump", sets: 4, reps: 3, rest: "2–3 min", effort: "Max" },
            { exerciseId: "pogos", sets: 3, reps: 12, rest: "60 sec", effort: "Crisp" },
            { exerciseId: "sprint", sets: 6, reps: "20 m", rest: "Full recovery", effort: "95%" },
            { exerciseId: "deep-belt-squat", sets: 3, reps: 8, rest: "2 min", effort: "RPE 8" },
            { exerciseId: "hamstring-curl", sets: 3, reps: 8, rest: "90 sec", effort: "RPE 8" },
          ],
        },
        Thu: { label: "Thursday", type: "rest", exerciseId: "rest" },
        Fri: {
          label: "Friday",
          type: "workout",
          focus: "Approach Jump / Strength",
          exercises: [
            { exerciseId: "max-approach-jump", sets: 5, reps: 2, rest: "2–3 min", effort: "Max" },
            { exerciseId: "squat-jump", sets: 4, reps: 3, rest: "2–3 min", effort: "Max" },
            { exerciseId: "power-clean", sets: 4, reps: 3, rest: "2–3 min", effort: "70%" },
            { exerciseId: "full-depth-back-squat", sets: 4, reps: 5, rest: "2–3 min", effort: "77.5%" },
            { exerciseId: "hip-thrust", sets: 3, reps: 6, rest: "2 min", effort: "RPE 8" },
            { exerciseId: "isometric-hamstring-curl", sets: 3, reps: "12 sec total waves", rest: "90 sec", effort: "Progressive" },
          ],
        },
        Sat: {
          label: "Saturday",
          type: "workout",
          focus: "Plyo",
          exercises: [
            { exerciseId: "pogos", sets: 3, reps: 10, rest: "60 sec", effort: "Crisp" },
          ],
        },
        Sun: { label: "Sunday", type: "rest", exerciseId: "rest" },
      },
    },
    // ===== WEEK 3 =====
    {
      week: 3,
      phase: "base-prep",
      label: "Week 3",
      days: {
        Mon: {
          label: "Monday",
          type: "workout",
          focus: "Approach Jump / Strength",
          exercises: [
            { exerciseId: "max-approach-jump", sets: 5, reps: 2, rest: "2–3 min", effort: "Max" },
            { exerciseId: "standing-vertical-jump", sets: 4, reps: 2, rest: "2–3 min", effort: "Max" },
            { exerciseId: "power-clean", sets: 4, reps: 2, rest: "2–3 min", effort: "75%" },
            { exerciseId: "full-depth-back-squat", sets: 5, reps: 4, rest: "2–3 min", effort: "82.5%" },
            { exerciseId: "hip-thrust", sets: 3, reps: 6, rest: "2 min", effort: "RPE 8" },
            { exerciseId: "isometric-calf-raise", sets: 3, reps: "12 sec total waves", rest: "90 sec", effort: "Progressive" },
          ],
        },
        Tue: { label: "Tuesday", type: "rest", exerciseId: "rest" },
        Wed: {
          label: "Wednesday",
          type: "workout",
          focus: "Plyo / Speed / Accessory",
          exercises: [
            { exerciseId: "broad-jump", sets: 4, reps: 3, rest: "2–3 min", effort: "Max" },
            { exerciseId: "drop-squat", sets: 3, reps: 4, rest: "2 min", effort: "Fast" },
            { exerciseId: "sprint", sets: 6, reps: "20 m", rest: "Full recovery", effort: "95–100%" },
            { exerciseId: "deep-belt-squat", sets: 3, reps: 6, rest: "2 min", effort: "RPE 8" },
            { exerciseId: "hamstring-curl", sets: 3, reps: 8, rest: "90 sec", effort: "RPE 8" },
          ],
        },
        Thu: { label: "Thursday", type: "rest", exerciseId: "rest" },
        Fri: {
          label: "Friday",
          type: "workout",
          focus: "Approach Jump / Strength",
          exercises: [
            { exerciseId: "max-approach-jump", sets: 5, reps: 2, rest: "2–3 min", effort: "Max" },
            { exerciseId: "squat-jump", sets: 4, reps: 3, rest: "2–3 min", effort: "Max" },
            { exerciseId: "power-clean", sets: 5, reps: 2, rest: "2–3 min", effort: "75%" },
            { exerciseId: "full-depth-back-squat", sets: 4, reps: 4, rest: "2–3 min", effort: "85%" },
            { exerciseId: "hip-thrust", sets: 3, reps: 6, rest: "2 min", effort: "RPE 8" },
            { exerciseId: "isometric-hamstring-curl", sets: 3, reps: "12 sec", rest: "90 sec", effort: "Progressive" },
          ],
        },
        Sat: {
          label: "Saturday",
          type: "workout",
          focus: "Plyo",
          exercises: [
            { exerciseId: "broad-jump", sets: 3, reps: 3, rest: "2–3 min", effort: "Max quality" },
          ],
        },
        Sun: { label: "Sunday", type: "rest", exerciseId: "rest" },
      },
    },
    // ===== WEEK 4 — DELOAD =====
    {
      week: 4,
      phase: "base-prep",
      label: "Week 4 — Deload",
      isDeload: true,
      days: {
        Mon: {
          label: "Monday",
          type: "workout",
          focus: "Approach Jump / Strength (Deload)",
          exercises: [
            { exerciseId: "max-approach-jump", sets: 4, reps: 1, rest: "2–3 min", effort: "90–95%" },
            { exerciseId: "standing-vertical-jump", sets: 2, reps: 2, rest: "2–3 min", effort: "90%" },
            { exerciseId: "power-clean", sets: 3, reps: 2, rest: "2 min", effort: "60%" },
            { exerciseId: "full-depth-back-squat", sets: 3, reps: 5, rest: "2–3 min", effort: "65%" },
            { exerciseId: "isometric-calf-raise", sets: 2, reps: "10 sec", rest: "90 sec", effort: "Moderate" },
          ],
        },
        Tue: { label: "Tuesday", type: "rest", exerciseId: "rest" },
        Wed: {
          label: "Wednesday",
          type: "workout",
          focus: "Plyo / Speed (Deload)",
          exercises: [
            { exerciseId: "pogos", sets: 2, reps: 10, rest: "60 sec", effort: "Easy/crisp" },
            { exerciseId: "broad-jump", sets: 2, reps: 3, rest: "2 min", effort: "85–90%" },
            { exerciseId: "sprint", sets: 4, reps: "20 m", rest: "Full recovery", effort: "85–90%" },
          ],
        },
        Thu: { label: "Thursday", type: "rest", exerciseId: "rest" },
        Fri: {
          label: "Friday",
          type: "workout",
          focus: "Approach Jump / Strength (Deload)",
          exercises: [
            { exerciseId: "max-approach-jump", sets: 3, reps: 1, rest: "2–3 min", effort: "90–95%" },
            { exerciseId: "squat-jump", sets: 2, reps: 3, rest: "2–3 min", effort: "Max quality" },
            { exerciseId: "power-clean", sets: 3, reps: 2, rest: "2 min", effort: "60%" },
            { exerciseId: "back-squat", sets: 2, reps: 5, rest: "2–3 min", effort: "65%" },
          ],
        },
        Sat: { label: "Saturday", type: "recovery", exerciseId: "walking-mobility" },
        Sun: { label: "Sunday", type: "rest", exerciseId: "rest" },
      },
    },
    // ===== WEEK 5 =====
    {
      week: 5,
      phase: "maximal-strength",
      label: "Week 5",
      days: {
        Mon: {
          label: "Monday",
          type: "workout",
          focus: "Approach Jump / Strength",
          exercises: [
            { exerciseId: "max-approach-jump", sets: 5, reps: 2, rest: "2–3 min", effort: "Max" },
            { exerciseId: "power-clean", sets: 4, reps: 2, rest: "2–3 min", effort: "70%" },
            { exerciseId: "full-depth-back-squat", sets: 4, reps: 5, rest: "2–3 min", effort: "80%" },
            { exerciseId: "hip-thrust", sets: 3, reps: 6, rest: "2 min", effort: "RPE 8" },
            { exerciseId: "isometric-calf-raise", sets: 3, reps: "12 sec", rest: "90 sec", effort: "Hard" },
          ],
        },
        Tue: { label: "Tuesday", type: "rest", exerciseId: "rest" },
        Wed: {
          label: "Wednesday",
          type: "workout",
          focus: "Plyo / Speed / Accessory",
          exercises: [
            { exerciseId: "standing-vertical-jump", sets: 4, reps: 2, rest: "2–3 min", effort: "Max" },
            { exerciseId: "broad-jump", sets: 3, reps: 3, rest: "2–3 min", effort: "Max" },
            { exerciseId: "sprint", sets: 5, reps: "20 m", rest: "Full recovery", effort: "95%" },
            { exerciseId: "half-squat", sets: 3, reps: 5, rest: "2 min", effort: "75%" },
            { exerciseId: "hamstring-curl", sets: 3, reps: 8, rest: "90 sec", effort: "RPE 8" },
          ],
        },
        Thu: { label: "Thursday", type: "rest", exerciseId: "rest" },
        Fri: {
          label: "Friday",
          type: "workout",
          focus: "Approach Jump / Strength",
          exercises: [
            { exerciseId: "max-approach-jump", sets: 5, reps: 2, rest: "2–3 min", effort: "Max" },
            { exerciseId: "squat-jump", sets: 3, reps: 3, rest: "2–3 min", effort: "Max" },
            { exerciseId: "power-clean", sets: 4, reps: 2, rest: "2–3 min", effort: "72.5%" },
            { exerciseId: "full-depth-back-squat", sets: 4, reps: 4, rest: "2–3 min", effort: "82.5%" },
            { exerciseId: "hip-thrust", sets: 3, reps: 6, rest: "2 min", effort: "RPE 8" },
          ],
        },
        Sat: {
          label: "Saturday",
          type: "workout",
          focus: "Plyo",
          exercises: [
            { exerciseId: "pogos", sets: 2, reps: 10, rest: "60 sec", effort: "Crisp" },
          ],
        },
        Sun: { label: "Sunday", type: "rest", exerciseId: "rest" },
      },
    },
    // ===== WEEK 6 =====
    {
      week: 6,
      phase: "maximal-strength",
      label: "Week 6",
      days: {
        Mon: {
          label: "Monday",
          type: "workout",
          focus: "Approach Jump / Strength",
          exercises: [
            { exerciseId: "max-approach-jump", sets: 5, reps: 2, rest: "2–3 min", effort: "Max" },
            { exerciseId: "power-clean", sets: 5, reps: 2, rest: "2–3 min", effort: "75%" },
            { exerciseId: "full-depth-back-squat", sets: 5, reps: 4, rest: "2–3 min", effort: "82.5%" },
            { exerciseId: "hip-thrust", sets: 3, reps: 5, rest: "2 min", effort: "RPE 8" },
            { exerciseId: "isometric-calf-raise", sets: 3, reps: "12 sec", rest: "90 sec", effort: "Hard" },
          ],
        },
        Tue: { label: "Tuesday", type: "rest", exerciseId: "rest" },
        Wed: {
          label: "Wednesday",
          type: "workout",
          focus: "Plyo / Speed / Accessory",
          exercises: [
            { exerciseId: "standing-vertical-jump", sets: 4, reps: 2, rest: "2–3 min", effort: "Max" },
            { exerciseId: "broad-jump", sets: 4, reps: 3, rest: "2–3 min", effort: "Max" },
            { exerciseId: "sprint", sets: 6, reps: "20 m", rest: "Full recovery", effort: "95–100%" },
            { exerciseId: "half-squat", sets: 3, reps: 4, rest: "2 min", effort: "80%" },
            { exerciseId: "hamstring-curl", sets: 3, reps: 8, rest: "90 sec", effort: "RPE 8" },
          ],
        },
        Thu: { label: "Thursday", type: "rest", exerciseId: "rest" },
        Fri: {
          label: "Friday",
          type: "workout",
          focus: "Approach Jump / Strength",
          exercises: [
            { exerciseId: "max-approach-jump", sets: 6, reps: 2, rest: "2–3 min", effort: "Max" },
            { exerciseId: "squat-jump", sets: 4, reps: 3, rest: "2–3 min", effort: "Max" },
            { exerciseId: "power-clean", sets: 4, reps: 2, rest: "2–3 min", effort: "77.5%" },
            { exerciseId: "full-depth-back-squat", sets: 5, reps: 3, rest: "2–3 min", effort: "85%" },
            { exerciseId: "hip-thrust", sets: 3, reps: 5, rest: "2 min", effort: "RPE 8" },
          ],
        },
        Sat: {
          label: "Saturday",
          type: "workout",
          focus: "Plyo",
          exercises: [
            { exerciseId: "pogos", sets: 3, reps: 10, rest: "60 sec", effort: "Crisp" },
          ],
        },
        Sun: { label: "Sunday", type: "rest", exerciseId: "rest" },
      },
    },
    // ===== WEEK 7 =====
    {
      week: 7,
      phase: "maximal-strength",
      label: "Week 7",
      days: {
        Mon: {
          label: "Monday",
          type: "workout",
          focus: "Approach Jump / Strength",
          exercises: [
            { exerciseId: "max-approach-jump", sets: 6, reps: 2, rest: "2–3 min", effort: "Max" },
            { exerciseId: "power-clean", sets: 4, reps: 2, rest: "2–3 min", effort: "77.5%" },
            { exerciseId: "full-depth-back-squat", sets: 5, reps: 3, rest: "2–3 min", effort: "85%" },
            { exerciseId: "hip-thrust", sets: 3, reps: 5, rest: "2 min", effort: "RPE 8" },
          ],
        },
        Tue: { label: "Tuesday", type: "rest", exerciseId: "rest" },
        Wed: {
          label: "Wednesday",
          type: "workout",
          focus: "Plyo / Speed / Accessory",
          exercises: [
            { exerciseId: "standing-vertical-jump", sets: 4, reps: 2, rest: "2–3 min", effort: "Max" },
            { exerciseId: "drop-squat", sets: 3, reps: 4, rest: "2 min", effort: "Max speed" },
            { exerciseId: "sprint", sets: 6, reps: "20 m", rest: "Full recovery", effort: "Max" },
            { exerciseId: "half-squat", sets: 3, reps: 3, rest: "2 min", effort: "82.5%" },
            { exerciseId: "hamstring-curl", sets: 3, reps: 6, rest: "90 sec", effort: "RPE 8" },
          ],
        },
        Thu: { label: "Thursday", type: "rest", exerciseId: "rest" },
        Fri: {
          label: "Friday",
          type: "workout",
          focus: "Approach Jump / Strength",
          exercises: [
            { exerciseId: "max-approach-jump", sets: 6, reps: 2, rest: "2–3 min", effort: "Max" },
            { exerciseId: "squat-jump", sets: 3, reps: 3, rest: "2–3 min", effort: "Max" },
            { exerciseId: "power-clean", sets: 5, reps: 2, rest: "2–3 min", effort: "80%" },
            { exerciseId: "full-depth-back-squat", sets: 4, reps: 3, rest: "2–3 min", effort: "87.5%" },
            { exerciseId: "hip-thrust", sets: 3, reps: 5, rest: "2 min", effort: "RPE 8" },
          ],
        },
        Sat: {
          label: "Saturday",
          type: "workout",
          focus: "Plyo",
          exercises: [
            { exerciseId: "broad-jump", sets: 3, reps: 3, rest: "2–3 min", effort: "Max" },
          ],
        },
        Sun: { label: "Sunday", type: "rest", exerciseId: "rest" },
      },
    },
    // ===== WEEK 8 — DELOAD =====
    {
      week: 8,
      phase: "maximal-strength",
      label: "Week 8 — Deload / Transformation",
      isDeload: true,
      days: {
        Mon: {
          label: "Monday",
          type: "workout",
          focus: "Approach Jump / Strength (Deload)",
          exercises: [
            { exerciseId: "max-approach-jump", sets: 4, reps: 1, rest: "2–3 min", effort: "90–95%" },
            { exerciseId: "power-clean", sets: 3, reps: 2, rest: "2 min", effort: "60–65%" },
            { exerciseId: "back-squat", sets: 3, reps: 3, rest: "2–3 min", effort: "70%" },
            { exerciseId: "hip-thrust", sets: 2, reps: 6, rest: "2 min", effort: "RPE 6" },
          ],
        },
        Tue: { label: "Tuesday", type: "rest", exerciseId: "rest" },
        Wed: {
          label: "Wednesday",
          type: "workout",
          focus: "Plyo / Speed (Deload)",
          exercises: [
            { exerciseId: "standing-vertical-jump", sets: 3, reps: 2, rest: "2–3 min", effort: "90–95%" },
            { exerciseId: "broad-jump", sets: 2, reps: 3, rest: "2 min", effort: "90%" },
            { exerciseId: "sprint", sets: 4, reps: "20 m", rest: "Full recovery", effort: "90%" },
          ],
        },
        Thu: { label: "Thursday", type: "rest", exerciseId: "rest" },
        Fri: {
          label: "Friday",
          type: "workout",
          focus: "Approach Jump / Strength (Deload)",
          exercises: [
            { exerciseId: "max-approach-jump", sets: 4, reps: 1, rest: "2–3 min", effort: "Max" },
            { exerciseId: "squat-jump", sets: 2, reps: 3, rest: "2–3 min", effort: "Max" },
            { exerciseId: "power-clean", sets: 3, reps: 2, rest: "2 min", effort: "65%" },
            { exerciseId: "back-squat", sets: 2, reps: 3, rest: "2–3 min", effort: "70%" },
          ],
        },
        Sat: { label: "Saturday", type: "recovery", exerciseId: "walking-mobility" },
        Sun: { label: "Sunday", type: "rest", exerciseId: "rest" },
      },
    },
    // ===== WEEK 9 =====
    {
      week: 9,
      phase: "power-rfd",
      label: "Week 9",
      days: {
        Mon: {
          label: "Monday",
          type: "workout",
          focus: "Approach Jump / Strength",
          exercises: [
            { exerciseId: "max-approach-jump", sets: 6, reps: 2, rest: "2–3 min", effort: "Max" },
            { exerciseId: "power-clean", sets: 5, reps: 2, rest: "2–3 min", effort: "75%" },
            { exerciseId: "back-squat", sets: 3, reps: 3, rest: "2–3 min", effort: "80%" },
            { exerciseId: "hip-thrust", sets: 3, reps: 5, rest: "2 min", effort: "RPE 7" },
            { exerciseId: "isometric-calf-raise", sets: 2, reps: "12 sec", rest: "90 sec", effort: "Hard" },
          ],
        },
        Tue: { label: "Tuesday", type: "rest", exerciseId: "rest" },
        Wed: {
          label: "Wednesday",
          type: "workout",
          focus: "Speed / Power / Accessory",
          exercises: [
            { exerciseId: "sprint", sets: 6, reps: "20 m", rest: "Full recovery", effort: "Max" },
            { exerciseId: "trap-bar-jump", sets: 4, reps: 3, rest: "2–3 min", effort: "Light/max speed" },
            { exerciseId: "standing-vertical-jump", sets: 4, reps: 2, rest: "2–3 min", effort: "Max" },
            { exerciseId: "clean-pull", sets: 3, reps: 3, rest: "2 min", effort: "Fast" },
            { exerciseId: "hip-thrust", sets: 3, reps: 5, rest: "2 min", effort: "RPE 7" },
          ],
        },
        Thu: { label: "Thursday", type: "rest", exerciseId: "rest" },
        Fri: {
          label: "Friday",
          type: "workout",
          focus: "Approach Jump / Power",
          exercises: [
            { exerciseId: "max-approach-jump", sets: 6, reps: 2, rest: "2–3 min", effort: "Max" },
            { exerciseId: "power-snatch", sets: 4, reps: 2, rest: "2–3 min", effort: "~65%" },
            { exerciseId: "squat-jump", sets: 3, reps: 3, rest: "2–3 min", effort: "Max" },
            { exerciseId: "back-squat", sets: 3, reps: 3, rest: "2–3 min", effort: "80%" },
          ],
        },
        Sat: {
          label: "Saturday",
          type: "workout",
          focus: "Plyo",
          exercises: [
            { exerciseId: "broad-jump", sets: 3, reps: 3, rest: "2–3 min", effort: "Max" },
          ],
        },
        Sun: { label: "Sunday", type: "rest", exerciseId: "rest" },
      },
    },
    // ===== WEEK 10 =====
    {
      week: 10,
      phase: "power-rfd",
      label: "Week 10",
      days: {
        Mon: {
          label: "Monday",
          type: "workout",
          focus: "Approach Jump / Power",
          exercises: [
            { exerciseId: "max-approach-jump", sets: 7, reps: 2, rest: "2–3 min", effort: "Max" },
            { exerciseId: "power-clean", sets: 5, reps: 2, rest: "2–3 min", effort: "77.5–80%" },
            { exerciseId: "trap-bar-jump", sets: 4, reps: 3, rest: "2–3 min", effort: "Light/max speed" },
            { exerciseId: "back-squat", sets: 3, reps: 3, rest: "2–3 min", effort: "82.5%" },
          ],
        },
        Tue: { label: "Tuesday", type: "rest", exerciseId: "rest" },
        Wed: {
          label: "Wednesday",
          type: "workout",
          focus: "Speed / Power / Accessory",
          exercises: [
            { exerciseId: "sprint", sets: 6, reps: "20 m", rest: "Full recovery", effort: "Max" },
            { exerciseId: "standing-vertical-jump", sets: 4, reps: 2, rest: "2–3 min", effort: "Max" },
            { exerciseId: "clean-pull", sets: 4, reps: 2, rest: "2 min", effort: "Fast" },
            { exerciseId: "hip-thrust", sets: 3, reps: 5, rest: "2 min", effort: "RPE 7" },
          ],
        },
        Thu: { label: "Thursday", type: "rest", exerciseId: "rest" },
        Fri: {
          label: "Friday",
          type: "workout",
          focus: "Approach Jump / Power",
          exercises: [
            { exerciseId: "max-approach-jump", sets: 7, reps: 2, rest: "2–3 min", effort: "Max" },
            { exerciseId: "power-snatch", sets: 4, reps: 2, rest: "2–3 min", effort: "65–70%" },
            { exerciseId: "squat-jump", sets: 3, reps: 3, rest: "2–3 min", effort: "Max" },
            { exerciseId: "back-squat", sets: 2, reps: 3, rest: "2–3 min", effort: "80%" },
          ],
        },
        Sat: {
          label: "Saturday",
          type: "workout",
          focus: "Plyo",
          exercises: [
            { exerciseId: "broad-jump", sets: 3, reps: 3, rest: "2–3 min", effort: "Max" },
            { exerciseId: "pogos", sets: 2, reps: 10, rest: "60 sec", effort: "Crisp" },
          ],
        },
        Sun: { label: "Sunday", type: "rest", exerciseId: "rest" },
      },
    },
    // ===== WEEK 11 =====
    {
      week: 11,
      phase: "reactive-approach",
      label: "Week 11 — Reactive + Approach Priority",
      days: {
        Mon: {
          label: "Monday",
          type: "workout",
          focus: "Approach Jump / Reactive",
          exercises: [
            { exerciseId: "max-approach-jump", sets: 8, reps: 1, rest: "3 min", effort: "100%" },
            { exerciseId: "depth-jump", sets: 3, reps: 3, rest: "3 min", effort: "Max reactive" },
            { exerciseId: "power-clean", sets: 3, reps: 2, rest: "2 min", effort: "70%" },
            { exerciseId: "back-squat", sets: 3, reps: 3, rest: "2–3 min", effort: "77.5%" },
          ],
        },
        Tue: { label: "Tuesday", type: "rest", exerciseId: "rest" },
        Wed: {
          label: "Wednesday",
          type: "workout",
          focus: "Speed / Single-Leg / Accessory",
          exercises: [
            { exerciseId: "sprint", sets: 5, reps: "20 m", rest: "Full recovery", effort: "Max" },
            { exerciseId: "standing-vertical-jump", sets: 4, reps: 2, rest: "2–3 min", effort: "Max" },
            { exerciseId: "repeat-single-leg-jump", sets: 2, reps: "5/leg", rest: "2–3 min", effort: "Max quality" },
            { exerciseId: "hip-thrust", sets: 2, reps: 5, rest: "2 min", effort: "RPE 7" },
          ],
        },
        Thu: { label: "Thursday", type: "rest", exerciseId: "rest" },
        Fri: {
          label: "Friday",
          type: "workout",
          focus: "Approach Jump / Reactive",
          exercises: [
            { exerciseId: "max-approach-jump", sets: 8, reps: 1, rest: "3 min", effort: "100%" },
            { exerciseId: "depth-jump", sets: 3, reps: 2, rest: "3 min", effort: "Max reactive" },
            { exerciseId: "squat-jump", sets: 2, reps: 3, rest: "2–3 min", effort: "Max" },
            { exerciseId: "power-snatch", sets: 3, reps: 2, rest: "2 min", effort: "~65%" },
          ],
        },
        Sat: {
          label: "Saturday",
          type: "workout",
          focus: "Dunk Practice",
          exercises: [
            { exerciseId: "dunk-target-reach-practice", sets: 1, reps: "6–10 attempts", rest: "Full recovery", effort: "Max" },
          ],
        },
        Sun: { label: "Sunday", type: "rest", exerciseId: "rest" },
      },
    },
    // ===== WEEK 12 — TAPER / PEAK =====
    {
      week: 12,
      phase: "taper-peak",
      label: "Week 12 — Taper / Peak",
      isTaper: true,
      days: {
        Mon: {
          label: "Monday",
          type: "workout",
          focus: "Approach Jump / Strength (Taper)",
          exercises: [
            { exerciseId: "max-approach-jump", sets: 5, reps: 1, rest: "3 min", effort: "100%" },
            { exerciseId: "power-clean", sets: 3, reps: 1, rest: "2 min", effort: "65–70%" },
            { exerciseId: "back-squat", sets: 2, reps: 2, rest: "2–3 min", effort: "75%" },
          ],
        },
        Tue: { label: "Tuesday", type: "rest", exerciseId: "rest" },
        Wed: {
          label: "Wednesday",
          type: "workout",
          focus: "Approach Jump / Speed (Taper)",
          exercises: [
            { exerciseId: "max-approach-jump", sets: 4, reps: 1, rest: "3 min", effort: "100%" },
            { exerciseId: "standing-vertical-jump", sets: 3, reps: 2, rest: "2–3 min", effort: "95–100%" },
            { exerciseId: "sprint", sets: 3, reps: "20 m", rest: "Full recovery", effort: "Max" },
            { exerciseId: "pogos", sets: 2, reps: 8, rest: "60 sec", effort: "Crisp" },
          ],
        },
        Thu: { label: "Thursday", type: "rest", exerciseId: "rest" },
        Fri: {
          label: "Friday",
          type: "workout",
          focus: "Approach Jump / Dunk (Taper)",
          exercises: [
            { exerciseId: "max-approach-jump", sets: 4, reps: 1, rest: "3 min", effort: "100%" },
            { exerciseId: "dunk-target-reach-practice", sets: 1, reps: "4–6 attempts", rest: "Full recovery", effort: "Max" },
            { exerciseId: "power-clean", sets: 2, reps: 1, rest: "2 min", effort: "60–65%" },
          ],
        },
        Sat: { label: "Saturday", type: "recovery", exerciseId: "mobility" },
        Sun: {
          label: "Sunday",
          type: "test",
          focus: "MAX VERTICAL TEST",
          exercises: [
            { exerciseId: "max-vertical-test", sets: 1, reps: "5–8 attempts", rest: "2–3 min", effort: "Full recovery" },
          ],
        },
      },
    },
  ],
};
