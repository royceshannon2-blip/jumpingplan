// ============================================================
// JumpPlan — Personal Vertical Jump Training PWA
// ============================================================

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

// ---- State ----
let currentView = "today";     // today | program | exercises
let selectedWeek = null;
let selectedDay = null;
let exerciseDetailsOpen = {};  // exerciseId -> bool

// ---- Helpers ----

function getPhaseForWeek(weekNum) {
  for (const phase of PROGRAM.phases) {
    if (phase.weeks.includes(weekNum)) return phase;
  }
  return null;
}

function getWeekData(weekNum) {
  return PROGRAM.weeks.find(w => w.week === weekNum) || null;
}

function getCurrentWeekFromProgress() {
  // Check what week the user is on based on completion logs
  const logs = getLogs();
  // Simple heuristic: if week N's Monday is complete, they're at least in week N+1
  for (let w = PROGRAM.totalWeeks; w >= 1; w--) {
    const weekData = getWeekData(w);
    if (!weekData) continue;
    const key = logKey(w, "Mon");
    if (logs[key]) return w;
  }
  // Default: figure out from start date
  return getWeekFromStartDate();
}

function getWeekFromStartDate() {
  // User can set their start date. Default to current week being week 1 from when the program started.
  const startDate = localStorage.getItem("jp_startDate");
  if (!startDate) return 1;
  const start = new Date(startDate);
  const now = new Date();
  const diffMs = now - start;
  const diffWeeks = Math.floor(diffMs / (7 * 24 * 60 * 60 * 1000)) + 1;
  return Math.max(1, Math.min(PROGRAM.totalWeeks, diffWeeks));
}

function getCurrentDayOfWeek() {
  return DAYS[new Date().getDay() === 0 ? 6 : new Date().getDay() - 1];
}

function logKey(week, day) {
  return `${week}-${day}`;
}

function getLogs() {
  try {
    return JSON.parse(localStorage.getItem("jp_logs") || "{}");
  } catch { return {}; }
}

function saveLog(log) {
  localStorage.setItem("jp_logs", JSON.stringify(log));
}

function getExerciseLogKey(week, day, exerciseId) {
  return `${week}-${day}-${exerciseId}`;
}

// ---- Rendering ----

function render() {
  const main = document.getElementById("main-content");

  if (currentView === "today") renderToday(main);
  else if (currentView === "program") renderProgram(main);
  else if (currentView === "exercises") renderExercisesList(main);

  renderNav();
}

function renderNav() {
  document.querySelectorAll(".nav-item").forEach(el => {
    el.classList.toggle("active", el.dataset.view === currentView);
  });
}

// ---- TODAY VIEW ----

function renderToday(container) {
  // On first load, default to current progress week and today
  if (!selectedWeek) selectedWeek = getCurrentWeekFromProgress();
  if (!selectedDay) selectedDay = getCurrentDayOfWeek();

  const weekData = getWeekData(selectedWeek);
  const phase = getPhaseForWeek(selectedWeek);
  const dayData = weekData ? weekData.days[selectedDay] : null;

  if (!weekData || !dayData) {
    container.innerHTML = `<div class="empty-state">No workout data available for this week/day.</div>`;
    return;
  }

  const now = new Date();
  const dateStr = now.toLocaleDateString("en-US", { month: "short", day: "numeric" });

  container.innerHTML = buildTodayView(selectedWeek, selectedDay, weekData, phase, dayData, dateStr);
  updateCheckboxes();
}

function buildTodayView(weekNum, dayName, weekData, phase, dayData, dateStr) {
  let html = `<div class="today-view">`;
  html += `<div class="week-header">`;
  html += `<div class="week-badge">WEEK ${weekNum}${weekData.isDeload ? ' — DELOAD' : ''}${weekData.isTaper ? ' — TAPER' : ''}</div>`;
  html += `<div class="day-header">${dayName.toUpperCase()} \u00B7 ${dateStr.toUpperCase()}</div>`;
  if (phase) html += `<div class="phase-tag">${phase.name}</div>`;
  html += `</div>`;

  html += `<div class="week-selector-mini">`;
  html += `<button class="week-nav-btn" onclick="navigateWeek(-1)">&#8249;</button>`;
  html += `<span class="week-label">WEEK ${weekNum} OF ${PROGRAM.totalWeeks}</span>`;
  html += `<button class="week-nav-btn" onclick="navigateWeek(1)">&#8250;</button>`;
  html += `</div>`;

  html += `<div class="day-pills">`;
  DAYS.forEach(d => {
    const dd = weekData.days[d];
    let pillClass = "day-pill";
    if (d === dayName) pillClass += " selected";
    if (dd.type === "rest") pillClass += " rest";
    else if (dd.type === "recovery") pillClass += " recovery";
    else if (dd.type === "test") pillClass += " test";
    html += `<button class="${pillClass}" data-day="${d}" onclick="selectDay('${d}')">${d}</button>`;
  });
  html += `</div>`;

  html += renderDayContent(dayData, weekNum, dayName);
  html += `</div>`;
  return html;
}

function navigateWeek(dir) {
  selectedWeek = Math.max(1, Math.min(PROGRAM.totalWeeks, selectedWeek + dir));
  // Keep the same day if it exists in the new week, otherwise default to today
  const weekData = getWeekData(selectedWeek);
  if (weekData && weekData.days[selectedDay]) {
    // keep current day
  } else {
    selectedDay = getCurrentDayOfWeek();
  }
  renderToday(document.getElementById("main-content"));
}

function selectDay(day) {
  selectedDay = day;
  renderToday(document.getElementById("main-content"));
}

function renderDayContent(dayData, weekNum, dayName) {
  const logs = getLogs();
  const dayLogKey = logKey(weekNum, dayName);
  const dayCompleted = !!logs[dayLogKey];

  if (dayData.type === "rest") {
    return `<div class="rest-day">
      <div class="rest-icon">\u2728</div>
      <div class="rest-title">Rest Day</div>
      <div class="rest-desc">No training today. Focus on recovery.</div>
    </div>`;
  }

  if (dayData.type === "recovery") {
    const ex = EXERCISES[dayData.exerciseId];
    if (!ex) return `<div class="empty-state">Recovery day</div>`;
    return `<div class="recovery-day">
      <div class="rest-icon">\ud83c\udf3f</div>
      <div class="rest-title">Recovery</div>
      <div class="exercise-card recovery-card">
        <div class="exercise-name">${ex.name}</div>
        ${renderExerciseDetails(ex, weekNum, dayName)}
      </div>
    </div>`;
  }

  if (dayData.type === "test") {
    return `<div class="test-day-header">
      <div class="test-icon">\ud83d\udcca</div>
      <div class="test-title">${dayData.focus || "Test Day"}</div>
    </div>` + renderExerciseList(dayData.exercises, weekNum, dayName);
  }

  let html = `<div class="workout-section">`;
  if (dayData.focus) {
    html += `<div class="workout-focus">${dayData.focus}</div>`;
  }

  html += renderExerciseList(dayData.exercises, weekNum, dayName);

  // Complete workout button
  html += `<div class="complete-section">`;
  if (dayCompleted) {
    html += `<div class="workout-completed">\u2713 Workout Completed</div>`;
    html += `<button class="btn-uncomplete" onclick="uncompleteDay(${weekNum}, '${dayName}')">Undo</button>`;
  } else {
    html += `<button class="btn-complete" onclick="completeDay(${weekNum}, '${dayName}')">Complete Workout</button>`;
  }
  html += `</div>`;

  html += `</div>`;
  return html;
}

function renderExerciseList(exercises, weekNum, dayName) {
  const logs = getLogs();
  let html = `<div class="exercise-list">`;

  exercises.forEach((exRef, idx) => {
    const ex = EXERCISES[exRef.exerciseId];
    if (!ex) return;

    const logKey = getExerciseLogKey(weekNum, dayName, exRef.exerciseId);
    const completed = !!logs[logKey];

    html += `<div class="exercise-card">`;
    html += `<div class="exercise-card-header" onclick="toggleExerciseCheck(${weekNum}, '${dayName}', '${exRef.exerciseId}')">`;
    html += `<div class="exercise-check ${completed ? 'checked' : ''}" data-key="${logKey}">`;
    html += completed ? `\u2714` : `\u25A1`;
    html += `</div>`;
    html += `<div class="exercise-info">`;
    html += `<div class="exercise-name">${ex.name}</div>`;
    html += `<div class="exercise-prescription">`;

    if (typeof exRef.sets === 'number' && typeof exRef.reps === 'number') {
      html += `<span class="sets-reps">${exRef.sets} \u00D7 ${exRef.reps}</span>`;
    } else if (typeof exRef.sets === 'number') {
      html += `<span class="sets-reps">${exRef.sets} \u00D7 ${exRef.reps}</span>`;
    } else {
      html += `<span class="sets-reps">${exRef.reps}</span>`;
    }

    if (exRef.rest && exRef.rest !== "\u2014" && exRef.rest !== "–") {
      html += `<span class="rest-time">Rest: ${exRef.rest}</span>`;
    }
    if (exRef.effort && exRef.effort !== "\u2014") {
      html += `<span class="effort">Effort: ${exRef.effort}</span>`;
    }

    html += `</div>`;
    html += `</div>`;
    html += `</div>`;

    html += renderExerciseDetails(ex, weekNum, dayName);
    html += `</div>`;
  });

  html += `</div>`;
  return html;
}

function renderExerciseDetails(ex, weekNum, dayName) {
  const isOpen = exerciseDetailsOpen[ex.name];
  const toggleIcon = isOpen ? "\u25B2" : "\u25BC";

  let html = `<div class="exercise-details-wrapper">`;
  html += `<button class="exercise-details-toggle" onclick="toggleDetails('${ex.name}')">`;
  html += `${toggleIcon} Exercise Details`;
  html += `</button>`;

  if (isOpen) {
    html += `<div class="exercise-details">`;

    if (ex.setup) {
      html += `<div class="detail-section"><strong>Setup</strong><p>${ex.setup}</p></div>`;
    }
    if (ex.execution_steps && ex.execution_steps.length > 0) {
      html += `<div class="detail-section"><strong>Execution</strong><ol>`;
      ex.execution_steps.forEach(step => {
        html += `<li>${step}</li>`;
      });
      html += `</ol></div>`;
    }
    if (ex.breathing) {
      html += `<div class="detail-section"><strong>Breathing</strong><p>${ex.breathing}</p></div>`;
    }
    if (ex.key_cues && ex.key_cues.length > 0) {
      html += `<div class="detail-section"><strong>Key Cues</strong><ul>`;
      ex.key_cues.forEach(cue => {
        html += `<li>${cue}</li>`;
      });
      html += `</ul></div>`;
    }
    if (ex.common_mistakes && ex.common_mistakes.length > 0) {
      html += `<div class="detail-section"><strong>Common Mistakes</strong><ul>`;
      ex.common_mistakes.forEach(mistake => {
        html += `<li>${mistake}</li>`;
      });
      html += `</ul></div>`;
    }

    html += `</div>`;
  }

  html += `</div>`;
  return html;
}

function updateCheckboxes() {
  const logs = getLogs();
  document.querySelectorAll(".exercise-check").forEach(el => {
    const key = el.dataset.key;
    el.classList.toggle("checked", !!logs[key]);
    el.textContent = logs[key] ? "\u2714" : "\u25A1";
  });
}

function toggleExerciseCheck(weekNum, dayName, exerciseId) {
  const logs = getLogs();
  const key = getExerciseLogKey(weekNum, dayName, exerciseId);
  if (logs[key]) {
    delete logs[key];
  } else {
    logs[key] = true;
  }
  saveLog(logs);
  // Re-render the current view
  if (currentView === "today") renderToday(document.getElementById("main-content"));
  else if (currentView === "program") renderDayView(weekNum, dayName);
}

function completeDay(weekNum, dayName) {
  const logs = getLogs();
  logs[logKey(weekNum, dayName)] = { completed: true, date: new Date().toISOString() };
  // Also mark all exercises in the day as done
  const weekData = getWeekData(weekNum);
  const dayData = weekData.days[dayName];
  if (dayData.exercises) {
    dayData.exercises.forEach(exRef => {
      logs[getExerciseLogKey(weekNum, dayName, exRef.exerciseId)] = true;
    });
  }
  saveLog(logs);
  if (currentView === "today") renderToday(document.getElementById("main-content"));
  else if (currentView === "program") renderDayView(weekNum, dayName);
}

function uncompleteDay(weekNum, dayName) {
  const logs = getLogs();
  delete logs[logKey(weekNum, dayName)];
  const weekData = getWeekData(weekNum);
  const dayData = weekData ? weekData.days[dayName] : null;
  if (dayData && dayData.exercises) {
    dayData.exercises.forEach(exRef => {
      delete logs[getExerciseLogKey(weekNum, dayName, exRef.exerciseId)];
    });
  }
  saveLog(logs);
  if (currentView === "today") renderToday(document.getElementById("main-content"));
  else if (currentView === "program") renderDayView(weekNum, dayName);
}

function toggleDetails(exerciseName) {
  exerciseDetailsOpen[exerciseName] = !exerciseDetailsOpen[exerciseName];
  render();
}

// ---- PROGRAM VIEW ----

function renderProgram(container) {
  let html = `<div class="program-view">`;

  // Week selector at top
  html += `<div class="week-selector">`;
  html += `<button class="week-nav-btn" onclick="programNavigateWeek(-1)">&#8249;</button>`;
  html += `<span class="week-label">WEEK ${selectedWeek || 1} OF ${PROGRAM.totalWeeks}</span>`;
  html += `<button class="week-nav-btn" onclick="programNavigateWeek(1)">&#8250;</button>`;
  html += `<button class="btn-jump-week" onclick="showWeekPicker()">Jump to Week</button>`;
  html += `</div>`;

  // Week info
  const weekNum = selectedWeek || 1;
  const weekData = getWeekData(weekNum);
  const phase = getPhaseForWeek(weekNum);

  if (weekData && phase) {
    html += `<div class="program-week-header">`;
    html += `<div class="week-badge">${weekData.label} ${weekData.isDeload ? '\u21E9 DELOAD' : ''}${weekData.isTaper ? '\u2B50 TAPER' : ''}</div>`;
    html += `<div class="phase-tag">${phase.name}</div>`;
    html += `</div>`;
  }

  // Day pills
  html += `<div class="day-pills">`;
  if (weekData) {
    DAYS.forEach(d => {
      const dd = weekData.days[d];
      const logs = getLogs();
      const completed = !!logs[logKey(weekNum, d)];
      let pillClass = "day-pill";
      if (d === selectedDay) pillClass += " selected";
      if (dd.type === "rest") pillClass += " rest";
      else if (dd.type === "recovery") pillClass += " recovery";
      else if (dd.type === "test") pillClass += " test";
      if (completed) pillClass += " completed";
      html += `<button class="${pillClass}" onclick="programSelectDay(${weekNum}, '${d}')">${d}${completed ? '\u2713' : ''}</button>`;
    });
  }
  html += `</div>`;

  // Content area — show workout if day is selected, otherwise show phases overview
  if (selectedDay) {
    const dayData = weekData ? weekData.days[selectedDay] : null;
    if (dayData) {
      html += renderDayContent(dayData, weekNum, selectedDay);
    }
  } else {
    // Show phases overview
    html += `<div class="phases-list">`;
    PROGRAM.phases.forEach(phase => {
      const weekRange = `${phase.weeks[0]}${phase.weeks.length > 1 ? '–' + phase.weeks[phase.weeks.length - 1] : ''}`;
      const isActive = phase.weeks.includes(weekNum);
      html += `<div class="phase-card ${isActive ? 'active' : ''}" onclick="programSelectPhase('${phase.id}')">`;
      html += `<div class="phase-card-name">${phase.name}</div>`;
      html += `<div class="phase-card-desc">${phase.description}</div>`;
      html += `<div class="phase-card-weeks">Week ${weekRange}</div>`;
      html += `</div>`;
    });
    html += `</div>`;
  }

  html += `</div>`;
  container.innerHTML = html;
  updateCheckboxes();
}

function programNavigateWeek(dir) {
  selectedWeek = Math.max(1, Math.min(PROGRAM.totalWeeks, (selectedWeek || 1) + dir));
  selectedDay = null;
  renderProgram(document.getElementById("main-content"));
}

function programSelectDay(weekNum, day) {
  selectedWeek = weekNum;
  selectedDay = day;
  renderProgram(document.getElementById("main-content"));
}

function programSelectPhase(phaseId) {
  const phase = PROGRAM.phases.find(p => p.id === phaseId);
  if (phase && phase.weeks.length > 0) {
    selectedWeek = phase.weeks[0];
    selectedDay = null;
    renderProgram(document.getElementById("main-content"));
  }
}

function renderDayView(weekNum, dayName) {
  selectedWeek = weekNum;
  selectedDay = dayName;
  renderProgram(document.getElementById("main-content"));
}

function showWeekPicker() {
  const picker = document.getElementById("week-picker-modal");
  picker.classList.add("show");
  let html = `<div class="week-picker-grid">`;
  for (let i = 1; i <= PROGRAM.totalWeeks; i++) {
    const wd = getWeekData(i);
    const phase = getPhaseForWeek(i);
    const label = wd ? wd.label : `Week ${i}`;
    const phaseLabel = phase ? phase.name : '';
    html += `<button class="week-picker-btn" onclick="pickWeek(${i})">`;
    html += `<div class="week-picker-num">${i}</div>`;
    const shortLabel = wd ? wd.label.replace(/^Week\s+/i, '').replace(/\s*—\s*.*/, '') : `${i}`;
    html += `<div class="week-picker-label">${shortLabel}</div>`;
    if (phaseLabel) html += `<div class="week-picker-phase">${phaseLabel}</div>`;
    html += `</button>`;
  }
  html += `</div>`;
  document.getElementById("week-picker-content").innerHTML = html;
}

function pickWeek(weekNum) {
  selectedWeek = weekNum;
  selectedDay = null;
  document.getElementById("week-picker-modal").classList.remove("show");
  renderProgram(document.getElementById("main-content"));
}

// ---- EXERCISES VIEW ----

function renderExercisesList(container) {
  // Group exercises by category
  const categories = {};
  Object.values(EXERCISES).forEach(ex => {
    const cat = ex.category || "other";
    if (!categories[cat]) categories[cat] = [];
    categories[cat].push(ex);
  });

  const categoryLabels = {
    "jumping": "\u2744 Jumping",
    "plyometrics": "\u26A1 Plyometrics",
    "strength": "\ud83d\udcaa Strength",
    "olympic-lifts": "\ud83c\udfcf Olympic Lifts",
    "sprinting": "\ud83c\udfc3 Sprinting",
    "isometric": "\ud83d\udd34 Isometric",
    "recovery": "\ud83c\udf3f Recovery",
    "testing": "\ud83d\udcca Testing",
    "other": "\u2753 Other",
  };

  let html = `<div class="exercises-view">`;

  // Search
  html += `<div class="search-bar">`;
  html += `<input type="text" id="exercise-search" placeholder="Search exercises..." oninput="filterExercises(this.value)" />`;
  html += `</div>`;

  html += `<div id="exercises-list">`;
  Object.keys(categories).forEach(cat => {
    html += `<div class="exercise-category" data-category="${cat}">`;
    html += `<div class="category-header">${categoryLabels[cat] || cat}</div>`;
    categories[cat].forEach(ex => {
      html += `<div class="exercise-item" onclick="showExerciseDetail('${ex.name}')">`;
      html += `<div class="exercise-item-name">${ex.name}</div>`;
      html += `<div class="exercise-item-equip">${ex.equipment || ''}</div>`;
      html += `</div>`;
    });
    html += `</div>`;
  });
  html += `</div>`;

  html += `</div>`;
  container.innerHTML = html;
}

function filterExercises(query) {
  const q = query.toLowerCase();
  document.querySelectorAll(".exercise-category").forEach(cat => {
    const items = cat.querySelectorAll(".exercise-item");
    let anyVisible = false;
    items.forEach(item => {
      const name = item.querySelector(".exercise-item-name").textContent.toLowerCase();
      const visible = !q || name.includes(q);
      item.style.display = visible ? "" : "none";
      if (visible) anyVisible = true;
    });
    cat.style.display = anyVisible ? "" : "none";
    if (anyVisible) {
      cat.querySelector(".category-header").style.display = "";
    }
  });
}

function showExerciseDetail(exerciseName) {
  const ex = Object.values(EXERCISES).find(e => e.name === exerciseName);
  if (!ex) return;

  const main = document.getElementById("main-content");
  let html = `<div class="exercise-detail-view">`;
  html += `<button class="back-btn" onclick="renderExercisesList(document.getElementById('main-content'))">&#8592; Back</button>`;
  html += `<div class="exercise-detail-header">`;
  html += `<div class="exercise-detail-name">${ex.name}</div>`;
  if (ex.equipment) html += `<div class="exercise-detail-equip">Equipment: ${ex.equipment}</div>`;
  html += `</div>`;

  if (ex.setup) {
    html += `<div class="detail-section"><strong>Setup</strong><p>${ex.setup}</p></div>`;
  }
  if (ex.execution_steps && ex.execution_steps.length > 0) {
    html += `<div class="detail-section"><strong>Execution</strong><ol>`;
    ex.execution_steps.forEach(step => { html += `<li>${step}</li>`; });
    html += `</ol></div>`;
  }
  if (ex.breathing) {
    html += `<div class="detail-section"><strong>Breathing</strong><p>${ex.breathing}</p></div>`;
  }
  if (ex.key_cues && ex.key_cues.length > 0) {
    html += `<div class="detail-section"><strong>Key Cues</strong><ul>`;
    ex.key_cues.forEach(cue => { html += `<li>${cue}</li>`; });
    html += `</ul></div>`;
  }
  if (ex.common_mistakes && ex.common_mistakes.length > 0) {
    html += `<div class="detail-section"><strong>Common Mistakes</strong><ul>`;
    ex.common_mistakes.forEach(m => { html += `<li>${m}</li>`; });
    html += `</ul></div>`;
  }

  html += `</div>`;
  main.innerHTML = html;
}

// ---- Settings ----

function showSettings() {
  const modal = document.getElementById("settings-modal");
  modal.classList.add("show");
  const startDate = localStorage.getItem("jp_startDate") || "";
  document.getElementById("start-date-input").value = startDate;
}

function saveStartDate() {
  const val = document.getElementById("start-date-input").value;
  if (val) localStorage.setItem("jp_startDate", val);
  document.getElementById("settings-modal").classList.remove("show");
  render();
}

function resetProgress() {
  if (confirm("Reset all progress? This cannot be undone.")) {
    localStorage.removeItem("jp_logs");
    render();
  }
}

// ---- Init ----

document.addEventListener("DOMContentLoaded", () => {
  selectedWeek = getCurrentWeekFromProgress();
  selectedDay = getCurrentDayOfWeek();
  render();

  // Close modals on backdrop click
  document.getElementById("week-picker-modal").addEventListener("click", (e) => {
    if (e.target.id === "week-picker-modal") {
      e.target.classList.remove("show");
    }
  });
  document.getElementById("settings-modal").addEventListener("click", (e) => {
    if (e.target.id === "settings-modal") {
      e.target.classList.remove("show");
    }
  });

  // Nav clicks
  document.querySelectorAll(".nav-item").forEach(el => {
    el.addEventListener("click", () => {
      currentView = el.dataset.view;
      if (currentView === "today") {
        selectedWeek = getCurrentWeekFromProgress();
        selectedDay = getCurrentDayOfWeek();
      }
      render();
    });
  });

  // Settings button
  document.getElementById("settings-btn").addEventListener("click", showSettings);
});
