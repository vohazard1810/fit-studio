/* ============================================================================
 * E-KING SPORT HOME TRAINING — BỘ ĐIỀU KHIỂN CHUẨN HEVY & NIKE TRAINING CLUB
 * - Giao diện Sáng (Clean Daylight #F8FAFC / #FFFFFF) rõ nét, sang trọng như App iOS/Android
 * - Sơ đồ Bàn chống đẩy E-KING SPORT: Hiển thị trực tiếp ẢNH THẬT `board-topdown.jpg`
 *   với lớp phủ SVG 22 lỗ cắm và 2 tay cầm xanh nhạt (#38BDF8) khớp chính xác 100%
 * - Bảng đánh dấu từng Hiệp (Set 1, Set 2, Set 3) chuẩn ứng dụng Hevy
 * ============================================================================ */

const STORAGE_KEY = 'fit_studio_pro_v5';

const SVG_ICONS = {
  check: '<svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>',
  play: '<svg class="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="6 4 20 12 6 20 6 4"/></svg>',
  pause: '<svg class="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/></svg>',
  volOn: '<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>',
  volOff: '<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>'
};

function getTodayDateKey() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function getRealWeekdayIndex() {
  return (new Date().getDay() + 6) % 7;
}

function formatVietnameseToday() {
  const now = new Date();
  const names = ['Chủ Nhật', 'Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5', 'Thứ 6', 'Thứ 7'];
  const d = String(now.getDate()).padStart(2, '0');
  const m = String(now.getMonth() + 1).padStart(2, '0');
  return `${names[now.getDay()]}, ${d}/${m}`;
}

window.appState = {
  activeTab: 'simulator',
  timeSlot: 'morning',
  soundEnabled: true,
  difficulty: 'knee',
  cameraView: 'auto', // 'auto' | 'side' | 'front' | 'split'
  todayKey: getTodayDateKey(),
  realWeekdayIndex: getRealWeekdayIndex(),
  selectedDayIndex: getRealWeekdayIndex(),
  selectedExerciseIndex: 0,
  tempoMultiplier: 1.0,
  animPaused: false,
  liveRepCount: 0,
  lastRepPhase: 0,

  timerRunning: false,
  timerMode: 'work',
  timerSecondsLeft: 45,
  timerTotalSeconds: 45,
  currentSet: 1,
  completedSetsMap: {}, // { 'pushup_blue_t2_1': true, ... }

  selectedBoardColor: 'blue',
  selectedVariantIndex: 0,

  gripperResistance: 45,
  gripperActiveHand: 'right',
  gripperTodayRightReps: 0,
  gripperTodayLeftReps: 0,
  gripperMetroRunning: false,
  gripperMetroBpm: 30,

  completedByDate: {},
  completedExercises: {},
  waterByDate: {},
  waterGlasses: 0,
  mealsByDate: {},
  gripperLogByDate: {},
  weightLogs: []
};

let timerIntervalId = null;
let gripperMetroIntervalId = null;
let audioCtx = null;

function playBeep(freq = 580, duration = 0.08, type = 'sine') {
  if (!appState.soundEnabled) return;
  try {
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) audioCtx = new AC();
    }
    if (!audioCtx) return;
    if (audioCtx.state === 'suspended') audioCtx.resume();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
    gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + duration);
  } catch (e) {}
}

function saveState() {
  try {
    appState.completedByDate[appState.todayKey] = appState.completedExercises;
    appState.waterByDate[appState.todayKey] = appState.waterGlasses;
    appState.mealsByDate[appState.todayKey] = MEAL_ITEMS.map(m => ({ id: m.id, checked: m.checked }));
    appState.gripperLogByDate[appState.todayKey] = {
      right: appState.gripperTodayRightReps,
      left: appState.gripperTodayLeftReps,
      res: appState.gripperResistance
    };

    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      difficulty: appState.difficulty,
      soundEnabled: appState.soundEnabled,
      gripperResistance: appState.gripperResistance,
      completedByDate: appState.completedByDate,
      waterByDate: appState.waterByDate,
      mealsByDate: appState.mealsByDate,
      gripperLogByDate: appState.gripperLogByDate,
      weightLogs: appState.weightLogs
    }));
    updateHeaderStats();
  } catch (e) {}
}

function loadState() {
  appState.todayKey = getTodayDateKey();
  appState.realWeekdayIndex = getRealWeekdayIndex();
  appState.selectedDayIndex = appState.realWeekdayIndex;

  const hr = new Date().getHours();
  appState.timeSlot = hr >= 18 ? 'evening' : 'morning';

  try {
    const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem('fit_sim_clean_v3');
    if (!raw) return;
    const data = JSON.parse(raw);

    if (data.difficulty) appState.difficulty = data.difficulty;
    if (typeof data.soundEnabled === 'boolean') appState.soundEnabled = data.soundEnabled;
    if (data.gripperResistance) appState.gripperResistance = data.gripperResistance;
    if (data.completedByDate) appState.completedByDate = data.completedByDate;
    if (data.waterByDate) appState.waterByDate = data.waterByDate;
    if (data.mealsByDate) appState.mealsByDate = data.mealsByDate;
    if (data.gripperLogByDate) appState.gripperLogByDate = data.gripperLogByDate;
    if (Array.isArray(data.weightLogs) && data.weightLogs.length > 0) {
      appState.weightLogs = data.weightLogs;
    }

    appState.completedExercises = appState.completedByDate[appState.todayKey] || {};
    appState.waterGlasses = appState.waterByDate[appState.todayKey] || 0;

    if (Array.isArray(appState.mealsByDate[appState.todayKey])) {
      appState.mealsByDate[appState.todayKey].forEach(sm => {
        const m = MEAL_ITEMS.find(x => x.id === sm.id);
        if (m) m.checked = !!sm.checked;
      });
    }

    const gToday = appState.gripperLogByDate[appState.todayKey];
    if (gToday) {
      appState.gripperTodayRightReps = gToday.right || 0;
      appState.gripperTodayLeftReps = gToday.left || 0;
    }
  } catch (e) {}
}

function updateHeaderStats() {
  const gripperTotalToday = (appState.gripperTodayRightReps || 0) + (appState.gripperTodayLeftReps || 0);
  const activeDaysCount = Object.keys(appState.completedByDate || {}).filter(k => {
    const map = appState.completedByDate[k];
    return map && Object.values(map).some(Boolean);
  }).length + (gripperTotalToday > 0 && !Object.values(appState.completedExercises || {}).some(Boolean) ? 1 : 0);

  const streakEl = document.getElementById('headerStreakCount');
  if (streakEl) streakEl.textContent = `${Math.max(1, activeDaysCount)} ngày`;
}

// ============================================================================
// CHUYỂN TAB CHÍNH (HEVY CLEAN LIGHT DESIGN)
// ============================================================================
function switchMainTab(tab) {
  appState.activeTab = tab;
  const tabs = ['simulator', 'gripper', 'nutrition', 'progress'];
  tabs.forEach(t => {
    const view = document.getElementById(`view_${t}`);
    const btn = document.getElementById(`tabBtn_${t}`);
    const mobBtn = document.getElementById(`mobNav_${t}`);
    if (view) view.classList.toggle('hidden', t !== tab);
    if (btn) {
      btn.className = (t === tab)
        ? 'px-3.5 py-1.5 rounded-lg text-xs font-bold bg-slate-900 text-white shadow-sm transition'
        : 'px-3.5 py-1.5 rounded-lg text-xs font-semibold text-slate-600 hover:text-slate-900 transition';
    }
    if (mobBtn) {
      mobBtn.className = (t === tab)
        ? 'flex-1 py-2 px-1 flex flex-col items-center justify-center gap-1 text-blue-600 font-bold transition active:scale-95'
        : 'flex-1 py-2 px-1 flex flex-col items-center justify-center gap-1 text-slate-400 hover:text-slate-700 font-medium transition active:scale-95';
    }
  });

  window.scrollTo({ top: 0, behavior: 'smooth' });
  if (tab === 'gripper') renderGripperStudio();
  if (tab === 'nutrition') renderNutrition();
  if (tab === 'progress') renderProgressDashboard();
}

function getActiveScheduleDays() {
  return appState.timeSlot === 'morning' ? MORNING_DAYS : EVENING_DAYS;
}

function getCurrentExercise() {
  const days = getActiveScheduleDays();
  const day = days[appState.selectedDayIndex] || days[0];
  return day.exercises[appState.selectedExerciseIndex] || day.exercises[0];
}

function setTimeSlot(slot) {
  appState.timeSlot = slot;
  appState.selectedExerciseIndex = 0;

  const mBtn = document.getElementById('slotMorningBtn');
  const eBtn = document.getElementById('slotEveningBtn');
  if (mBtn && eBtn) {
    mBtn.className = slot === 'morning'
      ? 'flex-1 sm:flex-initial py-2 px-3.5 rounded-lg font-bold text-xs bg-white text-slate-900 shadow-sm border border-slate-200/80 transition'
      : 'flex-1 sm:flex-initial py-2 px-3.5 rounded-lg font-semibold text-xs text-slate-600 hover:text-slate-900 transition';
    eBtn.className = slot === 'evening'
      ? 'flex-1 sm:flex-initial py-2 px-3.5 rounded-lg font-bold text-xs bg-white text-slate-900 shadow-sm border border-slate-200/80 transition'
      : 'flex-1 sm:flex-initial py-2 px-3.5 rounded-lg font-semibold text-xs text-slate-600 hover:text-slate-900 transition';
  }

  renderDaySelector();
  renderExercisePlaylist();
  loadCurrentExerciseIntoSimulator();
}

function setDifficulty(level) {
  appState.difficulty = level;
  const kBtn = document.getElementById('diffKneeBtn');
  const sBtn = document.getElementById('diffStandardBtn');
  if (kBtn && sBtn) {
    kBtn.className = level === 'knee'
      ? 'px-3 py-1.5 rounded-md font-bold text-xs bg-white text-slate-900 shadow-sm border border-slate-200 transition'
      : 'px-3 py-1.5 rounded-md font-semibold text-xs text-slate-500 hover:text-slate-800 transition';
    sBtn.className = level === 'standard'
      ? 'px-3 py-1.5 rounded-md font-bold text-xs bg-white text-slate-900 shadow-sm border border-slate-200 transition'
      : 'px-3 py-1.5 rounded-md font-semibold text-xs text-slate-500 hover:text-slate-800 transition';
  }
  saveState();
}

function setCameraView(mode) {
  appState.cameraView = mode;
  ['auto', 'side', 'front', 'split'].forEach(m => {
    const btn = document.getElementById(`camBtn_${m}`);
    if (btn) {
      btn.className = (m === mode)
        ? 'px-2.5 py-1 rounded-md font-bold text-[11px] bg-slate-900 text-white shadow-sm transition'
        : 'px-2.5 py-1 rounded-md font-semibold text-[11px] text-slate-600 hover:text-slate-900 transition';
    }
  });
}

function toggleSound() {
  appState.soundEnabled = !appState.soundEnabled;
  const btn = document.getElementById('soundToggleBtn');
  if (btn) {
    btn.innerHTML = appState.soundEnabled ? SVG_ICONS.volOn : SVG_ICONS.volOff;
  }
  if (appState.soundEnabled) playBeep(660, 0.08);
  saveState();
}

function toggleAnimationPause() {
  appState.animPaused = !appState.animPaused;
  const btn = document.getElementById('pauseAnimBtn');
  if (btn) {
    btn.textContent = appState.animPaused ? 'Tiếp tục' : 'Tạm dừng';
  }
}

function setTempo(mult) {
  appState.tempoMultiplier = mult;
  const btn = document.getElementById('tempoToggleBtn');
  if (btn) {
    btn.textContent = mult === 1.0 ? 'Tốc độ: 1.0x' : 'Chậm: 0.65x';
  }
}

// ============================================================================
// THANH CHỌN 7 NGÀY TRONG TUẦN
// ============================================================================
function selectDay(idx) {
  appState.selectedDayIndex = idx;
  appState.selectedExerciseIndex = 0;
  renderDaySelector();
  renderExercisePlaylist();
  loadCurrentExerciseIntoSimulator();
}

function renderDaySelector() {
  const days = getActiveScheduleDays();
  const container = document.getElementById('daySelectorGrid');
  if (!container) return;

  container.innerHTML = days.map((d, idx) => {
    const isSelected = idx === appState.selectedDayIndex;
    const isRealToday = idx === appState.realWeekdayIndex;
    const scheduled = d.exercises.filter(ex => ex.sets > 0); const doneInDay = scheduled.filter(ex => appState.completedExercises[ex.id]).length;
    const allDone = doneInDay === scheduled.length && scheduled.length > 0;

    return `
      <button onclick="selectDay(${idx})"
        class="min-w-[96px] sm:min-w-0 shrink-0 snap-center py-2.5 px-3 rounded-xl border text-left transition select-none active:scale-95 ${
          isSelected
            ? 'bg-slate-900 border-slate-900 text-white shadow-sm'
            : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300'
        }">
        <div class="flex items-center justify-between gap-1">
          <span class="text-xs font-extrabold ${isSelected ? 'text-white' : 'text-slate-900'}">${d.shortName}</span>
          ${isRealToday ? `<span class="px-1.5 py-0.5 rounded text-[9px] font-bold ${isSelected ? 'bg-blue-500 text-white' : 'bg-blue-100 text-blue-700'}">HÔM NAY</span>` : ''}
          ${!isRealToday && allDone ? '<span class="text-emerald-500 text-[10px] font-bold">XONG</span>' : ''}
        </div>
        <div class="text-[11px] font-medium mt-0.5 truncate ${isSelected ? 'text-slate-300' : 'text-slate-500'}">${d.tag}</div>
        <div class="text-[10px] font-mono ${isSelected ? 'text-slate-400' : 'text-slate-400'} mt-0.5">${scheduled.length ? `${doneInDay}/${scheduled.length} bài` : `Không bắt buộc`}</div>
      </button>
    `;
  }).join('');
}

function selectExercise(idx) {
  appState.selectedExerciseIndex = idx;
  renderExercisePlaylist();
  loadCurrentExerciseIntoSimulator();
}

function toggleExerciseDone(exId, event) {
  if (event) event.stopPropagation();
  appState.completedExercises[exId] = !appState.completedExercises[exId];
  if (appState.completedExercises[exId]) playBeep(780, 0.1);
  saveState();
  renderDaySelector();
  renderExercisePlaylist();
  renderHevySetTable();
}

function resetDayProgress() {
  const days = getActiveScheduleDays();
  const day = days[appState.selectedDayIndex] || days[0];
  day.exercises.forEach(ex => {
    delete appState.completedExercises[ex.id];
    for (let s = 1; s <= 5; s++) {
      delete appState.completedSetsMap[`${ex.id}_${s}`];
    }
  });
  saveState();
  renderDaySelector();
  renderExercisePlaylist();
  renderHevySetTable();
}

function renderExercisePlaylist() {
  const days = getActiveScheduleDays();
  const day = days[appState.selectedDayIndex] || days[0];

  const titleEl = document.getElementById('dayPlaylistTitle');
  const subEl = document.getElementById('dayPlaylistSub');
  if (titleEl) titleEl.textContent = `${day.fullName} — ${day.tag}`;
  if (subEl) subEl.textContent = day.focus || '';

  const listEl = document.getElementById('exerciseListContainer');
  if (!listEl) return;

  listEl.innerHTML = day.exercises.map((ex, idx) => {
    const isSelected = idx === appState.selectedExerciseIndex;
    const isDone = !!appState.completedExercises[ex.id];
    const cleanName = ex.name.replace(/^(Bài\s*\d+:\s*|\d+\.\s*)/i, '');

    return `
      <div onclick="selectExercise(${idx})"
        class="py-3.5 px-3.5 transition cursor-pointer flex items-center justify-between gap-3 ${
          isSelected ? 'bg-blue-50/90' : 'hover:bg-slate-50'
        }">
        <div class="flex items-center gap-3 min-w-0">
          <button onclick="toggleExerciseDone('${ex.id}', event)"
            aria-label="Đánh dấu hoàn thành"
            class="w-6 h-6 rounded-lg flex items-center justify-center border transition shrink-0 ${
              isDone
                ? 'bg-emerald-600 border-emerald-600 text-white'
                : 'bg-white border-slate-300 text-transparent hover:border-slate-400'
            }">
            ${SVG_ICONS.check}
          </button>
          <div class="min-w-0">
            <div class="flex items-center gap-2">
              <span class="text-[11px] font-mono font-bold ${isSelected ? 'text-blue-600' : 'text-slate-400'}">0${idx + 1}</span>
              <span class="text-sm font-bold ${isDone ? 'line-through text-slate-400' : 'text-slate-900'} truncate">${cleanName}</span>
            </div>
            <div class="text-xs text-slate-500 mt-0.5 truncate">
              ${ex.equip} <span class="text-slate-300 mx-1">•</span> <span class="font-semibold text-slate-700">${ex.sets} hiệp × ${ex.reps}</span>
            </div>
          </div>
        </div>
        <span class="text-xs font-mono font-bold px-2.5 py-1 rounded-md shrink-0 ${
          isSelected ? 'bg-blue-600 text-white' : 'text-slate-600 bg-slate-100'
        }">${ex.durationSec}s</span>
      </div>
    `;
  }).join('');
}

// BẢNG LOG TỪNG HIỆP TẬP (SET 1, SET 2, SET 3) CHUẨN HEVY WORKOUT TRACKER
function toggleHevySet(setNum) {
  const ex = getCurrentExercise();
  if (!ex) return;
  const key = `${ex.id}_${setNum}`;
  appState.completedSetsMap[key] = !appState.completedSetsMap[key];

  if (appState.completedSetsMap[key]) {
    playBeep(760, 0.1);
    // Nếu chưa xong hết các hiệp thì tự bật đồng hồ đếm ngược nghỉ giữa hiệp
    let allSetsDone = true;
    for (let s = 1; s <= ex.sets; s++) {
      if (!appState.completedSetsMap[`${ex.id}_${s}`]) allSetsDone = false;
    }
    if (allSetsDone) {
      appState.completedExercises[ex.id] = true;
      saveState();
      renderDaySelector();
      renderExercisePlaylist();
    } else {
      appState.currentSet = Math.min(ex.sets, setNum + 1);
      startRestCountdown(ex.restSec || 45);
    }
  }
  renderHevySetTable();
}

function renderHevySetTable() {
  const ex = getCurrentExercise();
  const container = document.getElementById('hevySetTableBody');
  if (!ex || !container) return;

  let rowsHtml = '';
  for (let s = 1; s <= ex.sets; s++) {
    const key = `${ex.id}_${s}`;
    const isChecked = !!appState.completedSetsMap[key] || !!appState.completedExercises[ex.id];
    rowsHtml += `
      <div onclick="toggleHevySet(${s})"
        class="grid grid-cols-12 items-center py-2.5 px-3 rounded-lg text-xs transition cursor-pointer ${
          isChecked ? 'bg-emerald-50/90 text-emerald-950' : 'bg-slate-50 hover:bg-slate-100 text-slate-800'
        }">
        <div class="col-span-2 font-mono font-bold text-slate-500">#${s}</div>
        <div class="col-span-5 text-slate-600 truncate">${ex.equip.split('•')[0].trim()}</div>
        <div class="col-span-3 font-semibold text-slate-900">${ex.reps}</div>
        <div class="col-span-2 flex justify-end">
          <span class="w-6 h-6 rounded-md flex items-center justify-center border transition ${
            isChecked ? 'bg-emerald-600 border-emerald-600 text-white' : 'bg-white border-slate-300 text-transparent'
          }">
            ${SVG_ICONS.check}
          </span>
        </div>
      </div>
    `;
  }
  container.innerHTML = rowsHtml;
}

// ============================================================================
// NẠP BÀI TẬP VÀO BỘ MÔ PHỎNG 1 GÓC NHÌN & SƠ ĐỒ BÀN E-KING SPORT
// ============================================================================
function loadCurrentExerciseIntoSimulator() {
  const ex = getCurrentExercise();
  if (!ex) return;

  appState.liveRepCount = 0;
  appState.currentSet = 1;
  stopTimerInterval();
  appState.timerMode = 'work';
  appState.timerTotalSeconds = ex.durationSec || 45;
  appState.timerSecondsLeft = appState.timerTotalSeconds;

  const metaLine = document.getElementById('simMetaLine');
  const titleEl = document.getElementById('simExerciseTitle');
  const formEl = document.getElementById('simFormTip');
  const mistakeEl = document.getElementById('simMistakeTip');
  const repEl = document.getElementById('simLiveRepCount');

  if (metaLine) metaLine.textContent = `${ex.muscle || 'Toàn thân'} • ${ex.equip}`;
  if (titleEl) titleEl.textContent = ex.name;
  if (formEl) formEl.textContent = ex.formTip;
  if (mistakeEl) mistakeEl.textContent = `Lưu ý tránh sai: ${ex.mistakeTip}`;
  if (repEl) repEl.textContent = '0';

  const boardSec = document.getElementById('boardCardSection');
  const gripperQuickCard = document.getElementById('gripperQuickAdjustBar');
  const isGripper = (ex.animType || '').startsWith('gripper_');

  if (ex.boardColor && ex.boardColor !== 'none') {
    if (boardSec) boardSec.classList.remove('hidden');
    if (gripperQuickCard) gripperQuickCard.classList.add('hidden');
    selectBoardColor(ex.boardColor, 0);
  } else {
    if (boardSec) boardSec.classList.add('hidden');
    if (gripperQuickCard) {
      gripperQuickCard.classList.toggle('hidden', !isGripper);
      if (isGripper && ex.gripperRecommendedLevel) {
        setGripperResistance(ex.gripperRecommendedLevel, false);
      }
    }
  }

  renderHevySetTable();
  updateTimerUI();
}

// ============================================================================
// SƠ ĐỒ BÀN CHỐNG ĐẨY E-KING SPORT TRÊN ẢNH THẬT `board-topdown.jpg` (1004 x 310)
// ============================================================================
function selectBoardColor(color, variantIdx = 0) {
  appState.selectedBoardColor = color;
  appState.selectedVariantIndex = variantIdx;
  renderBoardDiagram();
}

function renderBoardDiagram() {
  const color = appState.selectedBoardColor || 'blue';
  const colorInfo = BOARD_COLOR_INFO[color] || BOARD_COLOR_INFO.blue;
  const activeVariant = colorInfo.variants[appState.selectedVariantIndex] || colorInfo.variants[0];

  const btnMap = {
    blue:   { id: 'boardBtnBlue',   dot: 'bg-blue-600' },
    red:    { id: 'boardBtnRed',    dot: 'bg-red-600' },
    yellow: { id: 'boardBtnYellow', dot: 'bg-amber-500' },
    green:  { id: 'boardBtnGreen',  dot: 'bg-teal-600' }
  };

  Object.keys(btnMap).forEach(k => {
    const el = document.getElementById(btnMap[k].id);
    if (el) {
      el.className = (k === color)
        ? 'py-2 px-3 rounded-lg text-xs font-bold bg-slate-900 text-white shadow-sm transition flex items-center justify-center gap-2'
        : 'py-2 px-3 rounded-lg text-xs font-semibold bg-slate-100 border border-slate-200 text-slate-700 hover:bg-slate-200 transition flex items-center justify-center gap-2';
    }
  });

  const varContainer = document.getElementById('variantButtonsContainer');
  if (varContainer) {
    varContainer.innerHTML = colorInfo.variants.map((v, i) => {
      const active = i === appState.selectedVariantIndex;
      return `
        <button onclick="selectBoardColor('${color}', ${i})"
          class="px-3 py-1.5 rounded-lg text-xs font-semibold border transition ${
            active
              ? 'bg-blue-600 border-blue-600 text-white shadow-sm'
              : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300'
          }">
          ${v.btnLabel}
        </button>
      `;
    }).join('');
  }

  // Vẽ đánh dấu 22 lỗ cắm trực tiếp trên nền ảnh thật `board-topdown.jpg`
  const holesLayer = document.getElementById('boardHolesLayer');
  const activeHoleKeys = new Set([...activeVariant.leftHoles, ...activeVariant.rightHoles]);

  if (holesLayer) {
    let holesSvg = '';
    Object.keys(BOARD_HOLES).forEach(hKey => {
      const h = BOARD_HOLES[hKey];
      const isSelected = activeHoleKeys.has(hKey);
      if (isSelected) {
        holesSvg += `
          <g class="hole-pulse">
            <circle cx="${h.x}" cy="${h.y}" r="28" fill="${colorInfo.hex}" fill-opacity="0.35" stroke="#ffffff" stroke-width="3"/>
            <circle cx="${h.x}" cy="${h.y}" r="17" fill="#090d16" stroke="#38bdf8" stroke-width="4"/>
            <text x="${h.x}" y="${h.y + 4}" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="900">${h.label}</text>
          </g>
        `;
      } else {
        holesSvg += `
          <g opacity="0.82">
            <circle cx="${h.x}" cy="${h.y}" r="13" fill="#090d16" fill-opacity="0.55" stroke="#ffffff" stroke-opacity="0.5" stroke-width="1.5"/>
            <text x="${h.x}" y="${h.y + 3.5}" text-anchor="middle" fill="#f8fafc" font-size="9.5" font-weight="700">${h.label}</text>
          </g>
        `;
      }
    });
    holesLayer.innerHTML = holesSvg;
  }

  const [lA, lB] = activeVariant.leftHoles.map(k => BOARD_HOLES[k]);
  const [rA, rB] = activeVariant.rightHoles.map(k => BOARD_HOLES[k]);

  const setHandleLine = (barId, innerId, p1, p2) => {
    const bar = document.getElementById(barId);
    const inner = document.getElementById(innerId);
    if (bar && p1 && p2) {
      bar.setAttribute('x1', p1.x); bar.setAttribute('y1', p1.y);
      bar.setAttribute('x2', p2.x); bar.setAttribute('y2', p2.y);
    }
    if (inner && p1 && p2) {
      inner.setAttribute('x1', p1.x); inner.setAttribute('y1', p1.y);
      inner.setAttribute('x2', p2.x); inner.setAttribute('y2', p2.y);
    }
  };

  setHandleLine('handleBarLeft', 'handleInnerLeft', lA, lB);
  setHandleLine('handleBarRight', 'handleInnerRight', rA, rB);

  const coordSummary = document.getElementById('holeCoordSummary');
  if (coordSummary && lA && lB && rA && rB) {
    coordSummary.innerHTML = `Tay Trái cắm lỗ: <strong class="text-blue-700 font-mono">${lA.label} – ${lB.label}</strong> <span class="mx-1.5 text-slate-300">•</span> Tay Phải cắm lỗ: <strong class="text-blue-700 font-mono">${rA.label} – ${rB.label}</strong>`;
  }

  const descEl = document.getElementById('boardDetailDesc');
  if (descEl) descEl.textContent = activeVariant.desc;
}

// ============================================================================
// ĐỒNG HỒ DẪN TẬP & NGHỈ GIỮA HIỆP (CÓ NÚT -15s / +15s CHUẨN HEVY)
// ============================================================================
function stopTimerInterval() {
  if (timerIntervalId) {
    clearInterval(timerIntervalId);
    timerIntervalId = null;
  }
  appState.timerRunning = false;
}

function formatMMSS(sec) {
  const s = Math.max(0, Math.round(sec));
  const m = String(Math.floor(s / 60)).padStart(2, '0');
  const r = String(s % 60).padStart(2, '0');
  return `${m}:${r}`;
}

function adjustTimerSeconds(delta) {
  appState.timerSecondsLeft = Math.max(5, appState.timerSecondsLeft + delta);
  appState.timerTotalSeconds = Math.max(appState.timerTotalSeconds, appState.timerSecondsLeft);
  updateTimerUI();
}

function startRestCountdown(restSeconds = 45) {
  stopTimerInterval();
  appState.timerMode = 'rest';
  appState.timerTotalSeconds = restSeconds;
  appState.timerSecondsLeft = restSeconds;
  appState.timerRunning = true;
  updateTimerUI();

  timerIntervalId = setInterval(() => {
    appState.timerSecondsLeft -= 1;
    if (appState.timerSecondsLeft <= 0) {
      playBeep(920, 0.2);
      stopTimerInterval();
      const ex = getCurrentExercise();
      appState.timerMode = 'work';
      appState.timerTotalSeconds = ex ? ex.durationSec : 45;
      appState.timerSecondsLeft = appState.timerTotalSeconds;
    }
    updateTimerUI();
  }, 1000);
}

function updateTimerUI() {
  const ex = getCurrentExercise();
  const totalSets = ex ? ex.sets : 3;

  const disp = document.getElementById('timerDisplay');
  const phaseTitle = document.getElementById('timerPhaseTitle');
  const setBadge = document.getElementById('setTrackerBadge');
  const targetReps = document.getElementById('targetRepsDisplay');
  const bar = document.getElementById('timerProgressBar');
  const startBtn = document.getElementById('startSetBtn');

  if (disp) disp.textContent = formatMMSS(appState.timerSecondsLeft);
  if (setBadge) setBadge.textContent = `HIỆP ${appState.currentSet}/${totalSets}`;
  if (targetReps && ex) targetReps.textContent = ex.reps;

  const pct = appState.timerTotalSeconds > 0
    ? Math.max(0, Math.min(100, (appState.timerSecondsLeft / appState.timerTotalSeconds) * 100))
    : 100;

  if (bar) {
    bar.style.width = `${pct}%`;
    bar.className = appState.timerMode === 'work'
      ? 'h-full bg-blue-600 transition-all duration-300'
      : 'h-full bg-amber-500 transition-all duration-300';
  }

  if (phaseTitle) {
    if (appState.timerMode === 'rest') {
      phaseTitle.textContent = 'ĐANG NGHỈ PHỤC HỒI GIỮA HIỆP';
      phaseTitle.className = 'text-[11px] font-bold uppercase tracking-wider text-amber-600';
    } else {
      phaseTitle.textContent = appState.timerRunning ? 'ĐANG TRONG HIỆP TẬP' : 'SẴN SÀNG VÀO HIỆP';
      phaseTitle.className = 'text-[11px] font-bold uppercase tracking-wider text-slate-500';
    }
  }

  if (startBtn) {
    startBtn.innerHTML = appState.timerRunning
      ? `${SVG_ICONS.pause}<span>Tạm dừng</span>`
      : `${SVG_ICONS.play}<span>Bắt đầu hiệp</span>`;
  }
}

function startOrPauseTimer() {
  if (appState.timerRunning) {
    stopTimerInterval();
    updateTimerUI();
    return;
  }

  appState.timerRunning = true;
  playBeep(620, 0.09);
  updateTimerUI();

  timerIntervalId = setInterval(() => {
    appState.timerSecondsLeft -= 1;
    if (appState.timerSecondsLeft <= 3 && appState.timerSecondsLeft > 0) {
      playBeep(520, 0.06);
    }
    if (appState.timerSecondsLeft <= 0) {
      playBeep(880, 0.22);
      if (appState.timerMode === 'work') {
        completeCurrentSet();
      } else {
        stopTimerInterval();
        const ex = getCurrentExercise();
        appState.timerMode = 'work';
        appState.timerTotalSeconds = ex ? ex.durationSec : 45;
        appState.timerSecondsLeft = appState.timerTotalSeconds;
        updateTimerUI();
      }
      return;
    }
    updateTimerUI();
  }, 1000);
}

function completeCurrentSet() {
  stopTimerInterval();
  const ex = getCurrentExercise();
  const totalSets = ex ? ex.sets : 3;

  if (ex) {
    appState.completedSetsMap[`${ex.id}_${appState.currentSet}`] = true;
    renderHevySetTable();
  }

  if (appState.currentSet < totalSets) {
    appState.currentSet += 1;
    startRestCountdown((ex && ex.restSec) ? ex.restSec : 50);
  } else {
    if (ex) {
      appState.completedExercises[ex.id] = true;
      saveState();
      renderDaySelector();
      renderExercisePlaylist();
      renderHevySetTable();
    }
    appState.currentSet = 1;
    appState.timerMode = 'work';
    appState.timerTotalSeconds = ex ? ex.durationSec : 45;
    appState.timerSecondsLeft = appState.timerTotalSeconds;
    playBeep(980, 0.25);
    updateTimerUI();
  }
}

// ============================================================================
// TAB 2: TRẠM 05 BÀI TẬP KÌM BÓP TAY ĐỎ-ĐEN
// ============================================================================
function setGripperResistance(val, rerender = true) {
  const num = Math.max(5, Math.min(200, Number(val) || 45));
  appState.gripperResistance = num;

  const slider = document.getElementById('gripperRangeSlider');
  if (slider && Number(slider.value) !== num) slider.value = num;

  const badge = document.getElementById('gripperResValueBadge');
  if (badge) badge.textContent = `${num} / 200`;

  const quickVal = document.getElementById('quickGripperResLabel');
  if (quickVal) quickVal.textContent = `${num} / 200`;

  saveState();
  if (rerender && appState.activeTab === 'gripper') renderGripperStudio();
}

function setGripperHand(hand) {
  appState.gripperActiveHand = hand;
  renderGripperStudio();
}

function addGripperReps(count) {
  if (appState.gripperActiveHand === 'right') {
    appState.gripperTodayRightReps = Math.max(0, appState.gripperTodayRightReps + count);
  } else {
    appState.gripperTodayLeftReps = Math.max(0, appState.gripperTodayLeftReps + count);
  }
  playBeep(appState.gripperActiveHand === 'right' ? 680 : 600, 0.06);
  saveState();
  renderGripperStudio();
}

function resetGripperToday() {
  appState.gripperTodayRightReps = 0;
  appState.gripperTodayLeftReps = 0;
  saveState();
  renderGripperStudio();
}

function toggleGripperMetronome() {
  if (gripperMetroIntervalId) {
    clearInterval(gripperMetroIntervalId);
    gripperMetroIntervalId = null;
    appState.gripperMetroRunning = false;
    renderGripperStudio();
    return;
  }

  appState.gripperMetroRunning = true;
  const intervalMs = Math.round((60 / appState.gripperMetroBpm) * 1000);
  addGripperReps(1);

  gripperMetroIntervalId = setInterval(() => {
    addGripperReps(1);
  }, intervalMs);

  renderGripperStudio();
}

function openGripperExerciseInSimulator(poseIndex) {
  appState.timeSlot = 'evening';
  // Chọn Tối Thứ 3 (có đủ 5 bài Kìm bóp tay)
  appState.selectedDayIndex = 1;
  appState.selectedExerciseIndex = Math.max(0, poseIndex - 1);
  switchMainTab('simulator');
  setTimeSlot('evening');
  selectDay(1);
  selectExercise(Math.max(0, poseIndex - 1));
}

function renderGripperStudio() {
  const res = appState.gripperResistance;
  const badge = document.getElementById('gripperResValueBadge');
  if (badge) badge.textContent = `${res} / 200`;

  const slider = document.getElementById('gripperRangeSlider');
  if (slider) slider.value = res;

  const posesContainer = document.getElementById('gripper5PosesGallery');
  if (posesContainer) {
    posesContainer.innerHTML = GRIPPER_5_EXERCISES.map(ex => `
      <div class="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm flex flex-col justify-between">
        <div>
          <div class="bg-slate-100 aspect-[3/4] overflow-hidden relative">
            <img src="${ex.image}" alt="${ex.name}" class="w-full h-full object-cover" />
            <span class="absolute top-2 left-2 px-2 py-0.5 rounded bg-red-600 text-white text-[10px] font-bold">
              THẾ CẦM #0${ex.poseIndex}
            </span>
          </div>
          <div class="p-3 space-y-1">
            <div class="text-xs font-extrabold text-slate-900 leading-snug">${ex.name}</div>
            <div class="text-[11px] font-semibold text-red-600">${ex.muscle}</div>
            <p class="text-[11px] text-slate-600 leading-relaxed pt-1">${ex.formTip}</p>
          </div>
        </div>
        <div class="p-3 pt-0">
          <button onclick="openGripperExerciseInSimulator(${ex.poseIndex})"
            class="w-full py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition">
            Tập thế cầm #0${ex.poseIndex} với Đồng hồ
          </button>
        </div>
      </div>
    `).join('');
  }

  const presetGrid = document.getElementById('mcs200PresetGrid');
  if (presetGrid) {
    presetGrid.innerHTML = MCS200KG_PRESETS.map(p => {
      const isClose = Math.abs(p.level - res) <= 15;
      return `
        <button onclick="setGripperResistance(${p.level})"
          class="p-3.5 rounded-xl border text-left transition ${
            isClose
              ? 'bg-blue-50/70 border-blue-600 text-slate-900 shadow-sm'
              : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300'
          }">
          <div class="flex items-center justify-between gap-2">
            <span class="text-xs font-bold text-slate-900">${p.label}</span>
            <span class="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-100 text-blue-700">${p.tag}</span>
          </div>
          <p class="text-[11px] text-slate-600 mt-1 leading-relaxed">${p.desc}</p>
        </button>
      `;
    }).join('');
  }

  const rVal = document.getElementById('gripperRightCount');
  const lVal = document.getElementById('gripperLeftCount');
  const rBtn = document.getElementById('selectHandRightBtn');
  const lBtn = document.getElementById('selectHandLeftBtn');
  const metroBtn = document.getElementById('gripperMetroBtn');

  if (rVal) rVal.textContent = appState.gripperTodayRightReps;
  if (lVal) lVal.textContent = appState.gripperTodayLeftReps;

  if (rBtn && lBtn) {
    rBtn.className = appState.gripperActiveHand === 'right'
      ? 'flex-1 p-4 rounded-xl border-2 border-blue-600 bg-blue-50/50 text-center transition cursor-pointer'
      : 'flex-1 p-4 rounded-xl border border-slate-200 bg-white text-center opacity-75 hover:opacity-100 transition cursor-pointer';
    lBtn.className = appState.gripperActiveHand === 'left'
      ? 'flex-1 p-4 rounded-xl border-2 border-blue-600 bg-blue-50/50 text-center transition cursor-pointer'
      : 'flex-1 p-4 rounded-xl border border-slate-200 bg-white text-center opacity-75 hover:opacity-100 transition cursor-pointer';
  }

  if (metroBtn) {
    metroBtn.textContent = appState.gripperMetroRunning
      ? 'Dừng nhịp đếm tự động (2s / lần)'
      : 'Bật nhịp tự động (2 giây / lần)';
    metroBtn.className = appState.gripperMetroRunning
      ? 'w-full py-3.5 px-4 rounded-xl font-bold text-xs bg-red-600 text-white transition'
      : 'w-full py-3.5 px-4 rounded-xl font-bold text-xs bg-slate-900 text-white transition';
  }
}

// ============================================================================
// TAB 3: DINH DƯỠNG TĂNG CƠ SẠCH
// ============================================================================
function toggleMeal(id) {
  const item = MEAL_ITEMS.find(m => m.id === id);
  if (item) {
    item.checked = !item.checked;
    if (item.checked) playBeep(700, 0.08);
    saveState();
    renderNutrition();
  }
}

function changeWater(delta) {
  appState.waterGlasses = Math.max(0, Math.min(12, appState.waterGlasses + delta));
  if (delta > 0) playBeep(640, 0.07);
  saveState();
  renderNutrition();
}

function renderNutrition() {
  const totalCal = MEAL_ITEMS.reduce((acc, m) => acc + (m.checked ? m.cal : 0), 0);
  const totalProt = MEAL_ITEMS.reduce((acc, m) => acc + (m.checked ? m.prot : 0), 0);

  const calVal = document.getElementById('nutriCalValue');
  const protVal = document.getElementById('nutriProtValue');
  const waterVal = document.getElementById('waterGlassValue');
  const calBar = document.getElementById('nutriCalBar');
  const protBar = document.getElementById('nutriProtBar');

  if (calVal) calVal.textContent = totalCal;
  if (protVal) protVal.textContent = totalProt;
  if (waterVal) waterVal.textContent = appState.waterGlasses;

  if (calBar) calBar.style.width = `${Math.min(100, Math.round((totalCal / 2200) * 100))}%`;
  if (protBar) protBar.style.width = `${Math.min(100, Math.round((totalProt / 100) * 100))}%`;

  const list = document.getElementById('mealChecklistContainer');
  if (list) {
    list.innerHTML = MEAL_ITEMS.map(m => `
      <div onclick="toggleMeal('${m.id}')"
        class="py-3.5 px-4 transition cursor-pointer flex items-center justify-between gap-3 hover:bg-slate-50">
        <div class="flex items-center gap-3">
          <div class="w-5 h-5 rounded-md flex items-center justify-center border ${
            m.checked ? 'bg-emerald-600 border-emerald-600 text-white' : 'bg-white border-slate-300 text-transparent'
          }">${SVG_ICONS.check}</div>
          <div>
            <div class="text-xs font-bold ${m.checked ? 'line-through text-slate-400' : 'text-slate-900'}">
              <span class="text-blue-600 font-mono mr-1.5">${m.time}</span> ${m.name}
            </div>
            <div class="text-[11px] font-mono text-slate-500 mt-0.5">
              ${m.cal} kcal • ${m.prot}g Protein • ${m.carb}g Carb
            </div>
          </div>
        </div>
      </div>
    `).join('');
  }
}

// ============================================================================
// TAB 4: THEO DÕI CÂN NẶNG
// ============================================================================
function addWeightEntry(event) {
  if (event) event.preventDefault();
  const input = document.getElementById('newWeightInput');
  const noteInput = document.getElementById('newWeightNote');
  if (!input) return;

  const val = parseFloat(input.value);
  if (isNaN(val) || val < 40 || val > 120) return;

  const note = (noteInput && noteInput.value.trim()) || 'Cập nhật cân nặng định kỳ';
  appState.weightLogs.push({
    date: appState.todayKey,
    weight: Math.round(val * 10) / 10,
    note
  });

  if (noteInput) noteInput.value = '';
  playBeep(820, 0.12);
  saveState();
  renderProgressDashboard();
}

function renderProgressDashboard() {
  const logs = appState.weightLogs || [];
  const latest = logs[logs.length - 1] || { weight: 0 };
  const diff = logs.length ? (latest.weight - logs[0].weight).toFixed(1) : '0';
  const progressPct = 0; // Goal-aware rendering is provided by training.js.

  const curWEl = document.getElementById('progCurrentWeight');
  const diffEl = document.getElementById('progWeightDiff');
  const barEl = document.getElementById('progWeightBar');
  if (curWEl) curWEl.textContent = `${latest.weight.toFixed(1)} kg`;
  if (diffEl) diffEl.textContent = `${diff >= 0 ? '+' : ''}${diff} kg`;
  if (barEl) barEl.style.width = `${progressPct}%`;

  const listEl = document.getElementById('weightLogList');
  if (listEl) {
    listEl.innerHTML = [...logs].reverse().map(item => `
      <div class="py-3 px-4 flex items-center justify-between">
        <div>
          <div class="text-xs font-bold font-mono text-slate-900">${item.weight.toFixed(1)} kg</div>
          <div class="text-[11px] text-slate-500">${item.note}</div>
        </div>
        <span class="text-[11px] font-mono text-slate-500">${item.date}</span>
      </div>
    `).join('');
  }
}

// ============================================================================
// VÒNG LẶP RENDER 2D CANVAS (CHỈ 1 GÓC NHÌN RÕ NÉT TRÊN NỀN SÁNG)
// ============================================================================
function startBiomechLoop() {
  const canvas = document.getElementById('biomechCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  function resize() {
    const rect = canvas.parentElement.getBoundingClientRect();
    if (!rect.width || !rect.height) return; const dpr = window.devicePixelRatio || 1;
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  window.addEventListener('resize', resize);
  if (window.ResizeObserver) new ResizeObserver(resize).observe(canvas.parentElement);
  resize();

  let clock = 0;
  let lastTime = performance.now();

  function frame(now) {
    const dt = now - lastTime;
    lastTime = now;

    if (!appState.animPaused) {
      clock += dt * appState.tempoMultiplier;
    }

    const rect = canvas.parentElement.getBoundingClientRect();
    const w = rect.width;
    const h = rect.height;

    ctx.clearRect(0, 0, w, h);

    ctx.fillStyle = '#f5f4ee';
    ctx.fillRect(0, 0, w, h);

    const ex = getCurrentExercise();
    if (ex) {
      const period = typeof getMotionPeriod==='function'?getMotionPeriod(ex):2800;
      const cycle = (clock % period) / period;
      const t = typeof getMotionAmount==='function'?getMotionAmount(ex,cycle):0.5-0.5*Math.cos(cycle*Math.PI*2);

      if (Math.floor(clock / period) > appState.lastRepPhase) {
        appState.liveRepCount += 1;
        const repEl = document.getElementById('simLiveRepCount');
        if (repEl) repEl.textContent = appState.liveRepCount;
      }
      appState.lastRepPhase = Math.floor(clock / period);

      updateBreathUI(ex.animType, t, cycle);
      if (appState.activeTab === 'simulator' && document.visibilityState !== 'hidden') renderExerciseViewport(ctx, w, h, ex, t, clock);
    }

    requestAnimationFrame(frame);
  }

  requestAnimationFrame(frame);
}

window.addEventListener('DOMContentLoaded', () => {
  loadState();

  const dateEl = document.getElementById('liveDateBadge');
  if (dateEl) dateEl.textContent = formatVietnameseToday();

  const soundBtn = document.getElementById('soundToggleBtn');
  if (soundBtn) soundBtn.innerHTML = appState.soundEnabled ? SVG_ICONS.volOn : SVG_ICONS.volOff;

  setTimeSlot(appState.timeSlot);
  setDifficulty(appState.difficulty);
  updateHeaderStats();
  renderNutrition();
  renderGripperStudio();
  renderProgressDashboard();
  startBiomechLoop();
});



