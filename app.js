const PRELIMS_DATE = localDate("2027-05-23");
const MAINS_DATE = localDate("2027-08-20");

const NAV_ITEMS = [
  ["dashboard", "Dashboard"],
  ["personalize", "Personalize"],
  ["plan", "Plan"],
  ["daily", "Daily Log"],
  ["mocks", "Mocks"],
  ["revision", "Revision"],
  ["current", "Current Affairs"],
  ["writing", "Essay"],
  ["reference", "Reference"],
  ["settings", "Settings"],
];

const SUBJECTS = [
  "Polity",
  "History",
  "Geography",
  "Economy",
  "Environment",
  "Science and Tech",
  "Society",
  "International Relations",
  "Internal Security",
  "Disaster Management",
  "Ethics",
  "Essay",
  "CSAT",
  "Maths Optional",
  "Current Affairs",
];

const PHASES = [
  {
    key: "foundation",
    label: "Foundation",
    start: "2026-06-22",
    end: "2027-01-17",
    intro:
      "Static GS is built here. Two large subjects run in parallel while current affairs continues every day.",
    blocks: [
      {
        title: "Block A - Polity and Geography",
        range: "22 Jun - 19 Sep 2026",
        estimatedHours: 270,
        items: [
          "Polity lectures 1-15: Constitution-making, Preamble, Citizenship, Fundamental Rights",
          "Polity lectures 16-30: DPSP, Fundamental Duties, Union and State Executive, Legislature",
          "Polity lectures 31-45: Judiciary, Constitutional Bodies, Centre-State Relations, Amendments",
          "Subhash Kashyap: Our Constitution, full read-through with margin notes",
          "Subhash Kashyap: Our Parliament, full read-through with margin notes",
          "NCERT Geography Class 6-12: first read",
          "Geography lectures: Physical Geography, climate, landforms, oceanography",
          "Geography lectures: Indian Geography, rivers, soils, agriculture, resources",
          "PYQ drill: last 10 years, Polity and Geography",
          "Block revision: 3-day rapid re-read of own notes",
        ],
      },
      {
        title: "Block B - History and Economy",
        range: "21 Sep - 13 Dec 2026",
        estimatedHours: 240,
        items: [
          "NCERT History: Ancient, old NCERT or R.S. Sharma",
          "NCERT History: Medieval, Satish Chandra",
          "NCERT History: Modern and Freedom Struggle, Bipan Chandra",
          "History lectures: Ancient and Medieval",
          "History lectures: Modern and Freedom Struggle",
          "Art and Culture: Nitin Singhania or equivalent",
          "NCERT Economics Class 9-12, only if basic concepts need a reset",
          "Economy lectures: basics, National Income, Money and Banking",
          "Economy lectures: Budget, Fiscal Policy, External Sector, Inclusive Growth",
          "PYQ drill: last 10 years, History and Economy",
          "Block revision: rapid re-read of own notes",
        ],
      },
      {
        title: "Block C - Science, Environment and Allied Topics",
        range: "14 Dec 2026 - 17 Jan 2027",
        estimatedHours: 105,
        items: [
          "Science and Tech lectures: core concepts plus current applications",
          "Science and Tech: Space, Defence, IT and emerging-tech current-affairs folder",
          "Environment and Ecology lectures, Shankar IAS or equivalent",
          "Society: concise notes",
          "International Relations: concise notes",
          "Internal Security: concise notes",
          "Disaster Management: concise notes",
          "PYQ drill: Science, Environment, Society, IR and Security",
          "Full Foundation revision: one consolidated pass across all subjects",
        ],
      },
    ],
  },
  {
    key: "preprelims",
    label: "Pre-Prelims",
    start: "2027-01-18",
    end: "2027-05-22",
    intro:
      "The job here is score conversion: close gaps, build mock temperament, and revise from the error log.",
    blocks: [
      {
        title: "Consolidation",
        range: "18 Jan - 14 Feb 2027",
        estimatedHours: 80,
        items: [
          "Clear pending lecture backlog from Foundation",
          "Attempt first full-length Prelims mock and record baseline",
          "Start CSAT practice: one set every two days",
          "Start GS Mains answer writing: 3 answers per week minimum",
        ],
      },
      {
        title: "Test Series and Revision",
        range: "15 Feb - 16 May 2027",
        estimatedHours: 290,
        items: [
          "NCERT revision cycle 1 across all subjects",
          "Standard-book notes revision cycle 1",
          "Current affairs compilation: first revision pass for trailing 15-18 months",
          "Attempt 10+ full-length Prelims mocks with error log",
          "CSAT: consistently score 150+/200 in mocks",
          "NCERT and notes revision cycle 2 for weak areas",
          "Current affairs compilation: second revision pass",
        ],
      },
      {
        title: "Final Week",
        range: "17 - 22 May 2027",
        estimatedHours: 30,
        items: [
          "Revision only: no new topics and no new sources",
          "Download admit card and confirm exam centre logistics",
          "Light sectional tests only after 20 May; full rest the evening before exam",
        ],
      },
    ],
  },
  {
    key: "mains",
    label: "Mains Sprint",
    start: "2027-05-24",
    end: "2027-08-19",
    intro:
      "GS1-4 and Essay move into production mode. Optional needs protected hours alongside this sprint.",
    blocks: [
      {
        title: "Post-Prelims to Mains",
        range: "24 May - 19 Aug 2027",
        estimatedHours: 300,
        items: [
          "Take a short 2-3 day recoup break immediately after Prelims",
          "Map GS1-4 syllabus and freeze source list",
          "Ethics GS4: theory plus case-study practice deep dive",
          "Ramp answer writing from 10 to 20 questions per day",
          "Write first full essay and finalize personal structure template",
          "Write 6+ further full essays, 2 per week from July",
          "Rebuild current affairs as a thematic Mains compilation",
          "Attempt 5+ full-length Mains tests across GS and Essay",
          "Compile value-addition bank: quotes, data, diagrams and case studies",
          "Final 2 weeks: pure revision plus speed-writing practice",
        ],
      },
    ],
  },
];

const ROUTINES = [
  {
    title: "Foundation Lecture Day",
    lines: [
      ["2.5 hr", "Watch lecture and make structured notes"],
      ["1 hr", "Current affairs from one newspaper"],
      ["45 min", "Revise yesterday's reading subject"],
    ],
  },
  {
    title: "Foundation Reading Day",
    lines: [
      ["2-2.5 hr", "NCERT or standard book with notes"],
      ["1 hr", "Current affairs"],
      ["45 min", "Prior lecture notes and PYQs"],
    ],
  },
  {
    title: "Prelims Revision Day",
    lines: [
      ["2 hr", "Static revision from error log"],
      ["1.5 hr", "Mock analysis or sectional practice"],
      ["45 min", "CSAT alternate-day practice"],
    ],
  },
  {
    title: "Mains Sprint Day",
    lines: [
      ["2 hr", "Answer writing, rotating GS papers"],
      ["1 hr", "Current affairs, Mains angle"],
      ["1-1.5 hr", "Essay or Ethics case studies"],
    ],
  },
];

const RESOURCES = [
  ["Polity", "Subhash Kashyap: Our Constitution and Our Parliament"],
  ["History", "Old NCERT, R.S. Sharma, Satish Chandra, Bipan Chandra, Nitin Singhania"],
  ["Geography", "NCERT Class 6-12, G.C. Leong or Majid Husain"],
  ["Economy", "NCERT Class 9-12 if needed, Ramesh Singh or Sanjiv Verma"],
  ["Science and Tech", "Current-affairs-driven with topic folders"],
  ["Environment", "Shankar IAS Environment"],
  ["CSAT", "Practice sets for numeracy, reasoning and comprehension"],
  ["Ethics", "Lexicon or standard GS4 source after Prelims"],
];

const els = {};
let session = null;
let state = null;
let activeTab = "dashboard";
let selectedPhase = "foundation";
let filters = {
  planQuery: "",
  planStatus: "all",
  currentQuery: "",
};

document.addEventListener("DOMContentLoaded", () => {
  els.loading = document.querySelector("#loading-screen");
  els.auth = document.querySelector("#auth-screen");
  els.app = document.querySelector("#app-shell");
  els.tabs = document.querySelector("#main-tabs");
  els.main = document.querySelector("#main-content");
  els.user = document.querySelector("#user-label");
  els.toast = document.querySelector("#toast");
  els.importFile = document.querySelector("#import-file");

  document.querySelector("#login-form").addEventListener("submit", login);
  document.querySelector("#signup-form").addEventListener("submit", signup);
  document.querySelector("#show-login").addEventListener("click", () => setAuthMode("login"));
  document.querySelector("#show-signup").addEventListener("click", () => setAuthMode("signup"));
  document.querySelector("#logout-button").addEventListener("click", logout);
  document.addEventListener("click", handleClick);
  document.addEventListener("change", handleChange);
  document.addEventListener("submit", handleSubmit);

  bootstrap();
});

async function bootstrap() {
  try {
    const response = await fetch("/api/session");
    if (!response.ok) {
      showAuth();
      return;
    }
    const data = await response.json();
    startApp(data.user);
  } catch (error) {
    showAuth("Could not reach the planner server.");
  }
}

async function login(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const errorEl = document.querySelector("#login-error");
  errorEl.textContent = "";

  const payload = Object.fromEntries(new FormData(form).entries());
  const button = form.querySelector("button");
  button.disabled = true;
  button.textContent = "Signing in...";

  try {
    const response = await fetch("/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || "Login failed.");
    form.reset();
    startApp(data.user);
  } catch (error) {
    errorEl.textContent = error.message;
  } finally {
    button.disabled = false;
    button.textContent = "Sign In";
  }
}

async function signup(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const errorEl = document.querySelector("#signup-error");
  errorEl.textContent = "";

  const payload = Object.fromEntries(new FormData(form).entries());
  const button = form.querySelector("button");
  button.disabled = true;
  button.textContent = "Creating...";

  try {
    const response = await fetch("/api/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || "Signup failed.");
    form.reset();
    startApp(data.user);
  } catch (error) {
    errorEl.textContent = error.message;
  } finally {
    button.disabled = false;
    button.textContent = "Create Account";
  }
}

function setAuthMode(mode) {
  const loginForm = document.querySelector("#login-form");
  const signupForm = document.querySelector("#signup-form");
  const loginButton = document.querySelector("#show-login");
  const signupButton = document.querySelector("#show-signup");
  const signup = mode === "signup";

  loginForm.classList.toggle("hidden", signup);
  signupForm.classList.toggle("hidden", !signup);
  loginButton.classList.toggle("active", !signup);
  signupButton.classList.toggle("active", signup);
  document.querySelector("#login-error").textContent = "";
  document.querySelector("#signup-error").textContent = "";
}

async function logout() {
  await fetch("/api/logout", { method: "POST" }).catch(() => {});
  session = null;
  state = null;
  showAuth();
}

function startApp(user) {
  session = user;
  state = loadState(user.username);
  els.user.textContent = user.username;
  els.loading.classList.add("hidden");
  els.auth.classList.add("hidden");
  els.app.classList.remove("hidden");
  render();
}

function showAuth(message = "") {
  els.loading.classList.add("hidden");
  els.app.classList.add("hidden");
  els.auth.classList.remove("hidden");
  setAuthMode("login");
  document.querySelector("#login-error").textContent = message;
}

function storageKey(username) {
  return `upsc-planner:v1:${username}`;
}

function defaultState() {
  return {
    version: 1,
    checklist: {},
    customTasks: {},
    hiddenTasks: {},
    studyLogs: [],
    mocks: [],
    revisions: [],
    currentAffairs: [],
    writing: [],
    settings: {
      dailyHoursTarget: 5,
      weeklyHoursTarget: 30,
      weeklyAnswerTarget: 35,
      gsHoursPerDay: 5,
      gsStudyDaysPerWeek: 6,
      personalPlanStart: "2026-06-22",
    },
  };
}

function loadState(username) {
  const base = defaultState();
  try {
    const raw = localStorage.getItem(storageKey(username));
    if (!raw) return base;
    return normalizeState({ ...base, ...JSON.parse(raw) });
  } catch (error) {
    return base;
  }
}

function normalizeState(input) {
  const base = defaultState();
  const output = { ...base, ...input };
  output.checklist = output.checklist || {};
  output.customTasks = output.customTasks || {};
  output.hiddenTasks = output.hiddenTasks || {};
  output.studyLogs = Array.isArray(output.studyLogs) ? output.studyLogs : [];
  output.mocks = Array.isArray(output.mocks) ? output.mocks : [];
  output.revisions = Array.isArray(output.revisions) ? output.revisions : [];
  output.currentAffairs = Array.isArray(output.currentAffairs)
    ? output.currentAffairs
    : [];
  output.writing = Array.isArray(output.writing) ? output.writing : [];
  output.settings = { ...base.settings, ...(output.settings || {}) };
  return output;
}

function saveState() {
  localStorage.setItem(storageKey(session.username), JSON.stringify(state));
}

function render() {
  renderTabs();
  const renderer = {
    dashboard: renderDashboard,
    personalize: renderPersonalize,
    plan: renderPlan,
    daily: renderDaily,
    mocks: renderMocks,
    revision: renderRevision,
    current: renderCurrentAffairs,
    writing: renderWriting,
    reference: renderReference,
    settings: renderSettings,
  }[activeTab];
  els.main.innerHTML = renderer ? renderer() : renderDashboard();
}

function renderTabs() {
  els.tabs.innerHTML = NAV_ITEMS.map(
    ([key, label]) =>
      `<button class="tab-button ${key === activeTab ? "active" : ""}" type="button" data-action="nav" data-tab="${key}">${label}</button>`,
  ).join("");
}

function renderDashboard() {
  const progress = overallProgress();
  const phase = currentPhase();
  const personal = personalPlanSummary();
  const weekHours = hoursInRange(startOfWeek(new Date()), new Date());
  const todayHours = hoursInRange(new Date(), new Date());
  const due = dueRevisions();
  const mockAverage = averageMockScore();
  const next = nextTasks(phase.key, 7);

  return `
    <section class="section-head">
      <div>
        <h2>Dashboard</h2>
        <p>${escapeHtml(phase.label)} phase - ${escapeHtml(phaseText(phase))}</p>
      </div>
      <span class="status-pill gold">${formatDate(new Date())}</span>
    </section>

    <section class="grid four">
      ${metricCard("Prelims", daysUntil(PRELIMS_DATE), "days left")}
      ${metricCard("Mains", daysUntil(MAINS_DATE), "days left")}
      ${metricCard("Progress", `${progress.percent}%`, `${progress.done}/${progress.total} tasks`)}
      ${metricCard("GS Capacity", `${formatNumber(personal.weeklyCapacity)} hr`, `${formatNumber(personal.hoursPerDay)} hr/day excluding Optional`)}
    </section>

    <section class="panel" style="margin-top:16px">
      <div class="note-title">
        <strong>Overall Checklist</strong>
        <span class="meta">${progress.percent}% complete</span>
      </div>
      <div class="progress-track"><div class="progress-fill" style="width:${progress.percent}%"></div></div>
    </section>

    <section class="grid two" style="margin-top:16px">
      <div class="list-card">
        <h3>Next Tasks</h3>
        ${next.length ? `<ul>${next.map((task) => `<li>${escapeHtml(task.text)} <span class="task-tag">${escapeHtml(task.phase)}</span></li>`).join("")}</ul>` : empty("All planned tasks are checked.")}
      </div>
      <div class="list-card">
        <h3>Revision Due</h3>
        ${due.length ? `<ul>${due.slice(0, 7).map((item) => `<li>${escapeHtml(item.topic)} <span class="status-pill due">${escapeHtml(item.subject)}</span></li>`).join("")}</ul>` : empty("No revision due today.")}
      </div>
    </section>

    <section class="grid three" style="margin-top:16px">
      <div class="metric-card">
        <span class="label">Today</span>
        <div class="value">${formatNumber(todayHours)} hr</div>
        <p class="subtext">Target ${formatNumber(personal.hoursPerDay)} hr</p>
      </div>
      <div class="metric-card">
        <span class="label">Mock Average</span>
        <div class="value">${mockAverage ? `${mockAverage}%` : "--"}</div>
        <p class="subtext">Across recorded mocks</p>
      </div>
      <div class="metric-card">
        <span class="label">Writing</span>
        <div class="value">${weeklyWritingCount()}</div>
        <p class="subtext">Entries this week</p>
      </div>
    </section>

    <section class="panel" style="margin-top:16px">
      <h3>Quick Study Log</h3>
      ${studyLogForm("quick-log")}
    </section>
  `;
}

function renderPersonalize() {
  const personal = personalPlanSummary();
  const rows = personalizedSchedule();
  const finish = rows.length ? rows[rows.length - 1].finish : null;
  const status = finish ? finishStatus(finish) : "Enter study hours to build your plan.";

  return `
    <section class="section-head">
      <div>
        <h2>Make Plan Personalized</h2>
        <p>Enter only GS and Essay time. Keep Maths Optional outside this number.</p>
      </div>
    </section>

    <section class="panel">
      <h3>Your Available Time</h3>
      <form class="wide-form" data-form="personal-plan">
        <label>GS/Essay Hours Per Day<input name="gsHoursPerDay" type="number" min="0.5" max="16" step="0.25" value="${escapeAttr(personal.hoursPerDay)}" required></label>
        <label>Study Days Per Week<input name="gsStudyDaysPerWeek" type="number" min="1" max="7" step="1" value="${escapeAttr(personal.studyDaysPerWeek)}" required></label>
        <label>Start Date<input name="personalPlanStart" type="date" value="${escapeAttr(personal.startDate)}" required></label>
        <div class="form-actions"><button class="primary-button" type="submit">Update Plan</button></div>
      </form>
    </section>

    <section class="grid four" style="margin-top:16px">
      ${metricCard("Daily GS/Essay", `${formatNumber(personal.hoursPerDay)} hr`, "Optional excluded")}
      ${metricCard("Weekly Capacity", `${formatNumber(personal.weeklyCapacity)} hr`, `${personal.studyDaysPerWeek} study days`)}
      ${metricCard("Hours Left", `${formatNumber(personal.remainingHours)} hr`, "Across visible plan tasks")}
      ${metricCard("Projected Finish", finish ? formatDate(finish) : "--", status)}
    </section>

    <section class="panel" style="margin-top:16px">
      <h3>Personalized Timeline</h3>
      ${personal.weeklyCapacity > 0 ? personalizedScheduleTable(rows) : empty("Enter hours above to generate your timeline.")}
    </section>
  `;
}

function renderPlan() {
  const phase = PHASES.find((item) => item.key === selectedPhase) || PHASES[0];
  const phaseRows = personalizedSchedule().filter((row) => row.phaseKey === phase.key);
  const phaseHours = phaseRows.reduce((sum, row) => sum + row.remainingHours, 0);
  const phaseFinish = phaseRows.length ? phaseRows[phaseRows.length - 1].finish : null;
  return `
    <section class="section-head">
      <div>
        <h2>Preparation Plan</h2>
        <p>${escapeHtml(phase.intro)}</p>
      </div>
    </section>
    <div class="phase-switcher">
      ${PHASES.map((item) => `<button class="phase-button ${item.key === selectedPhase ? "active" : ""}" type="button" data-action="select-phase" data-phase="${item.key}">${escapeHtml(item.label)}</button>`).join("")}
    </div>
    <section class="personal-plan-strip">
      <div>
        <strong>Personalized pace</strong>
        <span>${formatNumber(personalPlanSummary().weeklyCapacity)} GS/Essay hours per week, Optional excluded.</span>
      </div>
      <div>
        <strong>${formatNumber(phaseHours)} hr left</strong>
        <span>${phaseFinish ? `Projected phase finish: ${formatDate(phaseFinish)}` : "No remaining workload."}</span>
      </div>
      <button class="small-button" type="button" data-action="nav" data-tab="personalize">Edit Hours</button>
    </section>
    <form class="toolbar" data-form="plan-filter">
      <input name="query" placeholder="Search tasks" value="${escapeAttr(filters.planQuery)}">
      <select name="status">
        ${option("all", "All tasks", filters.planStatus)}
        ${option("open", "Open only", filters.planStatus)}
        ${option("done", "Done only", filters.planStatus)}
      </select>
      <button class="secondary-button" type="submit">Apply</button>
    </form>
    ${phase.blocks.map((block, index) => renderBlock(phase, block, index)).join("")}
  `;
}

function renderBlock(phase, block, blockIndex) {
  const records = blockRecords(phase, block, blockIndex).filter(matchesPlanFilter);
  const removed = hiddenBlockRecords(phase, block, blockIndex);
  const progress = blockProgress(phase, blockIndex);
  const schedule = scheduleForBlock(phase.key, blockIndex);
  const key = blockKey(phase.key, blockIndex);
  return `
    <article class="block">
      <div class="block-head">
        <div>
          <h3>${escapeHtml(block.title)}</h3>
          <div class="range">${escapeHtml(block.range)}</div>
          ${schedule ? `<div class="personal-meta">Personalized: ${formatNumber(schedule.remainingHours)} hr left, ${formatNumber(schedule.tasksPerWeek)} tasks/week, finish by ${formatDate(schedule.finish)}</div>` : ""}
        </div>
        <div>
          <span class="status-pill good">${progress.done}/${progress.total}</span>
        </div>
      </div>
      <div class="block-body">
        ${records.length ? records.map(renderTaskRow).join("") : empty("No tasks match this filter.")}
        <form class="inline-form" data-form="custom-task" data-phase="${phase.key}" data-block="${blockIndex}">
          <input name="text" placeholder="Add a custom task to this block" required>
          <button class="small-button" type="submit">Add</button>
        </form>
        ${removed.length ? `
          <details class="removed-tasks">
            <summary>${removed.length} removed default task${removed.length === 1 ? "" : "s"}</summary>
            ${removed.map((task) => `
              <div class="removed-task-row">
                <span>${escapeHtml(task.text)}</span>
                <button class="small-button" type="button" data-action="restore-task" data-id="${task.id}">Restore</button>
              </div>
            `).join("")}
          </details>
        ` : ""}
        <input type="hidden" value="${escapeAttr(key)}">
      </div>
    </article>
  `;
}

function renderTaskRow(record) {
  const checked = record.done ? "checked" : "";
  const done = record.done ? "done" : "";
  const deleteButton = record.custom
    ? `<button class="small-button" type="button" data-action="delete-custom" data-key="${record.blockKey}" data-id="${record.id}">Delete</button>`
    : `<button class="small-button" type="button" data-action="hide-task" data-id="${record.id}">Remove</button>`;
  const action = record.custom ? "toggle-custom" : "toggle-check";
  const data = record.custom
    ? `data-key="${record.blockKey}" data-id="${record.id}"`
    : `data-id="${record.id}"`;

  return `
    <div class="task-row ${done}">
      <input type="checkbox" ${checked} data-action="${action}" ${data} aria-label="Mark task complete">
      <div class="task-text">${escapeHtml(record.text)}</div>
      ${deleteButton}
    </div>
  `;
}

function renderDaily() {
  const logs = [...state.studyLogs].sort(sortByDateDesc);
  const weekStart = startOfWeek(new Date());
  const subjectRows = subjectSummary(weekStart, new Date());

  return `
    <section class="section-head">
      <div>
        <h2>Daily Study Log</h2>
        <p>Track hours, subject mix and what actually got done.</p>
      </div>
    </section>
    <section class="panel">
      <h3>Add Study Session</h3>
      ${studyLogForm("study-log")}
    </section>
    <section class="grid two" style="margin-top:16px">
      <div class="list-card">
        <h3>This Week by Subject</h3>
        ${subjectRows.length ? `<ul>${subjectRows.map(([subject, hours]) => `<li>${escapeHtml(subject)} <span class="status-pill good">${formatNumber(hours)} hr</span></li>`).join("")}</ul>` : empty("No study sessions logged this week.")}
      </div>
      <div class="list-card">
        <h3>Recent Sessions</h3>
        ${logs.length ? `<ul>${logs.slice(0, 8).map((log) => `<li><strong>${escapeHtml(log.subject)}</strong> - ${formatNumber(log.hours)} hr<br><span class="meta">${escapeHtml(log.activity)} on ${formatDate(log.date)}</span></li>`).join("")}</ul>` : empty("No sessions yet.")}
      </div>
    </section>
    <section class="panel" style="margin-top:16px">
      <h3>All Logs</h3>
      ${studyLogTable(logs)}
    </section>
  `;
}

function renderMocks() {
  const mocks = [...state.mocks].sort(sortByDateDesc);
  return `
    <section class="section-head">
      <div>
        <h2>Mock Test Tracker</h2>
        <p>Record scores, mistakes and the next corrective action.</p>
      </div>
    </section>
    <section class="panel">
      <h3>Add Mock</h3>
      <form class="wide-form" data-form="mock">
        <label>Date<input name="date" type="date" value="${todayISO()}" required></label>
        <label>Paper<select name="paper">${["Prelims GS", "CSAT", "GS1", "GS2", "GS3", "GS4", "Essay"].map((item) => `<option>${item}</option>`).join("")}</select></label>
        <label>Score<input name="score" type="number" min="0" step="0.5" required></label>
        <label>Total<input name="total" type="number" min="1" step="1" value="200" required></label>
        <label class="span-two">Test Name<input name="name" placeholder="Vision FLT 1, sectional polity..." required></label>
        <label class="span-two">Top Mistake<input name="mistake" placeholder="Example: over-attempted polity, poor elimination"></label>
        <label class="span-full">Next Action<textarea name="action" placeholder="What will change before the next mock?"></textarea></label>
        <div class="form-actions span-full"><button class="primary-button" type="submit">Save Mock</button></div>
      </form>
    </section>
    <section class="panel" style="margin-top:16px">
      <h3>Mock History</h3>
      ${mockTable(mocks)}
    </section>
  `;
}

function renderRevision() {
  const due = dueRevisions();
  const upcoming = [...state.revisions]
    .filter((item) => localDate(item.due) > startOfDay(new Date()))
    .sort(sortByDueAsc);

  return `
    <section class="section-head">
      <div>
        <h2>Revision Planner</h2>
        <p>Spaced revision for subjects, weak areas and error-log topics.</p>
      </div>
    </section>
    <section class="panel">
      <h3>Add Revision Topic</h3>
      <form class="wide-form" data-form="revision">
        <label>Topic<input name="topic" placeholder="Fundamental Rights, Monsoon, Inflation..." required></label>
        <label>Subject<select name="subject">${subjectOptions()}</select></label>
        <label>First Due Date<input name="due" type="date" value="${todayISO()}" required></label>
        <label>Source<input name="source" placeholder="Notes, mock error, PYQ"></label>
        <label class="span-full">Notes<textarea name="notes" placeholder="What needs attention?"></textarea></label>
        <div class="form-actions span-full"><button class="primary-button" type="submit">Add Topic</button></div>
      </form>
    </section>
    <section class="grid two" style="margin-top:16px">
      <div class="list-card">
        <h3>Due Now</h3>
        ${revisionList(due, true)}
      </div>
      <div class="list-card">
        <h3>Upcoming</h3>
        ${revisionList(upcoming.slice(0, 10), false)}
      </div>
    </section>
  `;
}

function renderCurrentAffairs() {
  const notes = [...state.currentAffairs]
    .filter((note) => matchesQuery(note, filters.currentQuery, ["title", "source", "gs", "tags", "fact", "angle"]))
    .sort(sortByDateDesc);

  return `
    <section class="section-head">
      <div>
        <h2>Current Affairs</h2>
        <p>Daily notes tagged by GS paper and usable angle.</p>
      </div>
    </section>
    <section class="panel">
      <h3>Add Note</h3>
      <form class="wide-form" data-form="current-affairs">
        <label>Date<input name="date" type="date" value="${todayISO()}" required></label>
        <label>GS Tag<select name="gs">${["GS1", "GS2", "GS3", "GS4", "Essay", "Prelims"].map((item) => `<option>${item}</option>`).join("")}</select></label>
        <label class="span-two">Source<input name="source" placeholder="The Hindu, IE, PIB..." required></label>
        <label class="span-two">Title<input name="title" placeholder="Topic or headline" required></label>
        <label class="span-two">Tags<input name="tags" placeholder="governance, economy, environment"></label>
        <label class="span-two">Fact / Data<textarea name="fact"></textarea></label>
        <label class="span-two">Mains Angle<textarea name="angle"></textarea></label>
        <div class="form-actions span-full"><button class="primary-button" type="submit">Save Note</button></div>
      </form>
    </section>
    <form class="toolbar" data-form="current-filter" style="margin-top:16px">
      <input name="query" placeholder="Search notes" value="${escapeAttr(filters.currentQuery)}">
      <button class="secondary-button" type="submit">Search</button>
      <button class="ghost-button" type="button" data-action="clear-current-filter">Clear</button>
    </form>
    <section class="panel">
      <h3>Notes</h3>
      ${notes.length ? notes.map(renderCurrentNote).join("") : empty("No current affairs notes match this view.")}
    </section>
  `;
}

function renderCurrentNote(note) {
  const tags = String(note.tags || "")
    .split(",")
    .map((tag) => tag.trim())
    .filter(Boolean);

  return `
    <article class="note-row">
      <div class="note-title">
        <strong>${escapeHtml(note.title)}</strong>
        <span class="meta">${formatDate(note.date)} - ${escapeHtml(note.gs)}</span>
      </div>
      <p class="note-body"><b>Source:</b> ${escapeHtml(note.source)}</p>
      ${note.fact ? `<p class="note-body"><b>Fact:</b> ${escapeHtml(note.fact)}</p>` : ""}
      ${note.angle ? `<p class="note-body"><b>Angle:</b> ${escapeHtml(note.angle)}</p>` : ""}
      <div class="tag-list">
        <span class="status-pill gold">${escapeHtml(note.gs)}</span>
        ${tags.map((tag) => `<span class="task-tag">${escapeHtml(tag)}</span>`).join("")}
      </div>
      <div><button class="small-button" type="button" data-action="delete-current" data-id="${note.id}">Delete</button></div>
    </article>
  `;
}

function renderWriting() {
  const entries = [...state.writing].sort(sortByDateDesc);
  return `
    <section class="section-head">
      <div>
        <h2>Essay and Answer Writing</h2>
        <p>Keep essay practice, GS answers and Ethics cases visible.</p>
      </div>
      <span class="status-pill good">${weeklyWritingCount()} this week</span>
    </section>
    <section class="panel">
      <h3>Add Writing Practice</h3>
      <form class="wide-form" data-form="writing">
        <label>Date<input name="date" type="date" value="${todayISO()}" required></label>
        <label>Type<select name="type">${["Essay", "GS Answer", "Ethics Case", "PYQ"].map((item) => `<option>${item}</option>`).join("")}</select></label>
        <label>Paper<select name="paper">${["Essay", "GS1", "GS2", "GS3", "GS4", "Prelims Analysis"].map((item) => `<option>${item}</option>`).join("")}</select></label>
        <label>Score<input name="score" type="number" min="0" step="0.5" placeholder="Optional"></label>
        <label class="span-two">Prompt<input name="prompt" placeholder="Essay theme, GS question, case topic" required></label>
        <label>Words<input name="words" type="number" min="0" step="50" placeholder="1200"></label>
        <label>Minutes<input name="minutes" type="number" min="0" step="5" placeholder="90"></label>
        <label class="span-full">Feedback / Fix<textarea name="feedback" placeholder="Structure, examples, diagrams, conclusion, speed..."></textarea></label>
        <div class="form-actions span-full"><button class="primary-button" type="submit">Save Practice</button></div>
      </form>
    </section>
    <section class="panel" style="margin-top:16px">
      <h3>Writing Log</h3>
      ${writingTable(entries)}
    </section>
  `;
}

function renderReference() {
  const personal = personalPlanSummary();
  const schedule = personalizedSchedule();
  const finish = schedule.length ? schedule[schedule.length - 1].finish : null;
  const routines = personalizedReferenceRoutines(personal.hoursPerDay);
  const phase = currentPhase();
  const phaseRows = schedule.filter((row) => row.phaseKey === phase.key);
  return `
    <section class="section-head">
      <div>
        <h2>Reference</h2>
        <p>Sources, routines and exam timeline adjusted to your personalized GS/Essay hours.</p>
      </div>
      <button class="ghost-button" type="button" data-action="nav" data-tab="personalize">Edit Hours</button>
    </section>
    <section class="grid four">
      ${metricCard("Daily GS/Essay", `${formatNumber(personal.hoursPerDay)} hr`, "Optional excluded")}
      ${metricCard("Weekly Capacity", `${formatNumber(personal.weeklyCapacity)} hr`, `${personal.studyDaysPerWeek} study days/week`)}
      ${metricCard("Workload Left", `${formatNumber(personal.remainingHours)} hr`, "Visible plan tasks")}
      ${metricCard("Projected Finish", finish ? formatDate(finish) : "--", finish ? finishStatus(finish) : "No pending workload")}
    </section>
    <section class="panel" style="margin-top:16px">
      <h3>Current Phase Focus</h3>
      <p class="meta">${escapeHtml(phase.label)} is the active phase. At your present capacity, this phase has ${formatNumber(phaseRows.reduce((sum, row) => sum + row.remainingHours, 0))} estimated hours left.</p>
      ${phaseRows.length ? personalizedScheduleTable(phaseRows) : empty("No pending workload in this phase.")}
    </section>
    <section class="grid two" style="margin-top:16px">
      ${routines.map((routine) => `
        <article class="routine-card">
          <h3>${escapeHtml(routine.title)}</h3>
          <p class="meta">${escapeHtml(routine.note)}</p>
          ${routine.lines.map(([time, task]) => `<div class="routine-line"><span class="routine-time">${escapeHtml(time)}</span><span>${escapeHtml(task)}</span></div>`).join("")}
        </article>
      `).join("")}
    </section>
    <section class="panel" style="margin-top:16px">
      <h3>Standard Sources</h3>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Subject</th><th>Source</th></tr></thead>
          <tbody>${RESOURCES.map(([subject, source]) => `<tr><td><strong>${escapeHtml(subject)}</strong></td><td>${escapeHtml(source)}</td></tr>`).join("")}</tbody>
        </table>
      </div>
    </section>
    <section class="grid two" style="margin-top:16px">
      <div class="list-card">
        <h3>Current Affairs System</h3>
        <ul>
          <li>One newspaper daily, tagged while reading.</li>
          <li>Monthly compilation as a backstop, not the primary source.</li>
          <li>From Pre-Prelims, reorganize into 15-18 month revision notes.</li>
        </ul>
      </div>
      <div class="list-card">
        <h3>Optional Note</h3>
        <ul>
          <li>Maths Optional should keep separate protected hours.</li>
          <li>Scale it from January 2027 and intensify after Prelims.</li>
          <li>Track Maths hours in the Daily Log subject dropdown.</li>
        </ul>
      </div>
    </section>
  `;
}

function renderSettings() {
  const personal = personalPlanSummary();
  return `
    <section class="section-head">
      <div>
        <h2>Settings</h2>
        <p>Targets, backup and local data controls.</p>
      </div>
    </section>
    <section class="panel">
      <h3>Targets</h3>
      <form class="wide-form" data-form="settings">
        <label>GS/Essay Daily Hours<input name="dailyHoursTarget" type="number" min="0.5" step="0.25" value="${escapeAttr(personal.hoursPerDay)}"></label>
        <label>Weekly GS/Essay Hours<input name="weeklyHoursTarget" type="number" min="0.5" step="0.25" value="${escapeAttr(personal.weeklyCapacity)}"></label>
        <label>Weekly Answer Target<input name="weeklyAnswerTarget" type="number" min="0" step="1" value="${escapeAttr(state.settings.weeklyAnswerTarget)}"></label>
        <div class="form-actions">
          <button class="primary-button" type="submit">Save Targets</button>
          <button class="ghost-button" type="button" data-action="nav" data-tab="personalize">Personalize Plan</button>
        </div>
      </form>
    </section>
    <section class="grid two" style="margin-top:16px">
      <div class="list-card">
        <h3>Backup</h3>
        <p class="meta">Your planner data is stored in this browser for ${escapeHtml(session.username)}.</p>
        <div class="form-actions">
          <button class="secondary-button" type="button" data-action="export-data">Export JSON</button>
          <button class="ghost-button" type="button" data-action="import-data">Import JSON</button>
        </div>
      </div>
      <div class="list-card">
        <h3>Reset</h3>
        <p class="meta">This clears local planner data for this signed-in user on this browser.</p>
        <button class="danger-button" type="button" data-action="reset-data">Reset My Data</button>
      </div>
    </section>
  `;
}

function studyLogForm(kind) {
  return `
    <form class="wide-form" data-form="${kind}">
      <label>Date<input name="date" type="date" value="${todayISO()}" required></label>
      <label>Subject<select name="subject">${subjectOptions()}</select></label>
      <label>Activity<select name="activity">${["Lecture", "Reading", "Revision", "Mock Analysis", "Answer Writing", "Current Affairs", "Optional"].map((item) => `<option>${item}</option>`).join("")}</select></label>
      <label>Hours<input name="hours" type="number" min="0" max="18" step="0.25" value="1" required></label>
      <label class="span-full">Notes<textarea name="notes" placeholder="What did you finish?"></textarea></label>
      <div class="form-actions span-full"><button class="primary-button" type="submit">Save Session</button></div>
    </form>
  `;
}

function studyLogTable(logs) {
  if (!logs.length) return empty("No study logs yet.");
  return `
    <div class="table-wrap">
      <table>
        <thead><tr><th>Date</th><th>Subject</th><th>Activity</th><th>Hours</th><th>Notes</th><th></th></tr></thead>
        <tbody>
          ${logs.map((log) => `
            <tr>
              <td>${formatDate(log.date)}</td>
              <td>${escapeHtml(log.subject)}</td>
              <td>${escapeHtml(log.activity)}</td>
              <td>${formatNumber(log.hours)}</td>
              <td>${escapeHtml(log.notes || "")}</td>
              <td><button class="small-button" type="button" data-action="delete-log" data-id="${log.id}">Delete</button></td>
            </tr>
          `).join("")}
        </tbody>
      </table>
    </div>
  `;
}

function mockTable(mocks) {
  if (!mocks.length) return empty("No mocks recorded yet.");
  return `
    <div class="table-wrap">
      <table>
        <thead><tr><th>Date</th><th>Paper</th><th>Test</th><th>Score</th><th>Mistake</th><th>Next Action</th><th></th></tr></thead>
        <tbody>
          ${mocks.map((mock) => {
            const pct = Math.round((Number(mock.score) / Number(mock.total)) * 100);
            return `
              <tr>
                <td>${formatDate(mock.date)}</td>
                <td>${escapeHtml(mock.paper)}</td>
                <td>${escapeHtml(mock.name)}</td>
                <td><strong>${escapeHtml(mock.score)}/${escapeHtml(mock.total)}</strong><br><span class="meta">${pct}%</span></td>
                <td>${escapeHtml(mock.mistake || "")}</td>
                <td>${escapeHtml(mock.action || "")}</td>
                <td><button class="small-button" type="button" data-action="delete-mock" data-id="${mock.id}">Delete</button></td>
              </tr>
            `;
          }).join("")}
        </tbody>
      </table>
    </div>
  `;
}

function revisionList(items, dueMode) {
  if (!items.length) return empty(dueMode ? "Nothing due." : "No upcoming topics.");
  return `<ul>${items.map((item) => `
    <li>
      <strong>${escapeHtml(item.topic)}</strong><br>
      <span class="meta">${escapeHtml(item.subject)} - due ${formatDate(item.due)}</span>
      ${item.notes ? `<p class="note-body">${escapeHtml(item.notes)}</p>` : ""}
      <div class="form-actions" style="margin-top:8px">
        ${dueMode ? `<button class="small-button" type="button" data-action="complete-revision" data-id="${item.id}">Done</button>` : ""}
        <button class="small-button" type="button" data-action="delete-revision" data-id="${item.id}">Delete</button>
      </div>
    </li>
  `).join("")}</ul>`;
}

function writingTable(entries) {
  if (!entries.length) return empty("No writing practice recorded yet.");
  return `
    <div class="table-wrap">
      <table>
        <thead><tr><th>Date</th><th>Type</th><th>Prompt</th><th>Paper</th><th>Score</th><th>Feedback</th><th></th></tr></thead>
        <tbody>
          ${entries.map((entry) => `
            <tr>
              <td>${formatDate(entry.date)}</td>
              <td>${escapeHtml(entry.type)}</td>
              <td>${escapeHtml(entry.prompt)}</td>
              <td>${escapeHtml(entry.paper)}</td>
              <td>${escapeHtml(entry.score || "--")}</td>
              <td>${escapeHtml(entry.feedback || "")}</td>
              <td><button class="small-button" type="button" data-action="delete-writing" data-id="${entry.id}">Delete</button></td>
            </tr>
          `).join("")}
        </tbody>
      </table>
    </div>
  `;
}

function handleSubmit(event) {
  const form = event.target.closest("form[data-form]");
  if (!form || form.id === "login-form") return;
  event.preventDefault();

  const type = form.dataset.form;
  const data = Object.fromEntries(new FormData(form).entries());

  if (type === "plan-filter") {
    filters.planQuery = data.query || "";
    filters.planStatus = data.status || "all";
    render();
    return;
  }

  if (type === "personal-plan") {
    const hours = Number(data.gsHoursPerDay || 0);
    const days = Number(data.gsStudyDaysPerWeek || 0);
    state.settings.gsHoursPerDay = clamp(hours, 0.5, 16);
    state.settings.gsStudyDaysPerWeek = clamp(Math.round(days), 1, 7);
    state.settings.personalPlanStart = data.personalPlanStart || todayISO();
    state.settings.dailyHoursTarget = state.settings.gsHoursPerDay;
    state.settings.weeklyHoursTarget =
      state.settings.gsHoursPerDay * state.settings.gsStudyDaysPerWeek;
    saveAndRender("Personalized plan updated.");
    return;
  }

  if (type === "current-filter") {
    filters.currentQuery = data.query || "";
    render();
    return;
  }

  if (type === "custom-task") {
    const key = blockKey(form.dataset.phase, form.dataset.block);
    state.customTasks[key] = state.customTasks[key] || [];
    state.customTasks[key].push({
      id: uid(),
      text: data.text.trim(),
      done: false,
      createdAt: new Date().toISOString(),
    });
    saveAndRender("Custom task added.");
    return;
  }

  if (type === "study-log" || type === "quick-log") {
    state.studyLogs.push({
      id: uid(),
      date: data.date,
      subject: data.subject,
      activity: data.activity,
      hours: Number(data.hours || 0),
      notes: data.notes || "",
      createdAt: new Date().toISOString(),
    });
    saveAndRender("Study session saved.");
    return;
  }

  if (type === "mock") {
    state.mocks.push({
      id: uid(),
      date: data.date,
      paper: data.paper,
      name: data.name,
      score: Number(data.score || 0),
      total: Number(data.total || 1),
      mistake: data.mistake || "",
      action: data.action || "",
      createdAt: new Date().toISOString(),
    });
    saveAndRender("Mock saved.");
    return;
  }

  if (type === "revision") {
    state.revisions.push({
      id: uid(),
      topic: data.topic,
      subject: data.subject,
      due: data.due,
      source: data.source || "",
      notes: data.notes || "",
      round: 0,
      history: [],
      createdAt: new Date().toISOString(),
    });
    saveAndRender("Revision topic added.");
    return;
  }

  if (type === "current-affairs") {
    state.currentAffairs.push({
      id: uid(),
      date: data.date,
      gs: data.gs,
      source: data.source,
      title: data.title,
      tags: data.tags || "",
      fact: data.fact || "",
      angle: data.angle || "",
      createdAt: new Date().toISOString(),
    });
    saveAndRender("Current affairs note saved.");
    return;
  }

  if (type === "writing") {
    state.writing.push({
      id: uid(),
      date: data.date,
      type: data.type,
      paper: data.paper,
      score: data.score || "",
      prompt: data.prompt,
      words: data.words || "",
      minutes: data.minutes || "",
      feedback: data.feedback || "",
      createdAt: new Date().toISOString(),
    });
    saveAndRender("Writing practice saved.");
    return;
  }

  if (type === "settings") {
    state.settings.dailyHoursTarget = Number(data.dailyHoursTarget || 0);
    state.settings.weeklyHoursTarget = Number(data.weeklyHoursTarget || 0);
    state.settings.weeklyAnswerTarget = Number(data.weeklyAnswerTarget || 0);
    state.settings.gsHoursPerDay = state.settings.dailyHoursTarget;
    state.settings.gsStudyDaysPerWeek = state.settings.dailyHoursTarget
      ? clamp(Math.round(state.settings.weeklyHoursTarget / state.settings.dailyHoursTarget), 1, 7)
      : 6;
    saveAndRender("Targets saved.");
  }
}

function handleClick(event) {
  const trigger = event.target.closest("[data-action]");
  if (!trigger || !state) return;
  const action = trigger.dataset.action;

  if (action === "nav") {
    activeTab = trigger.dataset.tab;
    render();
    return;
  }

  if (action === "select-phase") {
    selectedPhase = trigger.dataset.phase;
    render();
    return;
  }

  if (action === "delete-custom") {
    const list = state.customTasks[trigger.dataset.key] || [];
    state.customTasks[trigger.dataset.key] = list.filter((task) => task.id !== trigger.dataset.id);
    saveAndRender("Task deleted.");
    return;
  }

  if (action === "hide-task") {
    if (confirm("Remove this default task from your plan? You can restore it later.")) {
      state.hiddenTasks[trigger.dataset.id] = true;
      state.checklist[trigger.dataset.id] = false;
      saveAndRender("Task removed from plan.");
    }
    return;
  }

  if (action === "restore-task") {
    delete state.hiddenTasks[trigger.dataset.id];
    saveAndRender("Task restored.");
    return;
  }

  if (action === "delete-log") deleteById("studyLogs", trigger.dataset.id, "Study log deleted.");
  if (action === "delete-mock") deleteById("mocks", trigger.dataset.id, "Mock deleted.");
  if (action === "delete-revision") deleteById("revisions", trigger.dataset.id, "Revision deleted.");
  if (action === "delete-current") deleteById("currentAffairs", trigger.dataset.id, "Note deleted.");
  if (action === "delete-writing") deleteById("writing", trigger.dataset.id, "Writing entry deleted.");

  if (action === "complete-revision") {
    completeRevision(trigger.dataset.id);
    return;
  }

  if (action === "clear-current-filter") {
    filters.currentQuery = "";
    render();
    return;
  }

  if (action === "export-data") {
    exportData();
    return;
  }

  if (action === "import-data") {
    els.importFile.click();
    return;
  }

  if (action === "reset-data") {
    if (confirm("Clear all planner data for this user on this browser?")) {
      state = defaultState();
      saveAndRender("Local data reset.");
    }
  }
}

function handleChange(event) {
  const target = event.target;
  if (!state) return;

  if (target.dataset.action === "toggle-check") {
    state.checklist[target.dataset.id] = target.checked;
    saveAndRender(target.checked ? "Task completed." : "Task reopened.");
    return;
  }

  if (target.dataset.action === "toggle-custom") {
    const list = state.customTasks[target.dataset.key] || [];
    const task = list.find((item) => item.id === target.dataset.id);
    if (task) task.done = target.checked;
    saveAndRender(target.checked ? "Task completed." : "Task reopened.");
    return;
  }

  if (target.id === "import-file" && target.files[0]) {
    importData(target.files[0]);
    target.value = "";
  }
}

function saveAndRender(message) {
  saveState();
  render();
  showToast(message);
}

function deleteById(collection, id, message) {
  state[collection] = state[collection].filter((item) => item.id !== id);
  saveAndRender(message);
}

function completeRevision(id) {
  const item = state.revisions.find((revision) => revision.id === id);
  if (!item) return;
  const intervals = [1, 3, 7, 15, 30, 60];
  const interval = intervals[Math.min(item.round || 0, intervals.length - 1)];
  const today = todayISO();
  item.history = item.history || [];
  item.history.push(today);
  item.round = (item.round || 0) + 1;
  item.due = addDays(today, interval);
  saveAndRender(`Next revision set for ${formatDate(item.due)}.`);
}

function exportData() {
  const payload = {
    exportedAt: new Date().toISOString(),
    username: session.username,
    state,
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], {
    type: "application/json",
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `upsc-planner-${session.username}-${todayISO()}.json`;
  link.click();
  URL.revokeObjectURL(url);
  showToast("Backup exported.");
}

function importData(file) {
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(reader.result);
      const incoming = parsed.state || parsed;
      if (!confirm("Replace current local planner data with this backup?")) return;
      state = normalizeState(incoming);
      saveAndRender("Backup imported.");
    } catch (error) {
      showToast("Import failed. Check the JSON file.");
    }
  };
  reader.readAsText(file);
}

function personalizedScheduleTable(rows) {
  if (!rows.length) return empty("Everything in the visible plan is complete.");
  return `
    <div class="table-wrap">
      <table>
        <thead><tr><th>Block</th><th>Remaining</th><th>Personalized Dates</th><th>Pace</th><th>Status</th></tr></thead>
        <tbody>
          ${rows.map((row) => `
            <tr>
              <td><strong>${escapeHtml(row.title)}</strong><br><span class="meta">${escapeHtml(row.phaseLabel)}</span></td>
              <td>${formatNumber(row.remainingHours)} hr<br><span class="meta">${row.openTasks} open tasks</span></td>
              <td>${formatDate(row.start)} - ${formatDate(row.finish)}</td>
              <td>${formatNumber(row.hoursPerWeek)} hr/week<br><span class="meta">${formatNumber(row.tasksPerWeek)} tasks/week</span></td>
              <td><span class="status-pill ${row.finish <= row.deadline ? "good" : "due"}">${row.finish <= row.deadline ? "On track" : "Late"}</span></td>
            </tr>
          `).join("")}
        </tbody>
      </table>
    </div>
  `;
}

function personalizedReferenceRoutines(hoursPerDay) {
  const hours = Math.max(0.5, Number(hoursPerDay || 0));
  const build = (title, note, parts) => ({
    title,
    note,
    lines: parts.map(([ratio, task]) => [formatDuration(hours * ratio), task]),
  });

  return [
    build("Foundation Lecture Day", "Use this when the main task is lectures plus notes.", [
      [0.55, "Watch lecture and make structured notes"],
      [0.25, "Current affairs from one newspaper"],
      [0.20, "Revise yesterday's reading or solve PYQs"],
    ]),
    build("Foundation Reading Day", "Use this when NCERT or standard-book reading is the main task.", [
      [0.55, "NCERT or standard book with notes"],
      [0.25, "Current affairs and issue tagging"],
      [0.20, "Prior lecture notes, maps, diagrams or PYQs"],
    ]),
    build("Prelims Revision Day", "Use this from the test-series phase onward.", [
      [0.45, "Static revision from notes and error log"],
      [0.35, "Mock, sectional test or mock analysis"],
      [0.20, "CSAT alternate-day practice"],
    ]),
    build("Mains Sprint Day", "Use this after Prelims for GS and Essay work.", [
      [0.45, "Answer writing, rotating GS papers"],
      [0.25, "Current affairs with Mains angles"],
      [0.30, "Essay practice or Ethics case studies"],
    ]),
  ];
}

function personalPlanSummary() {
  const hoursPerDay = Number(
    state.settings.gsHoursPerDay || state.settings.dailyHoursTarget || 5,
  );
  const studyDaysPerWeek = clamp(
    Math.round(Number(state.settings.gsStudyDaysPerWeek || 6)),
    1,
    7,
  );
  const startDate = state.settings.personalPlanStart || todayISO();
  const weeklyCapacity = hoursPerDay * studyDaysPerWeek;
  const remainingHours = personalizedWorkload().reduce(
    (sum, item) => sum + item.remainingHours,
    0,
  );
  return {
    hoursPerDay,
    remainingHours,
    startDate,
    studyDaysPerWeek,
    weeklyCapacity,
  };
}

function personalizedWorkload() {
  return PHASES.flatMap((phase) =>
    phase.blocks.map((block, blockIndex) => {
      const records = blockRecords(phase, block, blockIndex);
      const openTasks = records.filter((record) => !record.done).length;
      const totalTasks = Math.max(records.length, 1);
      const baseHours = Number(block.estimatedHours || totalTasks * 10);
      const baseItemHours = baseHours / Math.max(block.items.length, 1);
      const remainingHours = Math.round(
        records
          .filter((record) => !record.done)
          .reduce(
            (sum, record) =>
              sum + (record.custom ? Math.min(baseItemHours, 6) : baseItemHours),
            0,
          ),
      );
      return {
        blockIndex,
        deadline: localDate(phase.end),
        openTasks,
        phaseKey: phase.key,
        phaseLabel: phase.label,
        remainingHours,
        title: block.title,
        totalTasks,
      };
    }),
  ).filter((item) => item.remainingHours > 0);
}

function personalizedSchedule() {
  const personal = personalPlanSummaryBase();
  if (personal.weeklyCapacity <= 0) return [];
  let cursor = maxDate(localDate(personal.startDate), startOfDay(new Date()));
  return personalizedWorkload().map((item) => {
    const weeks = item.remainingHours / personal.weeklyCapacity;
    const daysNeeded = Math.max(1, Math.ceil(weeks * 7));
    const start = new Date(cursor);
    const finish = addDaysDate(start, daysNeeded - 1);
    cursor = addDaysDate(finish, 1);
    return {
      ...item,
      finish,
      hoursPerWeek: personal.weeklyCapacity,
      start,
      tasksPerWeek: Math.max(0, item.openTasks / Math.max(weeks, 1 / 7)),
    };
  });
}

function personalPlanSummaryBase() {
  const hoursPerDay = Number(
    state.settings.gsHoursPerDay || state.settings.dailyHoursTarget || 5,
  );
  const studyDaysPerWeek = clamp(
    Math.round(Number(state.settings.gsStudyDaysPerWeek || 6)),
    1,
    7,
  );
  return {
    hoursPerDay,
    startDate: state.settings.personalPlanStart || todayISO(),
    studyDaysPerWeek,
    weeklyCapacity: hoursPerDay * studyDaysPerWeek,
  };
}

function scheduleForBlock(phaseKey, blockIndex) {
  return personalizedSchedule().find(
    (row) => row.phaseKey === phaseKey && row.blockIndex === blockIndex,
  );
}

function finishStatus(finish) {
  if (finish <= MAINS_DATE) return "On track for Mains";
  return `${daysBetween(MAINS_DATE, finish)} days past Mains`;
}

function metricCard(label, value, subtext) {
  return `
    <article class="metric-card">
      <span class="label">${escapeHtml(label)}</span>
      <div class="value">${escapeHtml(value)}</div>
      <p class="subtext">${escapeHtml(subtext)}</p>
    </article>
  `;
}

function blockRecords(phase, block, blockIndex) {
  const key = blockKey(phase.key, blockIndex);
  const base = block.items.map((text, itemIndex) => {
    const id = itemId(phase.key, blockIndex, itemIndex);
    return {
      id,
      text,
      done: Boolean(state.checklist[id]),
      custom: false,
      phase: phase.label,
      blockKey: key,
    };
  }).filter((record) => !state.hiddenTasks[record.id]);
  const custom = (state.customTasks[key] || []).map((task) => ({
    ...task,
    custom: true,
    phase: phase.label,
    blockKey: key,
  }));
  return [...base, ...custom];
}

function hiddenBlockRecords(phase, block, blockIndex) {
  return block.items
    .map((text, itemIndex) => ({
      id: itemId(phase.key, blockIndex, itemIndex),
      text,
    }))
    .filter((record) => state.hiddenTasks[record.id]);
}

function matchesPlanFilter(record) {
  const query = filters.planQuery.trim().toLowerCase();
  const status = filters.planStatus;
  if (status === "open" && record.done) return false;
  if (status === "done" && !record.done) return false;
  if (!query) return true;
  return record.text.toLowerCase().includes(query);
}

function blockProgress(phase, blockIndex) {
  const records = blockRecords(phase, phase.blocks[blockIndex], blockIndex);
  const done = records.filter((record) => record.done).length;
  return { done, total: records.length };
}

function allTaskRecords() {
  return PHASES.flatMap((phase) =>
    phase.blocks.flatMap((block, blockIndex) => blockRecords(phase, block, blockIndex)),
  );
}

function overallProgress() {
  const records = allTaskRecords();
  const done = records.filter((record) => record.done).length;
  const total = records.length;
  return {
    done,
    total,
    percent: total ? Math.round((done / total) * 100) : 0,
  };
}

function nextTasks(phaseKey, limit) {
  const phase = PHASES.find((item) => item.key === phaseKey) || PHASES[0];
  const records = phase.blocks.flatMap((block, index) => blockRecords(phase, block, index));
  return records.filter((record) => !record.done).slice(0, limit);
}

function currentPhase() {
  const today = startOfDay(new Date());
  const match = PHASES.find((phase) => today >= localDate(phase.start) && today <= localDate(phase.end));
  if (match) return match;
  if (today < localDate(PHASES[0].start)) return PHASES[0];
  return PHASES[PHASES.length - 1];
}

function phaseText(phase) {
  return `${formatDate(phase.start)} to ${formatDate(phase.end)}`;
}

function hoursInRange(from, to) {
  const start = startOfDay(from);
  const end = endOfDay(to);
  return state.studyLogs
    .filter((log) => {
      const date = localDate(log.date);
      return date >= start && date <= end;
    })
    .reduce((sum, log) => sum + Number(log.hours || 0), 0);
}

function subjectSummary(from, to) {
  const totals = new Map();
  const start = startOfDay(from);
  const end = endOfDay(to);
  for (const log of state.studyLogs) {
    const date = localDate(log.date);
    if (date < start || date > end) continue;
    totals.set(log.subject, (totals.get(log.subject) || 0) + Number(log.hours || 0));
  }
  return [...totals.entries()].sort((a, b) => b[1] - a[1]);
}

function dueRevisions() {
  const today = startOfDay(new Date());
  return [...state.revisions]
    .filter((item) => localDate(item.due) <= today)
    .sort(sortByDueAsc);
}

function averageMockScore() {
  const valid = state.mocks.filter((mock) => Number(mock.total) > 0);
  if (!valid.length) return null;
  const average =
    valid.reduce((sum, mock) => sum + (Number(mock.score) / Number(mock.total)) * 100, 0) /
    valid.length;
  return Math.round(average);
}

function weeklyWritingCount() {
  const start = startOfWeek(new Date());
  const end = endOfDay(new Date());
  return state.writing.filter((entry) => {
    const date = localDate(entry.date);
    return date >= start && date <= end;
  }).length;
}

function matchesQuery(item, query, fields) {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return true;
  return fields.some((field) => String(item[field] || "").toLowerCase().includes(normalized));
}

function subjectOptions() {
  return SUBJECTS.map((subject) => `<option>${escapeHtml(subject)}</option>`).join("");
}

function option(value, label, selected) {
  return `<option value="${escapeAttr(value)}" ${value === selected ? "selected" : ""}>${escapeHtml(label)}</option>`;
}

function blockKey(phaseKey, blockIndex) {
  return `${phaseKey}:${blockIndex}`;
}

function itemId(phaseKey, blockIndex, itemIndex) {
  return `${phaseKey}:${blockIndex}:${itemIndex}`;
}

function uid() {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 9)}`;
}

function todayISO() {
  return isoDate(new Date());
}

function addDays(dateValue, days) {
  const date = localDate(dateValue);
  date.setDate(date.getDate() + days);
  return isoDate(date);
}

function addDaysDate(dateValue, days) {
  const date = localDate(dateValue);
  date.setDate(date.getDate() + days);
  return date;
}

function localDate(value) {
  if (value instanceof Date) return new Date(value.getFullYear(), value.getMonth(), value.getDate());
  const [year, month, day] = String(value).split("-").map(Number);
  return new Date(year, month - 1, day);
}

function maxDate(a, b) {
  return a > b ? a : b;
}

function startOfDay(date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

function endOfDay(date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate(), 23, 59, 59, 999);
}

function startOfWeek(date) {
  const start = startOfDay(date);
  const day = start.getDay();
  const diff = day === 0 ? -6 : 1 - day;
  start.setDate(start.getDate() + diff);
  return start;
}

function isoDate(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function daysUntil(date) {
  const diff = startOfDay(date) - startOfDay(new Date());
  return Math.max(0, Math.ceil(diff / 86400000));
}

function daysBetween(from, to) {
  return Math.max(0, Math.ceil((startOfDay(to) - startOfDay(from)) / 86400000));
}

function formatDate(value) {
  const date = value instanceof Date ? value : localDate(value);
  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function formatNumber(value) {
  return Number(value || 0).toLocaleString("en-IN", {
    maximumFractionDigits: 2,
  });
}

function formatDuration(hours) {
  const totalMinutes = Math.max(5, Math.round((Number(hours) * 60) / 5) * 5);
  const wholeHours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  if (wholeHours && minutes) return `${wholeHours} hr ${minutes} min`;
  if (wholeHours) return `${wholeHours} hr`;
  return `${minutes} min`;
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, Number(value) || min));
}

function sortByDateDesc(a, b) {
  return localDate(b.date) - localDate(a.date);
}

function sortByDueAsc(a, b) {
  return localDate(a.due) - localDate(b.due);
}

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (char) => {
    const map = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;",
    };
    return map[char];
  });
}

function escapeAttr(value) {
  return escapeHtml(value);
}

function empty(message) {
  return `<p class="empty-state">${escapeHtml(message)}</p>`;
}

function showToast(message) {
  els.toast.textContent = message;
  els.toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => els.toast.classList.remove("show"), 1800);
}
