// Header & Settings Dropdown elements
const openAddModalBtn = document.getElementById("open-add-modal-btn");
const themeToggleBtn = document.getElementById("theme-toggle-btn");
const themeIconMoon = document.getElementById("theme-icon-moon");
const themeIconSun = document.getElementById("theme-icon-sun");

const settingsWrap = document.getElementById("settings-wrap");
const settingsBtn = document.getElementById("settings-btn");
const settingsMenu = document.getElementById("settings-menu");
const notifBtn = document.getElementById("enable-notif-btn");
const notifStatusText = document.getElementById("notif-status-text");
const exportBtn = document.getElementById("export-btn");
const importBtn = document.getElementById("import-btn");
const importFileInput = document.getElementById("import-file-input");
const guideBtn = document.getElementById("guide-btn");

const moodText = document.getElementById("mood-text");
const toastContainer = document.getElementById("toast-container");

// Bento Stats elements
const statProgressVal = document.getElementById("stat-progress-val");
const statProgressSub = document.getElementById("stat-progress-sub");
const progressFill = document.getElementById("progress-fill");
const statActiveVal = document.getElementById("stat-active-val");
const statOverdueSub = document.getElementById("stat-overdue-sub");
const statFocusVal = document.getElementById("stat-focus-val");
const statFocusSub = document.getElementById("stat-focus-sub");

// Search & Filter elements
const searchInput = document.getElementById("search-input");
const filterBtns = document.querySelectorAll(".filter-btn");
const countAll = document.getElementById("count-all");
const countActive = document.getElementById("count-active");
const countDone = document.getElementById("count-done");
const countOverdue = document.getElementById("count-overdue");
const clearDoneBtn = document.getElementById("clear-done-btn");
const taskList = document.getElementById("task-list");

// Modal Tambah Tugas elements
const addTaskModal = document.getElementById("add-task-modal");
const addCloseBtn = document.getElementById("add-close-btn");
const addCancelBtn = document.getElementById("add-cancel-btn");
const form = document.getElementById("task-form");
const titleInput = document.getElementById("title");
const notesInput = document.getElementById("notes");
const deadlineInput = document.getElementById("deadline");
const categorySelect = document.getElementById("category");
const prioritySelect = document.getElementById("priority");
const remindSelect = document.getElementById("remind-before");

// Mini Timer elements
const miniTimer = document.getElementById("mini-timer");
const miniTimerInfo = document.getElementById("mini-timer-info");
const miniTimerTitle = document.getElementById("mini-timer-title");
const miniTimerStatus = document.getElementById("mini-timer-status");
const miniTimerDisplay = document.getElementById("mini-timer-display");
const miniTimerToggleBtn = document.getElementById("mini-timer-toggle-btn");
const miniTimerOpenBtn = document.getElementById("mini-timer-open-btn");
const miniTimerResetBtn = document.getElementById("mini-timer-reset-btn");

// Modal Detail elements
const detailModal = document.getElementById("detail-modal");
const modalBadges = document.getElementById("modal-badges");
const modalTitle = document.getElementById("modal-title");
const modalDeadline = document.getElementById("modal-deadline");
const modalCountdown = document.getElementById("modal-countdown");
const modalStatus = document.getElementById("modal-status");
const modalNotes = document.getElementById("modal-notes");
const modalCloseBtn = document.getElementById("modal-close-btn");
const modalPinBtn = document.getElementById("modal-pin-btn");
const modalToggleBtn = document.getElementById("modal-toggle-btn");
const modalEditBtn = document.getElementById("modal-edit-btn");
const modalDeleteBtn = document.getElementById("modal-delete-btn");

// Timer Fokus elements
const focusLabel = document.getElementById("focus-label");
const focusMinutesInput = document.getElementById("focus-minutes-input");
const focusSetBtn = document.getElementById("focus-set-btn");
const focusPresetBtns = document.querySelectorAll(".preset-btn");
const focusDisplay = document.getElementById("focus-display");
const focusStatus = document.getElementById("focus-status");
const focusStartBtn = document.getElementById("focus-start-btn");
const focusPauseBtn = document.getElementById("focus-pause-btn");
const focusResetBtn = document.getElementById("focus-reset-btn");

// Modal Alarm Waktu Habis elements
const alarmModal = document.getElementById("alarm-modal");
const alarmTaskTitle = document.getElementById("alarm-task-title");
const alarmSnoozeBtn = document.getElementById("alarm-snooze-btn");
const alarmDoneBtn = document.getElementById("alarm-done-btn");

// Modal Cara Pemakaian elements
const guideModal = document.getElementById("guide-modal");
const guideCloseBtn = document.getElementById("guide-close-btn");
const guideOkBtn = document.getElementById("guide-ok-btn");

// Subtask elements
const subtaskForm = document.getElementById("subtask-form");
const subtaskInput = document.getElementById("subtask-input");
const subtaskList = document.getElementById("subtask-list");
const subtaskProgressText = document.getElementById("subtask-progress-text");
const subtaskProgressFill = document.getElementById("subtask-progress-fill");

// Modal Edit elements
const editModal = document.getElementById("edit-modal");
const editForm = document.getElementById("edit-form");
const editTitleInput = document.getElementById("edit-title");
const editNotesInput = document.getElementById("edit-notes");
const editDeadlineInput = document.getElementById("edit-deadline");
const editCategorySelect = document.getElementById("edit-category");
const editPrioritySelect = document.getElementById("edit-priority");
const editRemindSelect = document.getElementById("edit-remind-before");
const editCloseBtn = document.getElementById("edit-close-btn");
const editCancelBtn = document.getElementById("edit-cancel-btn");

// Modal Delete elements
const deleteModal = document.getElementById("delete-modal");
const deleteModalHeading = document.getElementById("delete-modal-heading");
const deleteConfirmText = document.getElementById("delete-confirm-text");
const deleteCloseBtn = document.getElementById("delete-close-btn");
const deleteCancelBtn = document.getElementById("delete-cancel-btn");
const deleteConfirmBtn = document.getElementById("delete-confirm-btn");

const STORAGE_KEY = "tasks_v1";
const THEME_KEY = "taksu_theme";
const FOCUS_KEY = "taksu_focus_minutes";
const FOCUS_STATS_KEY = "taksu_focus_stats";
const DEFAULT_PAGE_TITLE = "Taksu";

const PRIORITY_LABELS = {
  tinggi: "Tinggi",
  sedang: "Sedang",
  santai: "Santai",
};

const SVG_CHECK = `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"></polyline></svg>`;
const SVG_PIN = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="12" y1="17" x2="12" y2="22"></line><path d="M5 17h14v-1.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V6h1a2 2 0 0 0 0-4H8a2 2 0 0 0 0 4h1v4.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24Z"></path></svg>`;

// --- Helpers ---
function generateId() {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `id-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

function getLocalDateKey(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function loadTasks() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function loadFocusMinutes() {
  try {
    const saved = Math.floor(Number(localStorage.getItem(FOCUS_KEY)));
    return Number.isFinite(saved) && saved >= 1 && saved <= 180 ? saved : 25;
  } catch {
    return 25;
  }
}

function loadFocusStats() {
  const today = getLocalDateKey();
  try {
    const raw = localStorage.getItem(FOCUS_STATS_KEY);
    const parsed = raw ? JSON.parse(raw) : null;
    if (parsed && parsed.date === today) {
      return {
        date: today,
        seconds: Math.max(0, Number(parsed.seconds) || 0),
        sessions: Math.max(0, Number(parsed.sessions) || 0),
      };
    }
  } catch {
    // Abaikan
  }
  return { date: today, seconds: 0, sessions: 0 };
}

function saveFocusStats(stats) {
  try {
    localStorage.setItem(FOCUS_STATS_KEY, JSON.stringify(stats));
  } catch {
    // Abaikan jika storage diblokir
  }
}

function formatFocusSummary(totalSeconds) {
  const sec = Math.max(0, Math.floor(totalSeconds));
  if (sec === 0) return "0m";
  if (sec < 60) return `${sec}d`;
  const hrs = Math.floor(sec / 3600);
  const mins = Math.floor((sec % 3600) / 60);
  if (hrs === 0) return `${mins}m`;
  return mins === 0 ? `${hrs}j` : `${hrs}j ${mins}m`;
}

function updateFocusStatsUI() {
  const stats = loadFocusStats();
  statFocusVal.textContent = formatFocusSummary(stats.seconds);
  statFocusSub.textContent = `${stats.sessions} sesi`;
}

function addFocusSecondsToday(deltaSec) {
  if (deltaSec <= 0) return;
  const stats = loadFocusStats();
  stats.seconds += deltaSec;
  saveFocusStats(stats);
  updateFocusStatsUI();
}

function addFocusSessionToday() {
  const stats = loadFocusStats();
  stats.sessions += 1;
  saveFocusStats(stats);
  updateFocusStatsUI();
}

let tasks = loadTasks();
let currentFilter = "all";
let editingId = null;
let activeModalTaskId = null;
let deletingId = null;
let deleteMode = "single";

// --- State Timer Fokus & Alarm ---
let focusMinutes = loadFocusMinutes();
let focusTargetSeconds = focusMinutes * 60;
let focusRemaining = focusTargetSeconds;
let focusIntervalId = null;
let focusEndTime = null;
let focusLastTickTime = null;
let focusTaskId = null;
let isSnoozed = false;

let alarmAudioCtx = null;
let alarmIntervalId = null;
let currentAlarmGain = null;

focusMinutesInput.value = String(focusMinutes);

function formatTimer(totalSec) {
  const mins = String(Math.floor(totalSec / 60)).padStart(2, "0");
  const secs = String(totalSec % 60).padStart(2, "0");
  return `${mins}:${secs}`;
}

function flushFocusElapsed(nowMs = Date.now()) {
  if (focusLastTickTime === null) return;
  const upperBound = focusEndTime !== null ? Math.min(nowMs, focusEndTime) : nowMs;
  const deltaSec = Math.floor((upperBound - focusLastTickTime) / 1000);
  if (deltaSec > 0) {
    focusLastTickTime += deltaSec * 1000;
    addFocusSecondsToday(deltaSec);
  }
}

function ensureAudioContext() {
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return null;
  if (!alarmAudioCtx) alarmAudioCtx = new AudioCtx();
  if (alarmAudioCtx.state === "suspended") {
    alarmAudioCtx.resume().catch(() => {});
  }
  return alarmAudioCtx;
}

function playAlarmChime() {
  try {
    const ctx = ensureAudioContext();
    if (!ctx) return;

    if (currentAlarmGain) {
      try {
        currentAlarmGain.disconnect();
      } catch {
        // Abaikan
      }
    }

    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(1, ctx.currentTime);
    masterGain.connect(ctx.destination);
    currentAlarmGain = masterGain;

    const now = ctx.currentTime;
    const pattern = [
      { offset: 0, freq: 880, dur: 0.14 },
      { offset: 0.2, freq: 1046.5, dur: 0.14 },
      { offset: 0.4, freq: 880, dur: 0.22 },
    ];

    pattern.forEach(({ offset, freq, dur }) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, now + offset);

      gain.gain.setValueAtTime(0.001, now + offset);
      gain.gain.linearRampToValueAtTime(0.28, now + offset + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, now + offset + dur);

      osc.connect(gain);
      gain.connect(masterGain);

      osc.start(now + offset);
      osc.stop(now + offset + dur + 0.02);
    });
  } catch {
    // Abaikan jika audio diblokir browser
  }
}

function stopAlarmSound() {
  if (alarmIntervalId !== null) {
    clearInterval(alarmIntervalId);
    alarmIntervalId = null;
  }
  if (currentAlarmGain) {
    try {
      currentAlarmGain.disconnect();
    } catch {
      // Abaikan
    }
    currentAlarmGain = null;
  }
}

function startAlarmSound() {
  stopAlarmSound();
  playAlarmChime();
  alarmIntervalId = setInterval(playAlarmChime, 1300);
}

function updateDocumentTitle(running) {
  const alarmOpen = !alarmModal.classList.contains("hidden");
  if (alarmOpen) {
    document.title = `Waktu Habis! - ${DEFAULT_PAGE_TITLE}`;
  } else if (running) {
    document.title = `${formatTimer(focusRemaining)} • ${DEFAULT_PAGE_TITLE}`;
  } else if (focusRemaining > 0 && focusRemaining < focusTargetSeconds) {
    document.title = `[Jeda] ${formatTimer(focusRemaining)} • ${DEFAULT_PAGE_TITLE}`;
  } else {
    document.title = DEFAULT_PAGE_TITLE;
  }
}

function openAlarmModal() {
  const task = tasks.find((t) => t.id === focusTaskId);
  alarmTaskTitle.textContent = task
    ? `Sesi fokus buat "${task.title}" udah selesai.`
    : "Sesi fokus lu sudah selesai.";

  alarmModal.classList.remove("hidden");
  renderFocusUI();
  syncModalOpenState();
}

function closeAlarmModal() {
  stopAlarmSound();
  alarmModal.classList.add("hidden");
  renderFocusUI();
  syncModalOpenState();
}

function renderFocusUI() {
  const running = focusIntervalId !== null;
  const formatted = formatTimer(focusRemaining);

  focusLabel.textContent = isSnoozed
    ? "Timer Fokus (+5 Menit)"
    : `Timer Fokus (${focusMinutes} Menit)`;
  focusDisplay.textContent = formatted;

  focusStartBtn.classList.toggle("hidden", running);
  focusPauseBtn.classList.toggle("hidden", !running);
  focusMinutesInput.disabled = running;
  focusSetBtn.disabled = running;
  focusPresetBtns.forEach((b) => {
    b.disabled = running;
  });

  if (running) {
    focusStatus.textContent = "Lagi fokus...";
  } else if (focusRemaining === 0) {
    focusStatus.textContent = "Waktu habis!";
  } else if (focusRemaining < focusTargetSeconds) {
    focusStatus.textContent = "Dijeda";
  } else {
    focusStatus.textContent = "Siap";
  }

  updateDocumentTitle(running);

  const alarmOpen = !alarmModal.classList.contains("hidden");
  const detailOpen = !detailModal.classList.contains("hidden");
  const hasActiveSession = running || (focusRemaining > 0 && focusRemaining < focusTargetSeconds);
  const showMini = hasActiveSession && !detailOpen && !alarmOpen;

  miniTimer.classList.toggle("hidden", !showMini);
  miniTimer.classList.toggle("is-paused", !running);
  document.body.classList.toggle("has-mini-timer", showMini);

  const focusedTask = tasks.find((t) => t.id === focusTaskId);
  miniTimerTitle.textContent = focusedTask ? focusedTask.title : "Timer Fokus";
  miniTimerStatus.textContent = running
    ? isSnoozed
      ? "Lanjut +5 menit..."
      : "Lagi fokus..."
    : "Dijeda";
  miniTimerDisplay.textContent = formatted;
  miniTimerToggleBtn.textContent = running ? "Jeda" : "Lanjut";
  miniTimerOpenBtn.classList.toggle("hidden", !focusedTask);
}

function pauseFocusTimer() {
  if (focusEndTime !== null) {
    const now = Date.now();
    flushFocusElapsed(now);
    focusRemaining = Math.max(0, Math.ceil((focusEndTime - now) / 1000));
    focusEndTime = null;
  }
  focusLastTickTime = null;
  if (focusIntervalId !== null) {
    clearInterval(focusIntervalId);
    focusIntervalId = null;
  }
  renderFocusUI();
}

function resetFocusTimer() {
  pauseFocusTimer();
  isSnoozed = false;
  focusTargetSeconds = focusMinutes * 60;
  focusRemaining = focusTargetSeconds;
  renderFocusUI();
}

function startFocusTimer(targetTaskId) {
  ensureAudioContext();

  if (focusRemaining <= 0) {
    isSnoozed = false;
    focusTargetSeconds = focusMinutes * 60;
    focusRemaining = focusTargetSeconds;
  }
  if (focusIntervalId !== null) return;

  focusTaskId = targetTaskId !== undefined ? targetTaskId : activeModalTaskId;
  const now = Date.now();
  focusEndTime = now + focusRemaining * 1000;
  focusLastTickTime = now;

  focusIntervalId = setInterval(() => {
    const tickNow = Date.now();
    flushFocusElapsed(tickNow);
    focusRemaining = Math.max(0, Math.ceil((focusEndTime - tickNow) / 1000));

    if (focusRemaining <= 0) {
      focusRemaining = 0;
      flushFocusElapsed(focusEndTime);
      addFocusSessionToday();
      focusEndTime = null;
      focusLastTickTime = null;
      clearInterval(focusIntervalId);
      focusIntervalId = null;
      openAlarmModal();
      startAlarmSound();

      if ("Notification" in window && Notification.permission === "granted") {
        const task = tasks.find((t) => t.id === focusTaskId);
        new Notification("Waktu Habis!", {
          body: task ? `Sesi fokus selesai: ${task.title}` : "Sesi fokus lu sudah selesai!",
        });
      }
      return;
    }

    renderFocusUI();
  }, 500);

  renderFocusUI();
}

window.addEventListener("beforeunload", () => {
  if (focusIntervalId !== null) {
    flushFocusElapsed(Date.now());
  }
});

function setFocusDuration(minutes) {
  const parsed = Math.floor(Number(minutes));
  if (!Number.isFinite(parsed) || parsed < 1 || parsed > 180) {
    showToast("Masukkan durasi antara 1 sampai 180 menit.", "warning");
    focusMinutesInput.value = String(focusMinutes);
    return;
  }
  focusMinutes = parsed;
  focusMinutesInput.value = String(parsed);
  try {
    localStorage.setItem(FOCUS_KEY, String(parsed));
  } catch {
    // Abaikan
  }
  resetFocusTimer();
  showToast(`Timer fokus diatur ke ${parsed} menit.`);
}

focusSetBtn.addEventListener("click", () => setFocusDuration(focusMinutesInput.value));

focusMinutesInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    e.preventDefault();
    setFocusDuration(focusMinutesInput.value);
  }
});

focusPresetBtns.forEach((btn) => {
  btn.addEventListener("click", () => setFocusDuration(btn.dataset.min));
});

focusStartBtn.addEventListener("click", () => startFocusTimer());
focusPauseBtn.addEventListener("click", pauseFocusTimer);
focusResetBtn.addEventListener("click", () => {
  resetFocusTimer();
  focusTaskId = null;
});

// Mini Timer events
miniTimerToggleBtn.addEventListener("click", () => {
  if (focusIntervalId !== null) pauseFocusTimer();
  else startFocusTimer(focusTaskId);
});

miniTimerResetBtn.addEventListener("click", () => {
  resetFocusTimer();
  focusTaskId = null;
  showToast("Timer fokus direset.", "info");
});

function openFocusedTaskDetail() {
  const focusedTask = tasks.find((t) => t.id === focusTaskId);
  if (focusedTask) openDetailModal(focusedTask);
}

miniTimerOpenBtn.addEventListener("click", openFocusedTaskDetail);
miniTimerInfo.addEventListener("click", openFocusedTaskDetail);

// Alarm events
alarmSnoozeBtn.addEventListener("click", () => {
  const taskIdToContinue = focusTaskId;
  closeAlarmModal();
  isSnoozed = true;
  focusTargetSeconds = 5 * 60;
  focusRemaining = 5 * 60;
  startFocusTimer(taskIdToContinue);
  showToast("Ditambah 5 menit. Gas lanjut fokus!", "info");
});

alarmDoneBtn.addEventListener("click", () => {
  closeAlarmModal();
  resetFocusTimer();
  focusTaskId = null;
  showToast("Sesi fokus selesai!", "success");
});

// --- Toast Notification ---
function showToast(message, type = "info") {
  const toast = document.createElement("div");
  toast.className = `toast toast-${type}`;
  toast.textContent = message;
  toastContainer.appendChild(toast);

  setTimeout(() => {
    toast.classList.add("toast-hide");
    toast.addEventListener("animationend", () => toast.remove(), { once: true });
  }, 3000);
}

// --- Settings Dropdown ---
function closeSettingsMenu() {
  settingsMenu.classList.add("hidden");
  settingsBtn.setAttribute("aria-expanded", "false");
}

function toggleSettingsMenu() {
  const isHidden = settingsMenu.classList.contains("hidden");
  settingsMenu.classList.toggle("hidden", !isHidden);
  settingsBtn.setAttribute("aria-expanded", String(isHidden));
}

function updateNotifMenuLabel() {
  if (!("Notification" in window)) {
    notifStatusText.textContent = "Notifikasi Tidak Didukung";
  } else if (Notification.permission === "granted") {
    notifStatusText.textContent = "Notifikasi: Aktif";
  } else if (Notification.permission === "denied") {
    notifStatusText.textContent = "Notifikasi: Diblokir";
  } else {
    notifStatusText.textContent = "Aktifkan Notifikasi";
  }
}

settingsBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  updateNotifMenuLabel();
  toggleSettingsMenu();
});

document.addEventListener("click", (e) => {
  if (!settingsWrap.contains(e.target)) {
    closeSettingsMenu();
  }
});

notifBtn.addEventListener("click", async () => {
  closeSettingsMenu();
  if (!("Notification" in window)) {
    showToast("Browser ini tidak mendukung notifikasi.", "error");
    return;
  }
  const permission = await Notification.requestPermission();
  updateNotifMenuLabel();
  if (permission === "granted") {
    showToast("Notifikasi browser diaktifkan!", "success");
  } else {
    showToast(`Status notifikasi: ${permission}`, "warning");
  }
});

// --- Theme / Dark Mode ---
function applyTheme(theme) {
  const isDark = theme === "dark";
  document.body.classList.toggle("dark", isDark);
  themeIconMoon.classList.toggle("hidden", isDark);
  themeIconSun.classList.toggle("hidden", !isDark);
  themeToggleBtn.title = isDark ? "Ganti ke mode terang" : "Ganti ke mode gelap";
  themeToggleBtn.setAttribute("aria-label", themeToggleBtn.title);
}

try {
  applyTheme(localStorage.getItem(THEME_KEY) || "light");
} catch {
  applyTheme("light");
}

themeToggleBtn.addEventListener("click", () => {
  const nextTheme = document.body.classList.contains("dark") ? "light" : "dark";
  try {
    localStorage.setItem(THEME_KEY, nextTheme);
  } catch {
    // Abaikan
  }
  applyTheme(nextTheme);
  showToast(nextTheme === "dark" ? "Mode gelap aktif." : "Mode terang aktif.");
});

// --- Mood Tracker & Scroll/Drag Quote ---
function syncMoodScrollState() {
  const maxScroll = Math.max(0, moodText.scrollWidth - moodText.clientWidth);
  const padAllowance = moodText.classList.contains("is-scrollable") ? 16 : 2;
  const isScrollable = maxScroll > padAllowance;

  moodText.classList.toggle("is-scrollable", isScrollable);
  if (!isScrollable) {
    moodText.classList.remove("at-start", "at-end");
    return;
  }

  moodText.classList.toggle("at-start", moodText.scrollLeft <= 2);
  moodText.classList.toggle("at-end", moodText.scrollLeft >= maxScroll - 2);
}

function updateMoodText() {
  const total = tasks.length;
  const now = Date.now();
  const overdueCount = tasks.filter(
    (t) => !t.done && !Number.isNaN(new Date(t.deadline).getTime()) && new Date(t.deadline).getTime() < now
  ).length;
  const activeCount = tasks.filter((t) => !t.done).length;

  let text = "";
  if (total === 0) {
    text = "Kosong melompong. Hidup lagi damai atau lupa nyatet?";
  } else if (activeCount === 0) {
    text = "Semua beres. Waktunya istirahat tanpa rasa bersalah.";
  } else if (overdueCount >= 3) {
    text = `${overdueCount} tugas telat. Gas cicil sekarang sebelum numpuk.`;
  } else if (overdueCount > 0) {
    text = `Ada ${overdueCount} tugas kelewat deadline.`;
  } else if (activeCount <= 2) {
    text = `Tinggal ${activeCount} tugas lagi. Sedikit lagi beres.`;
  } else {
    text = `${activeCount} tugas aktif nunggu dieksekusi.`;
  }

  if (moodText.textContent !== text) {
    moodText.textContent = text;
    moodText.scrollLeft = 0;
  }
  syncMoodScrollState();
}

let isMoodDragging = false;
let moodStartX = 0;
let moodStartScrollLeft = 0;

moodText.addEventListener("mousedown", (e) => {
  if (moodText.scrollWidth <= moodText.clientWidth + 2) return;
  isMoodDragging = true;
  moodStartX = e.clientX;
  moodStartScrollLeft = moodText.scrollLeft;
  moodText.classList.add("is-dragging");
});

window.addEventListener("mousemove", (e) => {
  if (!isMoodDragging) return;
  e.preventDefault();
  moodText.scrollLeft = moodStartScrollLeft - (e.clientX - moodStartX) * 1.3;
});

function stopMoodDrag() {
  if (!isMoodDragging) return;
  isMoodDragging = false;
  moodText.classList.remove("is-dragging");
}

window.addEventListener("mouseup", stopMoodDrag);
window.addEventListener("blur", stopMoodDrag);

moodText.addEventListener(
  "wheel",
  (e) => {
    if (moodText.scrollWidth <= moodText.clientWidth + 2) return;
    if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
      e.preventDefault();
      moodText.scrollLeft += e.deltaY;
    }
  },
  { passive: false }
);

moodText.addEventListener("scroll", syncMoodScrollState);
window.addEventListener("resize", syncMoodScrollState);
window.addEventListener("load", syncMoodScrollState);
if (document.fonts && typeof document.fonts.ready?.then === "function") {
  document.fonts.ready.then(syncMoodScrollState);
}

// --- Scroll Lock Modal ---
function syncModalOpenState() {
  const anyOpen =
    !addTaskModal.classList.contains("hidden") ||
    !detailModal.classList.contains("hidden") ||
    !editModal.classList.contains("hidden") ||
    !deleteModal.classList.contains("hidden") ||
    !alarmModal.classList.contains("hidden") ||
    !guideModal.classList.contains("hidden");
  document.body.classList.toggle("modal-open", anyOpen);
}

// --- Modal Cara Pemakaian ---
function openGuideModal() {
  closeSettingsMenu();
  guideModal.classList.remove("hidden");
  syncModalOpenState();
}

function closeGuideModal() {
  guideModal.classList.add("hidden");
  syncModalOpenState();
}

guideBtn.addEventListener("click", openGuideModal);
guideCloseBtn.addEventListener("click", closeGuideModal);
guideOkBtn.addEventListener("click", closeGuideModal);

guideModal.addEventListener("click", (e) => {
  if (e.target === guideModal) closeGuideModal();
});

// --- Modal Tambah Tugas ---
function openAddTaskModal() {
  closeSettingsMenu();
  addTaskModal.classList.remove("hidden");
  syncModalOpenState();
  titleInput.focus();
}

function closeAddTaskModal() {
  addTaskModal.classList.add("hidden");
  syncModalOpenState();
}

openAddModalBtn.addEventListener("click", openAddTaskModal);
addCloseBtn.addEventListener("click", closeAddTaskModal);
addCancelBtn.addEventListener("click", closeAddTaskModal);

addTaskModal.addEventListener("click", (e) => {
  if (e.target === addTaskModal) closeAddTaskModal();
});

// --- Storage ---
function saveTasks() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch {
    showToast("Gagal nyimpen data ke browser (storage penuh/diblokir).", "error");
  }
}

// --- Export / Import JSON ---
exportBtn.addEventListener("click", () => {
  closeSettingsMenu();
  const payload = JSON.stringify(tasks, null, 2);
  const blob = new Blob([payload], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const today = getLocalDateKey();

  const a = document.createElement("a");
  a.href = url;
  a.download = `taksu-backup-${today}.json`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
  showToast("Backup JSON berhasil di-download!", "success");
});

importBtn.addEventListener("click", () => {
  closeSettingsMenu();
  importFileInput.click();
});

importFileInput.addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = (event) => {
    try {
      const parsed = JSON.parse(event.target.result);
      if (!Array.isArray(parsed)) {
        showToast("Format file backup tidak valid.", "error");
        return;
      }

      const validTasks = parsed
        .filter((t) => t && typeof t.title === "string" && typeof t.deadline === "string")
        .map((t) => ({
          id: t.id || generateId(),
          title: t.title.trim(),
          notes: typeof t.notes === "string" ? t.notes : "",
          deadline: t.deadline,
          category: t.category || "Lainnya",
          priority: t.priority || "sedang",
          remindBeforeMin: Number(t.remindBeforeMin ?? 60),
          done: Boolean(t.done),
          pinned: Boolean(t.pinned),
          reminded: Boolean(t.reminded),
          subtasks: Array.isArray(t.subtasks)
            ? t.subtasks
                .filter((s) => s && typeof s.text === "string")
                .map((s) => ({
                  id: s.id || generateId(),
                  text: s.text.trim(),
                  done: Boolean(s.done),
                }))
            : [],
        }));

      if (validTasks.length === 0 && parsed.length > 0) {
        showToast("Tidak ada data tugas valid di file itu.", "error");
        return;
      }

      const replace = confirm(
        `Ditemukan ${validTasks.length} tugas di backup.\nOK = Ganti semua tugas saat ini\nCancel = Gabungkan dengan tugas yang ada`
      );

      if (replace) {
        tasks = validTasks;
      } else {
        const existingIds = new Set(tasks.map((t) => t.id));
        validTasks.forEach((t) => {
          if (!existingIds.has(t.id)) {
            tasks.push(t);
          } else {
            tasks.push({ ...t, id: generateId() });
          }
        });
      }

      saveTasks();
      renderTasks();
      renderFocusUI();
      showToast(`${validTasks.length} tugas berhasil di-import!`, "success");
    } catch {
      showToast("Gagal membaca file JSON.", "error");
    } finally {
      importFileInput.value = "";
    }
  };
  reader.readAsText(file);
});

// --- Bento Stats & Filter Counts ---
function updateStats() {
  const now = Date.now();
  const total = tasks.length;
  const done = tasks.filter((t) => t.done).length;
  const active = total - done;
  const overdue = tasks.filter((t) => {
    const ms = new Date(t.deadline).getTime();
    return !t.done && !Number.isNaN(ms) && ms < now;
  }).length;
  const percent = total === 0 ? 0 : Math.round((done / total) * 100);

  statProgressVal.textContent = `${percent}%`;
  statProgressSub.textContent = `${done}/${total} tugas`;
  progressFill.style.width = `${percent}%`;

  statActiveVal.textContent = String(active);
  if (overdue > 0) {
    statOverdueSub.textContent = `${overdue} telat`;
    statOverdueSub.classList.add("is-late");
  } else {
    statOverdueSub.textContent = active === 0 ? "Lega total" : "Aman semua";
    statOverdueSub.classList.remove("is-late");
  }

  updateFocusStatsUI();

  countAll.textContent = String(total);
  countActive.textContent = String(active);
  countDone.textContent = String(done);
  countOverdue.textContent = String(overdue);

  clearDoneBtn.classList.toggle("hidden", done === 0);
  if (done > 0) {
    clearDoneBtn.textContent = `Bersihin Selesai (${done})`;
  }
}

function formatRemainingTime(deadlineStr, isDone) {
  if (isDone) return "Selesai";

  const deadlineMs = new Date(deadlineStr).getTime();
  if (Number.isNaN(deadlineMs)) return "Deadline invalid";

  const diffMs = deadlineMs - Date.now();
  const isLate = diffMs < 0;
  const absMin = Math.floor(Math.abs(diffMs) / 60000);

  const days = Math.floor(absMin / 1440);
  const hours = Math.floor((absMin % 1440) / 60);
  const mins = absMin % 60;

  const parts = [];
  if (days > 0) parts.push(`${days}h`);
  if (hours > 0) parts.push(`${hours}j`);
  if (days === 0 && mins > 0) parts.push(`${mins}m`);
  if (parts.length === 0) return isLate ? "Baru lewat" : "< 1m";

  return isLate ? `Telat ${parts.join(" ")}` : `Sisa ${parts.join(" ")}`;
}

// --- Auto-link aman ---
function appendTextWithLinks(container, text) {
  container.innerHTML = "";
  const urlRegex = /(https?:\/\/[^\s<>"']+|www\.[^\s<>"']+)/gi;
  let lastIndex = 0;
  let match;

  while ((match = urlRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      container.appendChild(document.createTextNode(text.slice(lastIndex, match.index)));
    }

    let rawUrl = match[0];
    let trailing = "";
    const trailMatch = rawUrl.match(/[.,!?;:)]+$/);
    if (trailMatch) {
      trailing = trailMatch[0];
      rawUrl = rawUrl.slice(0, -trailing.length);
    }

    if (rawUrl) {
      const href = /^https?:\/\//i.test(rawUrl) ? rawUrl : `https://${rawUrl}`;
      const link = document.createElement("a");
      link.href = href;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.className = "note-link";
      link.textContent = rawUrl;
      container.appendChild(link);
    }

    if (trailing) {
      container.appendChild(document.createTextNode(trailing));
    }

    lastIndex = urlRegex.lastIndex;
  }

  if (lastIndex < text.length) {
    container.appendChild(document.createTextNode(text.slice(lastIndex)));
  }
}

// --- Sub-tugas ---
function renderSubtasks(task) {
  if (!Array.isArray(task.subtasks)) task.subtasks = [];
  subtaskList.innerHTML = "";

  const total = task.subtasks.length;
  const doneCount = task.subtasks.filter((s) => s.done).length;
  const percent = total === 0 ? 0 : Math.round((doneCount / total) * 100);

  subtaskProgressText.textContent = `${doneCount}/${total}`;
  subtaskProgressFill.style.width = `${percent}%`;

  if (total === 0) {
    const empty = document.createElement("li");
    empty.className = "subtask-empty";
    empty.textContent = "Belum ada sub-tugas. Pecah jadi langkah kecil biar enteng.";
    subtaskList.appendChild(empty);
    return;
  }

  task.subtasks.forEach((sub) => {
    const li = document.createElement("li");
    li.className = `subtask-item ${sub.done ? "done" : ""}`;

    const label = document.createElement("label");
    label.className = "subtask-label";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = Boolean(sub.done);
    checkbox.addEventListener("change", () => {
      sub.done = checkbox.checked;
      saveTasks();
      renderSubtasks(task);
      renderTasks();
    });

    const span = document.createElement("span");
    span.textContent = sub.text;

    label.append(checkbox, span);

    const delBtn = document.createElement("button");
    delBtn.type = "button";
    delBtn.className = "subtask-del-btn";
    delBtn.setAttribute("aria-label", `Hapus sub-tugas ${sub.text}`);
    delBtn.textContent = "✕";
    delBtn.addEventListener("click", () => {
      task.subtasks = task.subtasks.filter((s) => s.id !== sub.id);
      saveTasks();
      renderSubtasks(task);
      renderTasks();
    });

    li.append(label, delBtn);
    subtaskList.appendChild(li);
  });
}

subtaskForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const text = subtaskInput.value.trim();
  if (!text) return;

  const task = tasks.find((t) => t.id === activeModalTaskId);
  if (!task) return;

  if (!Array.isArray(task.subtasks)) task.subtasks = [];
  task.subtasks.push({
    id: generateId(),
    text,
    done: false,
  });

  subtaskInput.value = "";
  saveTasks();
  renderSubtasks(task);
  renderTasks();
  showToast("Sub-tugas ditambahkan!", "success");
});

// --- Modal Detail ---
function openDetailModal(task) {
  activeModalTaskId = task.id;
  const deadlineMs = new Date(task.deadline).getTime();
  const isOverdue = !Number.isNaN(deadlineMs) && deadlineMs < Date.now();
  const category = task.category || "Lainnya";
  const priority = task.priority || "sedang";

  modalBadges.innerHTML = "";

  if (task.pinned) {
    const pinBadge = document.createElement("span");
    pinBadge.className = "pill pill-pinned";
    pinBadge.textContent = "Dipin";
    modalBadges.appendChild(pinBadge);
  }

  const catBadge = document.createElement("span");
  catBadge.className = "pill";
  catBadge.textContent = category;

  const prioBadge = document.createElement("span");
  prioBadge.className = "pill pill-prio";
  const prioDot = document.createElement("span");
  prioDot.className = `prio-dot prio-${priority}`;
  prioBadge.append(prioDot, document.createTextNode(PRIORITY_LABELS[priority] || priority));

  modalBadges.append(catBadge, prioBadge);

  modalTitle.textContent = task.title;
  modalDeadline.textContent = Number.isNaN(deadlineMs)
    ? "Deadline: Tidak valid"
    : `Deadline: ${new Date(deadlineMs).toLocaleString("id-ID", { dateStyle: "medium", timeStyle: "short" })}`;

  modalCountdown.textContent = formatRemainingTime(task.deadline, task.done);
  modalCountdown.className = `task-countdown mono ${!task.done && isOverdue ? "late" : ""}`;

  modalStatus.textContent = `Status: ${task.done ? "Selesai" : isOverdue ? "Terlambat" : "Belum selesai"}`;

  if (task.notes && task.notes.trim() !== "") {
    appendTextWithLinks(modalNotes, task.notes);
  } else {
    modalNotes.textContent = "Tidak ada catatan tambahan.";
  }

  renderSubtasks(task);

  modalPinBtn.textContent = task.pinned ? "Unpin" : "Pin";
  modalToggleBtn.textContent = task.done ? "Buka Lagi" : "Tandai Selesai";

  detailModal.classList.remove("hidden");
  renderFocusUI();
  syncModalOpenState();
}

function closeDetailModal() {
  activeModalTaskId = null;
  subtaskInput.value = "";
  detailModal.classList.add("hidden");
  renderFocusUI();
  syncModalOpenState();
}

modalCloseBtn.addEventListener("click", closeDetailModal);

detailModal.addEventListener("click", (e) => {
  if (e.target === detailModal) closeDetailModal();
});

modalPinBtn.addEventListener("click", () => {
  const target = tasks.find((t) => t.id === activeModalTaskId);
  if (!target) return;
  target.pinned = !target.pinned;
  saveTasks();
  renderTasks();
  openDetailModal(target);
  showToast(target.pinned ? "Tugas dipin ke atas." : "Pin dilepas.");
});

modalToggleBtn.addEventListener("click", () => {
  const target = tasks.find((t) => t.id === activeModalTaskId);
  if (!target) return;
  target.done = !target.done;
  saveTasks();
  renderTasks();
  openDetailModal(target);
  showToast(
    target.done ? "Mantap, satu tugas beres!" : "Tugas dibuka kembali.",
    target.done ? "success" : "info"
  );
});

modalEditBtn.addEventListener("click", () => {
  const target = tasks.find((t) => t.id === activeModalTaskId);
  if (!target) return;
  closeDetailModal();
  openEditModal(target);
});

modalDeleteBtn.addEventListener("click", () => {
  const target = tasks.find((t) => t.id === activeModalTaskId);
  if (!target) return;
  closeDetailModal();
  openDeleteModal(target);
});

// --- Modal Edit ---
function openEditModal(task) {
  editingId = task.id;
  editTitleInput.value = task.title;
  editNotesInput.value = task.notes || "";
  editDeadlineInput.value = task.deadline;
  editCategorySelect.value = task.category || "Lainnya";
  editPrioritySelect.value = task.priority || "sedang";
  editRemindSelect.value = String(task.remindBeforeMin ?? 60);

  editModal.classList.remove("hidden");
  syncModalOpenState();
  editTitleInput.focus();
}

function closeEditModal() {
  editingId = null;
  editForm.reset();
  editModal.classList.add("hidden");
  syncModalOpenState();
}

editCloseBtn.addEventListener("click", closeEditModal);
editCancelBtn.addEventListener("click", closeEditModal);

editModal.addEventListener("click", (e) => {
  if (e.target === editModal) closeEditModal();
});

editForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const title = editTitleInput.value.trim();
  const notes = editNotesInput.value.trim();
  if (!title) {
    editTitleInput.focus();
    return;
  }

  const target = tasks.find((t) => t.id === editingId);
  if (target) {
    target.title = title;
    target.notes = notes;
    target.deadline = editDeadlineInput.value;
    target.category = editCategorySelect.value;
    target.priority = editPrioritySelect.value;
    target.remindBeforeMin = Number(editRemindSelect.value);
    target.reminded = false;
  }

  saveTasks();
  renderTasks();
  renderFocusUI();
  closeEditModal();
  showToast("Perubahan tugas disimpan!", "success");
});

// --- Modal Konfirmasi Hapus ---
function openDeleteModal(task) {
  deleteMode = "single";
  deletingId = task.id;
  deleteModalHeading.textContent = "Hapus Tugas?";
  deleteConfirmText.innerHTML = "";
  deleteConfirmText.appendChild(document.createTextNode("Yakin mau hapus tugas ini secara permanen?"));
  deleteConfirmText.appendChild(document.createElement("br"));
  const strong = document.createElement("strong");
  strong.textContent = task.title;
  deleteConfirmText.appendChild(strong);
  deleteConfirmBtn.textContent = "Ya, Hapus";

  deleteModal.classList.remove("hidden");
  syncModalOpenState();
}

function openClearDoneModal() {
  const doneCount = tasks.filter((t) => t.done).length;
  if (doneCount === 0) return;

  deleteMode = "clear-done";
  deletingId = null;
  deleteModalHeading.textContent = "Bersihin Tugas Selesai?";
  deleteConfirmText.innerHTML = "";
  deleteConfirmText.appendChild(
    document.createTextNode(`Semua tugas yang sudah selesai (${doneCount} tugas) akan dihapus permanen.`)
  );
  deleteConfirmBtn.textContent = "Ya, Bersihin";

  deleteModal.classList.remove("hidden");
  syncModalOpenState();
}

clearDoneBtn.addEventListener("click", openClearDoneModal);

function closeDeleteModal() {
  deletingId = null;
  deleteMode = "single";
  deleteModal.classList.add("hidden");
  syncModalOpenState();
}

deleteCloseBtn.addEventListener("click", closeDeleteModal);
deleteCancelBtn.addEventListener("click", closeDeleteModal);

deleteModal.addEventListener("click", (e) => {
  if (e.target === deleteModal) closeDeleteModal();
});

deleteConfirmBtn.addEventListener("click", () => {
  if (deleteMode === "clear-done") {
    const doneTasks = tasks.filter((t) => t.done);
    const doneCount = doneTasks.length;
    if (doneTasks.some((t) => t.id === focusTaskId)) {
      closeAlarmModal();
      resetFocusTimer();
      focusTaskId = null;
    }
    tasks = tasks.filter((t) => !t.done);
    saveTasks();
    renderTasks();
    closeDeleteModal();
    showToast(`${doneCount} tugas selesai dibersihin.`, "warning");
    return;
  }

  if (!deletingId) return;
  if (editingId === deletingId) closeEditModal();
  if (focusTaskId === deletingId) {
    closeAlarmModal();
    resetFocusTimer();
    focusTaskId = null;
  }
  tasks = tasks.filter((t) => t.id !== deletingId);
  saveTasks();
  renderTasks();
  closeDeleteModal();
  showToast("Tugas dihapus.", "warning");
});

// Keyboard shortcuts
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    if (!settingsMenu.classList.contains("hidden")) {
      closeSettingsMenu();
      return;
    }
    if (!alarmModal.classList.contains("hidden")) return;
    if (!deleteModal.classList.contains("hidden")) closeDeleteModal();
    else if (!editModal.classList.contains("hidden")) closeEditModal();
    else if (!addTaskModal.classList.contains("hidden")) closeAddTaskModal();
    else if (!guideModal.classList.contains("hidden")) closeGuideModal();
    else if (!detailModal.classList.contains("hidden")) closeDetailModal();
  }
});

// --- Search & Filter ---
searchInput.addEventListener("input", renderTasks);

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    currentFilter = btn.dataset.filter;
    renderTasks();
  });
});

// --- Render List ---
function renderTasks() {
  updateStats();
  updateMoodText();
  taskList.innerHTML = "";

  const now = Date.now();
  const query = searchInput.value.trim().toLowerCase();

  const filtered = tasks.filter((task) => {
    const deadlineMs = new Date(task.deadline).getTime();
    const isOverdue = !Number.isNaN(deadlineMs) && deadlineMs < now;
    const category = (task.category || "Lainnya").toLowerCase();
    const notes = (task.notes || "").toLowerCase();
    const matchSearch =
      task.title.toLowerCase().includes(query) ||
      category.includes(query) ||
      notes.includes(query);

    if (!matchSearch) return false;
    if (currentFilter === "active") return !task.done;
    if (currentFilter === "done") return task.done;
    if (currentFilter === "overdue") return !task.done && isOverdue;
    return true;
  });

  filtered.sort((a, b) => {
    if (a.done !== b.done) return a.done ? 1 : -1;
    if (Boolean(a.pinned) !== Boolean(b.pinned)) return a.pinned ? -1 : 1;
    const timeA = new Date(a.deadline).getTime();
    const timeB = new Date(b.deadline).getTime();
    const validA = Number.isNaN(timeA) ? Infinity : timeA;
    const validB = Number.isNaN(timeB) ? Infinity : timeB;
    return validA - validB;
  });

  if (filtered.length === 0) {
    const emptyEl = document.createElement("li");
    emptyEl.className = "empty-state";
    emptyEl.textContent =
      tasks.length === 0
        ? "Belum ada tugas. Klik + Tugas di pojok kanan atas."
        : "Tidak ada tugas yang cocok dengan filter atau pencarian ini.";
    taskList.appendChild(emptyEl);
    return;
  }

  filtered.forEach((task) => {
    const li = document.createElement("li");
    const deadlineMs = new Date(task.deadline).getTime();
    const isOverdue = !Number.isNaN(deadlineMs) && deadlineMs < now;
    const category = task.category || "Lainnya";
    const priority = task.priority || "sedang";
    const subtasks = Array.isArray(task.subtasks) ? task.subtasks : [];

    li.className = `task-item ${task.pinned ? "pinned" : ""} ${task.done ? "done" : ""} ${!task.done && isOverdue ? "overdue" : ""}`;
    li.tabIndex = 0;

    li.addEventListener("click", (e) => {
      if (e.target.closest("button, a, input, label")) return;
      openDetailModal(task);
    });

    li.addEventListener("keydown", (e) => {
      if (e.target === li && (e.key === "Enter" || e.key === " ")) {
        e.preventDefault();
        openDetailModal(task);
      }
    });

    // Kiri: Checkbox bulat
    const checkBtn = document.createElement("button");
    checkBtn.type = "button";
    checkBtn.className = `task-check ${task.done ? "is-checked" : ""}`;
    checkBtn.setAttribute("aria-label", task.done ? `Tandai ${task.title} belum selesai` : `Tandai ${task.title} selesai`);
    checkBtn.setAttribute("aria-pressed", String(Boolean(task.done)));
    checkBtn.innerHTML = task.done ? SVG_CHECK : "";
    checkBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      task.done = !task.done;
      saveTasks();
      renderTasks();
      showToast(
        task.done ? "Mantap, satu tugas beres!" : "Tugas dibuka kembali.",
        task.done ? "success" : "info"
      );
    });

    // Tengah: Konten kartu
    const info = document.createElement("div");
    info.className = "task-info";

    const titleRow = document.createElement("div");
    titleRow.className = "task-title-row";

    const titleEl = document.createElement("span");
    titleEl.className = "task-title";
    titleEl.textContent = task.title;

    const catPill = document.createElement("span");
    catPill.className = "pill pill-sm";
    catPill.textContent = category;

    titleRow.append(titleEl, catPill);
    info.appendChild(titleRow);

    if (task.notes && task.notes.trim() !== "") {
      const notesEl = document.createElement("p");
      notesEl.className = "task-notes";
      appendTextWithLinks(notesEl, task.notes);
      info.appendChild(notesEl);
    }

    const metaRow = document.createElement("div");
    metaRow.className = "task-meta-row";

    const prioWrap = document.createElement("span");
    prioWrap.className = "meta-item";
    const prioDot = document.createElement("span");
    prioDot.className = `prio-dot prio-${priority}`;
    prioWrap.append(prioDot, document.createTextNode(PRIORITY_LABELS[priority] || priority));
    metaRow.appendChild(prioWrap);

    const sep1 = document.createElement("span");
    sep1.className = "meta-sep";
    sep1.textContent = "·";
    metaRow.appendChild(sep1);

    const dateEl = document.createElement("span");
    dateEl.className = "meta-item";
    dateEl.textContent = Number.isNaN(deadlineMs)
      ? "Deadline invalid"
      : new Date(deadlineMs).toLocaleString("id-ID", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
    metaRow.appendChild(dateEl);

    const sep2 = document.createElement("span");
    sep2.className = "meta-sep";
    sep2.textContent = "·";
    metaRow.appendChild(sep2);

    const countdownEl = document.createElement("span");
    countdownEl.className = `meta-item task-countdown mono ${!task.done && isOverdue ? "late" : ""}`;
    countdownEl.textContent = formatRemainingTime(task.deadline, task.done);
    metaRow.appendChild(countdownEl);

    if (subtasks.length > 0) {
      const subDone = subtasks.filter((s) => s.done).length;
      const sep3 = document.createElement("span");
      sep3.className = "meta-sep";
      sep3.textContent = "·";
      const subEl = document.createElement("span");
      subEl.className = "meta-item mono";
      subEl.textContent = `${subDone}/${subtasks.length} sub`;
      metaRow.append(sep3, subEl);
    }

    info.appendChild(metaRow);

    // Kanan: 1 ikon Pin minimalis
    const pinBtn = document.createElement("button");
    pinBtn.type = "button";
    pinBtn.className = `icon-pin-btn ${task.pinned ? "is-pinned" : ""}`;
    pinBtn.setAttribute("aria-label", task.pinned ? `Lepas pin ${task.title}` : `Pin ${task.title}`);
    pinBtn.setAttribute("aria-pressed", String(Boolean(task.pinned)));
    pinBtn.title = task.pinned ? "Unpin tugas" : "Pin ke atas";
    pinBtn.innerHTML = SVG_PIN;
    pinBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      task.pinned = !task.pinned;
      saveTasks();
      renderTasks();
      showToast(task.pinned ? "Tugas dipin ke atas." : "Pin dilepas.");
    });

    li.append(checkBtn, info, pinBtn);
    taskList.appendChild(li);
  });
}

// --- Tambah Tugas Baru ---
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const title = titleInput.value.trim();
  const notes = notesInput.value.trim();
  if (!title) {
    titleInput.focus();
    return;
  }

  tasks.push({
    id: generateId(),
    title,
    notes,
    deadline: deadlineInput.value,
    category: categorySelect.value,
    priority: prioritySelect.value,
    remindBeforeMin: Number(remindSelect.value),
    done: false,
    pinned: false,
    reminded: false,
    subtasks: [],
  });

  saveTasks();
  renderTasks();
  form.reset();
  closeAddTaskModal();
  showToast("Tugas baru ditambahkan!", "success");
});

// --- Pengingat ---
function checkReminders() {
  const now = Date.now();
  let changed = false;
  const dueTasks = [];

  tasks.forEach((task) => {
    if (task.done || task.reminded) return;
    const deadlineMs = new Date(task.deadline).getTime();
    if (Number.isNaN(deadlineMs)) return;

    const remindMin = Number(task.remindBeforeMin) || 0;
    const remindAtMs = deadlineMs - remindMin * 60 * 1000;
    if (now >= remindAtMs) {
      task.reminded = true;
      changed = true;
      dueTasks.push(task);
    }
  });

  if (dueTasks.length > 0) {
    if ("Notification" in window && Notification.permission === "granted") {
      dueTasks.forEach((task) => {
        new Notification("Pengingat Tugas", {
          body: `${task.title} — Deadline: ${new Date(task.deadline).toLocaleString("id-ID")}`,
        });
      });
    } else {
      const titles = dueTasks.map((t) => t.title).join(", ");
      showToast(`Pengingat: ${titles}`, "warning");
    }
  }

  if (changed) saveTasks();
}

updateNotifMenuLabel();
renderTasks();
renderFocusUI();
checkReminders();
setInterval(() => {
  checkReminders();
  renderTasks();
}, 30000);