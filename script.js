/**
 * ============================================================
 * GPA TRACKER — SCRIPT.JS
 * Al al-Bayt University Premium GPA Calculator
 * ============================================================
 */

'use strict';

/* ============================================================
   CONFIGURATION — نظام درجات جامعة آل البيت الفعلي
   المصدر: جدول توزيع نظام الرموز الرسمي
   ============================================================ */
const GRADING_CONFIG = {
  universityName: 'Al al-Bayt University',
  maxGPA: 4.0,
  requiredGraduationCredits: 132,

  /*
    الجدول الرسمي لجامعة آل البيت:
    ┌────────┬───────┬──────────┬────────────┬──────────────┐
    │ Result │ Grade │  Arabic  │   Points   │  Min Score   │
    ├────────┼───────┼──────────┼────────────┼──────────────┤
    │  Fail  │   F   │  راسب   │    0.75    │  35 – 49     │
    │  Weak  │   D   │  ضعيف   │    1.50    │  50 – 55     │
    │  Weak  │   D+  │  ضعيف   │    1.75    │  56 – 59     │
    │  Pass  │   C-  │  مقبول  │    2.00    │  60 – 62     │
    │  Pass  │   C   │  مقبول  │    2.25    │  63 – 67     │
    │  Good  │   C+  │  جيد    │    2.50    │  68 – 69     │
    │  Good  │   B-  │  جيد    │    2.75    │  70 – 75     │
    │  V.G   │   B   │ جيد جداً│    3.00    │  76 – 76     │
    │  V.G   │   B+  │ جيد جداً│    3.25    │  77 – 83     │
    │  Exc.  │   A-  │  ممتاز  │    3.50    │  84 – 87     │
    │  Exc.  │   A   │  ممتاز  │    3.75    │  88 – 93     │
    │  Dist. │   A+  │  متميز  │    4.00    │  94 – 100    │
    └────────┴───────┴──────────┴────────────┴──────────────┘
  */
  grades: [
    { letter: 'A+', label: 'A+  — متميز    (94-100)', points: 4.00, passing: true,  result: 'Distinguished', color: '#22c55e',  minScore: 94,  maxScore: 100 },
    { letter: 'A',  label: 'A   — ممتاز    (88-93)',  points: 3.75, passing: true,  result: 'Excellent',     color: '#4ade80',  minScore: 88,  maxScore: 93  },
    { letter: 'A-', label: 'A-  — ممتاز    (84-87)',  points: 3.50, passing: true,  result: 'Excellent',     color: '#86efac',  minScore: 84,  maxScore: 87  },
    { letter: 'B+', label: 'B+  — جيد جداً (77-83)',  points: 3.25, passing: true,  result: 'Very Good',     color: '#60a5fa',  minScore: 77,  maxScore: 83  },
    { letter: 'B',  label: 'B   — جيد جداً (76)',     points: 3.00, passing: true,  result: 'Very Good',     color: '#93c5fd',  minScore: 76,  maxScore: 76  },
    { letter: 'B-', label: 'B-  — جيد      (70-75)',  points: 2.75, passing: true,  result: 'Good',          color: '#fbbf24',  minScore: 70,  maxScore: 75  },
    { letter: 'C+', label: 'C+  — جيد      (68-69)',  points: 2.50, passing: true,  result: 'Good',          color: '#f59e0b',  minScore: 68,  maxScore: 69  },
    { letter: 'C',  label: 'C   — مقبول    (63-67)',  points: 2.25, passing: true,  result: 'Pass',          color: '#fb923c',  minScore: 63,  maxScore: 67  },
    { letter: 'C-', label: 'C-  — مقبول    (60-62)',  points: 2.00, passing: true,  result: 'Pass',          color: '#f97316',  minScore: 60,  maxScore: 62  },
    { letter: 'D+', label: 'D+  — ضعيف     (56-59)',  points: 1.75, passing: false, result: 'Weak',          color: '#ef4444',  minScore: 56,  maxScore: 59  },
    { letter: 'D',  label: 'D   — ضعيف     (50-55)',  points: 1.50, passing: false, result: 'Weak',          color: '#dc2626',  minScore: 50,  maxScore: 55  },
    { letter: 'F',  label: 'F   — راسب     (35-49)',  points: 0.75, passing: false, result: 'Fail',          color: '#991b1b',  minScore: 35,  maxScore: 49  },
    { letter: 'W',  label: 'W   — منسحب',              points: 0.00, passing: false, result: 'Withdrawn',     color: '#94a3b8',  minScore: 0,   maxScore: 0   },
    { letter: 'I',  label: 'I   — غير مكتمل',          points: 0.00, passing: false, result: 'Incomplete',    color: '#64748b',  minScore: 0,   maxScore: 0   },
  ],

  // الوضع الأكاديمي بناءً على المعدل التراكمي
  standing: [
    { min: 3.75, max: 4.00, label: "متميز — Distinguished",    desc: 'إنجاز أكاديمي استثنائي.',              color: '#22c55e' },
    { min: 3.50, max: 3.74, label: "ممتاز — Excellent",        desc: 'أداء أكاديمي ممتاز.',                   color: '#4ade80' },
    { min: 3.00, max: 3.49, label: "جيد جداً — Very Good",     desc: 'أداء أكاديمي جيد جداً.',               color: '#60a5fa' },
    { min: 2.50, max: 2.99, label: "جيد — Good",               desc: 'أداء أكاديمي جيد.',                    color: '#93c5fd' },
    { min: 2.00, max: 2.49, label: "مقبول — Pass",             desc: 'يلبي الحد الأدنى من المتطلبات.',       color: '#fbbf24' },
    { min: 1.50, max: 1.99, label: "تحذير — Academic Warning",  desc: 'مطلوب تحسين لتجنب الإنذار.',           color: '#fb923c' },
    { min: 0.00, max: 1.49, label: "إنذار — Academic Probation",desc: 'مطلوب تحسين فوري.',                   color: '#ef4444' },
  ],
};

/* ============================================================
   STATE
   ============================================================ */
let state = {
  semesters: [],
  nextSemId: 1,
  nextCourseId: 1,
};

/* ============================================================
   CHART INSTANCES
   ============================================================ */
let charts = {
  arc: null,
  progression: null,
  distribution: null,
  credits: null,
};

/* ============================================================
   DOM REFS
   ============================================================ */
const $ = id => document.getElementById(id);
const $$ = sel => document.querySelectorAll(sel);

/* ============================================================
   LAZY LIBRARY LOADER
   jsPDF / jsPDF-AutoTable / SheetJS(xlsx) are only needed when the
   user actually exports a file. Loading them on click instead of on
   page load removes them from the render-blocking critical path.
   ============================================================ */
const _loadedScripts = {};
function loadScriptOnce(src) {
  if (_loadedScripts[src]) return _loadedScripts[src];
  _loadedScripts[src] = new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = src;
    s.onload = resolve;
    s.onerror = () => reject(new Error(`Failed to load ${src}`));
    document.head.appendChild(s);
  });
  return _loadedScripts[src];
}
async function ensurePdfLibs() {
  await loadScriptOnce('https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js');
  await loadScriptOnce('https://cdnjs.cloudflare.com/ajax/libs/jspdf-autotable/3.7.1/jspdf.plugin.autotable.min.js');
}
async function ensureXlsxLib() {
  await loadScriptOnce('https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js');
}

/* Chart.js is loaded with `defer` in index.html, so under normal conditions
   it's ready before any of these functions run. On a slow/flaky mobile
   connection it can still be missing (dropped connection, CDN hiccup). This
   guard retries the load once instead of throwing a silent ReferenceError
   and leaving the chart permanently blank. */
function retryChartLoad(retryFn) {
  console.warn('Chart.js not ready yet — retrying load.');
  loadScriptOnce('https://cdnjs.cloudflare.com/ajax/libs/Chart.js/4.4.0/chart.umd.min.js')
    .then(retryFn)
    .catch(() => showToast('warning', 'تنبيه', 'تعذّر تحميل الرسم البياني. تحقق من اتصال الإنترنت.'));
}

/* ============================================================
   INIT
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  loadFromStorage();
  buildGradeSelects();
  renderAll();
  bindEvents();
  initTheme();
  initArcChart();
});

/* ============================================================
   LOCAL STORAGE
   ============================================================ */
function saveToStorage() {
  try {
    localStorage.setItem('gpa_tracker_state', JSON.stringify(state));
  } catch (e) {
    showToast('warning', 'تحذير', 'تعذّر حفظ البيانات محلياً.');
  }
}

function loadFromStorage() {
  try {
    const raw = localStorage.getItem('gpa_tracker_state');
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.semesters)) {
        state = parsed;
      }
    }
  } catch (e) {
    showToast('error', 'خطأ في التحميل', 'تعذّر تحميل البيانات المحفوظة.');
  }
}

/* ============================================================
   GRADE HELPERS
   ============================================================ */
function getGradeInfo(letter) {
  return GRADING_CONFIG.grades.find(g => g.letter === letter) || GRADING_CONFIG.grades.find(g => g.letter === 'F');
}

/**
 * تحويل المعدل الرقمي إلى حرف بناءً على نقاط جامعة آل البيت
 */
function getLetterFromGPA(gpa) {
  if (gpa >= 4.00) return 'A+';
  if (gpa >= 3.75) return 'A';
  if (gpa >= 3.50) return 'A-';
  if (gpa >= 3.25) return 'B+';
  if (gpa >= 3.00) return 'B';
  if (gpa >= 2.75) return 'B-';
  if (gpa >= 2.50) return 'C+';
  if (gpa >= 2.25) return 'C';
  if (gpa >= 2.00) return 'C-';
  if (gpa >= 1.75) return 'D+';
  if (gpa >= 1.50) return 'D';
  return 'F';
}

/**
 * تحويل العلامة المئوية إلى درجة حرفية
 */
function getGradeFromScore(score) {
  const s = parseFloat(score);
  if (s >= 94)  return 'A+';
  if (s >= 88)  return 'A';
  if (s >= 84)  return 'A-';
  if (s >= 77)  return 'B+';
  if (s >= 76)  return 'B';
  if (s >= 70)  return 'B-';
  if (s >= 68)  return 'C+';
  if (s >= 63)  return 'C';
  if (s >= 60)  return 'C-';
  if (s >= 56)  return 'D+';
  if (s >= 50)  return 'D';
  if (s >= 35)  return 'F';
  return 'F';
}

function getStanding(gpa) {
  return GRADING_CONFIG.standing.find(s => gpa >= s.min && gpa <= s.max)
    || GRADING_CONFIG.standing.at(-1);
}

function gradeChipClass(letter) {
  const g = getGradeInfo(letter);
  if (letter === 'W' || letter === 'I') return 'warn';
  if (!g.passing) return 'fail';
  if (g.points >= 3.00) return 'pass';
  if (g.points >= 2.00) return 'warn';
  return 'fail';
}

/* ============================================================
   CALCULATIONS — نظام جامعة آل البيت الدقيق
   المعادلة: GPA = مجموع(نقاط الدرجة × الساعات) ÷ مجموع الساعات
   ملاحظة: W و I لا تُحتسب في المعدل
   ============================================================ */
function calcSemesterGPA(courses) {
  let totalQualityPoints = 0;
  let totalGPACredits    = 0;  // الساعات المحتسبة في المعدل
  let totalCredits       = 0;  // كل الساعات
  let earnedCredits      = 0;
  let failedCredits      = 0;

  for (const c of courses) {
    const g = getGradeInfo(c.grade);
    totalCredits += c.credits;

    // W و I لا تدخل في حساب المعدل
    if (c.grade === 'W' || c.grade === 'I') continue;

    totalQualityPoints += g.points * c.credits;
    totalGPACredits    += c.credits;

    if (g.passing) {
      earnedCredits += c.credits;
    } else {
      failedCredits += c.credits;
    }
  }

  const gpa = totalGPACredits > 0
    ? Math.round((totalQualityPoints / totalGPACredits) * 10000) / 10000
    : 0;

  return {
    gpa,
    totalCredits,
    totalGPACredits,
    earnedCredits,
    failedCredits,
    qualityPoints: Math.round(totalQualityPoints * 1000) / 1000,
  };
}

function calcCumulativeGPA() {
  let totalQualityPoints = 0;
  let totalGPACredits    = 0;
  let totalCredits       = 0;
  let earnedCredits      = 0;
  let failedCredits      = 0;
  let passedCourses      = 0;
  let failedCourses      = 0;

  for (const sem of state.semesters) {
    for (const c of sem.courses) {
      const g = getGradeInfo(c.grade);
      totalCredits += c.credits;

      if (c.grade === 'W' || c.grade === 'I') continue;

      totalQualityPoints += g.points * c.credits;
      totalGPACredits    += c.credits;

      if (g.passing) {
        earnedCredits += c.credits;
        passedCourses++;
      } else {
        failedCredits += c.credits;
        failedCourses++;
      }
    }
  }

  const cgpa = totalGPACredits > 0
    ? Math.round((totalQualityPoints / totalGPACredits) * 10000) / 10000
    : 0;

  return {
    cgpa,
    totalCredits,
    totalGPACredits,
    earnedCredits,
    failedCredits,
    passedCourses,
    failedCourses,
    totalQualityPoints: Math.round(totalQualityPoints * 1000) / 1000,
  };
}

/* ============================================================
   BUILD GRADE <SELECT> OPTIONS
   ============================================================ */
function buildGradeSelects() {
  const sel = $('edit-grade');
  if (sel) populateGradeSelect(sel);

  const filterSel = $('courses-filter-grade');
  if (filterSel) {
    GRADING_CONFIG.grades.forEach(g => {
      const opt = document.createElement('option');
      opt.value = g.letter;
      opt.textContent = `${g.letter} (${g.points})`;
      filterSel.appendChild(opt);
    });
  }
}

function populateGradeSelect(sel) {
  sel.innerHTML = '';
  GRADING_CONFIG.grades.forEach(g => {
    const opt = document.createElement('option');
    opt.value = g.letter;
    opt.textContent = g.label;
    sel.appendChild(opt);
  });
}

function buildGradeOptionsHTML(selected = 'B') {
  return GRADING_CONFIG.grades.map(g =>
    `<option value="${g.letter}" ${g.letter === selected ? 'selected' : ''}>${g.label}</option>`
  ).join('');
}

/* ============================================================
   RENDER ALL
   ============================================================ */
function renderAll() {
  renderDashboard();
  renderSemesters();
  renderCoursesTable();
  renderAnalytics();
  renderGoals();
  updateNavBadge();
}

/* ============================================================
   DASHBOARD
   ============================================================ */
function renderDashboard() {
  const {
    cgpa, totalCredits, earnedCredits, failedCredits,
    passedCourses, failedCourses, totalQualityPoints, totalGPACredits
  } = calcCumulativeGPA();

  // Hero
  $('hero-gpa').textContent      = cgpa > 0 ? cgpa.toFixed(4) : '—';
  $('arc-gpa-label').textContent  = cgpa > 0 ? cgpa.toFixed(2) : '—';
  $('hero-total-credits').textContent  = totalCredits;
  $('hero-earned-credits').textContent = earnedCredits;
  $('hero-failed-credits').textContent = failedCredits;

  const standing = cgpa > 0 ? getStanding(cgpa) : null;
  $('hero-standing').textContent = standing ? standing.label : 'أضف مواد للبدء';
  if (standing) $('hero-standing').style.color = standing.color;

  updateArcChart(cgpa);

  // Stat cards
  animateCounter($('stat-cgpa'), cgpa, 4);  // 4 خانات عشرية للدقة
  $('stat-cgpa-letter').textContent = cgpa > 0
    ? `${getLetterFromGPA(cgpa)} — ${getGradeInfo(getLetterFromGPA(cgpa)).result}`
    : '—';
  $('bar-cgpa').style.width = cgpa > 0 ? `${(cgpa / 4) * 100}%` : '0%';

  animateCounter($('stat-semesters'), state.semesters.length, 0);
  animateCounter($('stat-passed'), passedCourses, 0);
  $('stat-passed-credits').textContent = `${earnedCredits} ساعة`;
  animateCounter($('stat-failed'), failedCourses, 0);
  $('stat-failed-credits').textContent = `${failedCredits} ساعة`;

  // نقاط الجودة الكلية
  if ($('stat-highest')) {
    const semGPAs = state.semesters
      .map(s => ({ name: s.name, ...calcSemesterGPA(s.courses) }))
      .filter(s => s.totalGPACredits > 0);

    if (semGPAs.length > 0) {
      const highest = semGPAs.reduce((a, b) => a.gpa > b.gpa ? a : b);
      const lowest  = semGPAs.reduce((a, b) => a.gpa < b.gpa ? a : b);
      $('stat-highest').textContent     = highest.gpa.toFixed(4);
      $('stat-highest-sem').textContent = highest.name;
      $('stat-lowest').textContent      = lowest.gpa.toFixed(4);
      $('stat-lowest-sem').textContent  = lowest.name;
    } else {
      ['stat-highest','stat-highest-sem','stat-lowest','stat-lowest-sem']
        .forEach(id => { if($(id)) $(id).textContent = '—'; });
    }
  }

  // Recent semesters
  const container = $('dashboard-recent-semesters');
  const recent = [...state.semesters].slice(-6).reverse();
  if (recent.length === 0) {
    container.innerHTML = `
      <div class="empty-state" style="grid-column:1/-1">
        <div class="empty-icon"><i class="fa-solid fa-chart-line"></i></div>
        <h3>لا توجد بيانات بعد</h3>
        <p>اذهب إلى تبويب الفصول وأضف فصلك الأول لترى لوحة التحكم تتحرك.</p>
      </div>`;
    return;
  }

  container.innerHTML = recent.map(sem => {
    const { gpa, totalCredits, earnedCredits, qualityPoints, totalGPACredits } = calcSemesterGPA(sem.courses);
    return `
      <div class="recent-sem-card">
        <div class="recent-sem-header">
          <span class="recent-sem-name">${escapeHtml(sem.name)}</span>
          <span class="sem-gpa-badge">${gpa > 0 ? gpa.toFixed(4) : '—'}</span>
        </div>
        <div class="recent-sem-meta">
          ${sem.courses.length} مادة &nbsp;·&nbsp;
          ${totalCredits} ساعة إجمالية &nbsp;·&nbsp;
          ${earnedCredits} ساعة مكتسبة &nbsp;·&nbsp;
          نقاط الجودة: ${qualityPoints}
        </div>
      </div>`;
  }).join('');
}

/* ============================================================
   ARC CHART
   ============================================================ */
function initArcChart() {
  const ctx = $('gpa-arc-chart');
  if (!ctx) return;
  if (typeof Chart === 'undefined') { retryChartLoad(initArcChart); return; }
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  charts.arc = new Chart(ctx, {
    type: 'doughnut',
    data: {
      datasets: [{
        data: [0, 4],
        backgroundColor: ['#2563eb', isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)'],
        borderWidth: 0,
        borderRadius: 6,
        circumference: 270,
        rotation: 225,
      }],
    },
    options: {
      cutout: '80%',
      responsive: true,
      maintainAspectRatio: false,
      animation: { duration: 800, easing: 'easeInOutCubic' },
      plugins: { tooltip: { enabled: false }, legend: { display: false } },
    },
  });
}

function updateArcChart(cgpa) {
  if (!charts.arc) return;
  const val  = Math.min(Math.max(cgpa, 0), 4);
  const rest = 4 - val;
  let color = '#2563eb';
  if (val >= 3.75)      color = '#22c55e';
  else if (val >= 3.50) color = '#4ade80';
  else if (val >= 3.00) color = '#60a5fa';
  else if (val >= 2.00) color = '#fbbf24';
  else if (val > 0)     color = '#ef4444';
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  charts.arc.data.datasets[0].data = [val, rest];
  charts.arc.data.datasets[0].backgroundColor = [
    color,
    isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)',
  ];
  charts.arc.update();
}

/* ============================================================
   SEMESTERS VIEW
   ============================================================ */
function renderSemesters() {
  const container  = $('semesters-container');
  const emptyState = $('semesters-empty');

  if (state.semesters.length === 0) {
    container.innerHTML = '';
    emptyState.classList.remove('hidden');
    return;
  }
  emptyState.classList.add('hidden');

  container.innerHTML = state.semesters.map((sem, idx) => {
    const { gpa, totalCredits, earnedCredits, failedCredits, qualityPoints, totalGPACredits } = calcSemesterGPA(sem.courses);
    return `
    <div class="semester-block" id="sem-block-${sem.id}">
      <div class="semester-header">
        <div class="semester-header-left">
          <div class="semester-num-badge">${idx + 1}</div>
          <div class="semester-title-wrap">
            <input
              class="semester-name-input"
              type="text"
              value="${escapeHtml(sem.name)}"
              aria-label="اسم الفصل"
              data-sem-id="${sem.id}"
            />
            <span class="semester-gpa-text">
              GPA: <strong>${gpa > 0 ? gpa.toFixed(4) : '—'}</strong>
              &nbsp;·&nbsp; ${sem.courses.length} مادة
              ${totalGPACredits > 0 ? `&nbsp;·&nbsp; نقاط الجودة: ${qualityPoints}` : ''}
            </span>
          </div>
        </div>
        <div class="semester-header-right">
          <span class="semester-gpa-pill">${gpa > 0 ? gpa.toFixed(4) : '—'}</span>
          <button class="btn btn-ghost btn-sm" onclick="resetSemester(${sem.id})" title="إعادة ضبط الفصل">
            <i class="fa-solid fa-rotate-left"></i>
          </button>
          <button class="btn btn-ghost btn-sm" style="color:var(--red-400)" onclick="deleteSemester(${sem.id})" title="حذف الفصل">
            <i class="fa-solid fa-trash"></i>
          </button>
        </div>
      </div>

      <div class="semester-body">
        ${sem.courses.length > 0 ? `
        <table class="semester-courses-table" aria-label="مواد ${escapeHtml(sem.name)}">
          <thead>
            <tr>
              <th>المادة</th>
              <th>الساعات</th>
              <th>الدرجة</th>
              <th>النقاط</th>
              <th>نقاط الجودة</th>
              <th>النتيجة</th>
              <th>الإجراءات</th>
            </tr>
          </thead>
          <tbody>
            ${sem.courses.map(c => {
              const g = getGradeInfo(c.grade);
              const qualityPts = (c.grade === 'W' || c.grade === 'I')
                ? '—'
                : (g.points * c.credits).toFixed(4);
              return `
              <tr>
                <td><strong>${escapeHtml(c.name)}</strong></td>
                <td><span class="mono">${c.credits}</span></td>
                <td><span class="grade-chip ${gradeChipClass(c.grade)}">${c.grade}</span></td>
                <td><span class="mono">${g.points.toFixed(2)}</span></td>
                <td><span class="mono">${qualityPts}</span></td>
                <td>
                  <span class="status-dot ${g.passing ? 'pass' : 'fail'}">
                    ${g.result}
                  </span>
                </td>
                <td>
                  <div style="display:flex;gap:6px">
                    <button class="btn-icon" onclick="openEditModal(${sem.id},${c.id})" title="تعديل" aria-label="تعديل ${escapeHtml(c.name)}">
                      <i class="fa-solid fa-pen"></i>
                    </button>
                    <button class="btn-icon" style="color:var(--red-400)" onclick="deleteCourse(${sem.id},${c.id})" title="حذف" aria-label="حذف ${escapeHtml(c.name)}">
                      <i class="fa-solid fa-trash"></i>
                    </button>
                  </div>
                </td>
              </tr>`;
            }).join('')}
          </tbody>
        </table>

        <div class="semester-summary">
          <div class="summary-item">
            <span class="s-label">معدل الفصل</span>
            <span class="s-value">${gpa > 0 ? gpa.toFixed(4) : '—'}</span>
          </div>
          <div class="summary-item">
            <span class="s-label">الساعات الكلية</span>
            <span class="s-value">${totalCredits}</span>
          </div>
          <div class="summary-item">
            <span class="s-label">ساعات المعدل</span>
            <span class="s-value">${totalGPACredits}</span>
          </div>
          <div class="summary-item">
            <span class="s-label">الساعات المكتسبة</span>
            <span class="s-value" style="color:var(--green-400)">${earnedCredits}</span>
          </div>
          <div class="summary-item">
            <span class="s-label">الساعات الراسبة</span>
            <span class="s-value" style="color:var(--red-400)">${failedCredits}</span>
          </div>
          <div class="summary-item">
            <span class="s-label">نقاط الجودة</span>
            <span class="s-value" style="color:var(--blue-400)">${qualityPoints}</span>
          </div>
          <div class="summary-item">
            <span class="s-label">التقدير</span>
            <span class="s-value">${gpa > 0 ? getLetterFromGPA(gpa) : '—'}</span>
          </div>
        </div>
        ` : `
        <div class="semester-empty">
          <i class="fa-solid fa-book-open-reader"></i>
          <p>لا توجد مواد بعد. أضف مادة من النموذج أدناه.</p>
        </div>
        `}

        <!-- نموذج إضافة مادة -->
        <div class="add-course-form" id="form-${sem.id}">
          <div class="form-group" style="flex:2;min-width:160px">
            <label for="cname-${sem.id}">اسم المادة</label>
            <input type="text" id="cname-${sem.id}" placeholder="مثال: رياضيات 1" />
          </div>
          <div class="form-group" style="max-width:110px">
            <label for="credits-${sem.id}">الساعات</label>
            <input type="number" id="credits-${sem.id}" min="1" max="6" value="3" />
          </div>
          <div class="form-group" style="min-width:200px">
            <label for="grade-${sem.id}">الدرجة</label>
            <select id="grade-${sem.id}">${buildGradeOptionsHTML('B')}</select>
          </div>
          <div class="form-group" style="justify-content:flex-end;flex:0">
            <label>&nbsp;</label>
            <button class="btn btn-primary" onclick="addCourse(${sem.id})">
              <i class="fa-solid fa-plus"></i> إضافة
            </button>
          </div>
        </div>
      </div>
    </div>`;
  }).join('');

  $$('.semester-name-input').forEach(input => {
    input.addEventListener('change', e => {
      const semId = parseInt(e.target.dataset.semId);
      const sem = state.semesters.find(s => s.id === semId);
      if (sem) {
        sem.name = e.target.value.trim() || sem.name;
        saveToStorage();
        renderAll();
      }
    });
  });
}

/* ============================================================
   ALL COURSES TABLE
   ============================================================ */
function renderCoursesTable(filterGrade = '', filterSemId = '') {
  const tbody = $('courses-table-body');
  const empty = $('courses-table-empty');

  let rows = [];
  for (const sem of state.semesters) {
    for (const c of sem.courses) {
      rows.push({ ...c, semName: sem.name, semId: sem.id });
    }
  }

  const search = $('global-search').value.toLowerCase();
  if (search)      rows = rows.filter(r => r.name.toLowerCase().includes(search));
  if (filterGrade) rows = rows.filter(r => r.grade === filterGrade);
  if (filterSemId) rows = rows.filter(r => r.semId === parseInt(filterSemId));

  const semFilter = $('courses-filter-semester');
  const currentVal = semFilter.value;
  semFilter.innerHTML = '<option value="">كل الفصول</option>';
  state.semesters.forEach(s => {
    const opt = document.createElement('option');
    opt.value = s.id;
    opt.textContent = s.name;
    if (s.id.toString() === currentVal) opt.selected = true;
    semFilter.appendChild(opt);
  });

  if (rows.length === 0) {
    tbody.innerHTML = '';
    empty.classList.remove('hidden');
    return;
  }
  empty.classList.add('hidden');

  tbody.innerHTML = rows.map(c => {
    const g = getGradeInfo(c.grade);
    const qp = (c.grade === 'W' || c.grade === 'I') ? '—' : (g.points * c.credits).toFixed(4);
    return `
    <tr>
      <td><strong>${escapeHtml(c.name)}</strong></td>
      <td><span style="font-size:12px;color:var(--text-muted)">${escapeHtml(c.semName)}</span></td>
      <td><span class="mono">${c.credits}</span></td>
      <td><span class="grade-chip ${gradeChipClass(c.grade)}">${c.grade}</span></td>
      <td><span class="mono">${g.points.toFixed(2)}</span></td>
      <td><span class="mono">${qp}</span></td>
      <td><span class="status-dot ${g.passing ? 'pass' : 'fail'}">${g.result}</span></td>
      <td>
        <div style="display:flex;gap:6px">
          <button class="btn-icon" onclick="openEditModal(${c.semId},${c.id})" title="تعديل">
            <i class="fa-solid fa-pen"></i>
          </button>
          <button class="btn-icon" style="color:var(--red-400)" onclick="deleteCourse(${c.semId},${c.id})" title="حذف">
            <i class="fa-solid fa-trash"></i>
          </button>
        </div>
      </td>
    </tr>`;
  }).join('');
}

/* ============================================================
   ANALYTICS CHARTS
   ============================================================ */
function renderAnalytics() {
  renderProgressionChart();
  renderDistributionChart();
  renderCreditsChart();
}

function chartColors() {
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  return {
    grid: isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)',
    text: isDark ? '#94a3b8' : '#64748b',
  };
}

function destroyChart(key) {
  if (charts[key]) { charts[key].destroy(); charts[key] = null; }
}

function renderProgressionChart() {
  destroyChart('progression');
  const ctx = $('chart-progression');
  if (!ctx) return;
  if (typeof Chart === 'undefined') { retryChartLoad(renderProgressionChart); return; }
  const labels = state.semesters.map(s => s.name);
  const gpas   = state.semesters.map(s => {
    const { gpa } = calcSemesterGPA(s.courses);
    return gpa > 0 ? parseFloat(gpa.toFixed(4)) : null;
  });
  const { grid, text } = chartColors();
  charts.progression = new Chart(ctx, {
    type: 'line',
    data: {
      labels,
      datasets: [{
        label: 'معدل الفصل',
        data: gpas,
        borderColor: '#2563eb',
        backgroundColor: 'rgba(37,99,235,0.1)',
        pointBackgroundColor: '#2563eb',
        pointBorderColor: '#fff',
        pointBorderWidth: 2,
        pointRadius: 5,
        tension: 0.4,
        fill: true,
        spanGaps: true,
      }],
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      plugins: { legend: { display: false } },
      scales: {
        y: { min: 0, max: 4, grid: { color: grid }, ticks: { color: text, stepSize: 0.5 } },
        x: { grid: { color: grid }, ticks: { color: text } },
      },
    },
  });
}

function renderDistributionChart() {
  destroyChart('distribution');
  const ctx = $('chart-distribution');
  if (!ctx) return;
  if (typeof Chart === 'undefined') { retryChartLoad(renderDistributionChart); return; }
  const counts = {};
  GRADING_CONFIG.grades.forEach(g => { counts[g.letter] = 0; });
  state.semesters.forEach(s => s.courses.forEach(c => { if (counts[c.grade] !== undefined) counts[c.grade]++; }));
  const labels = Object.keys(counts).filter(k => counts[k] > 0);
  const data   = labels.map(k => counts[k]);
  const colors = labels.map(k => getGradeInfo(k).color);
  charts.distribution = new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels,
      datasets: [{
        data, backgroundColor: colors, borderWidth: 2,
        borderColor: document.documentElement.getAttribute('data-theme') === 'dark' ? '#0d1221' : '#ffffff',
      }],
    },
    options: {
      responsive: true, maintainAspectRatio: true,
      plugins: {
        legend: {
          position: 'right',
          labels: { color: chartColors().text, font: { size: 12 }, boxWidth: 14, padding: 10 },
        },
      },
    },
  });
}

function renderCreditsChart() {
  destroyChart('credits');
  const ctx = $('chart-credits');
  if (!ctx) return;
  if (typeof Chart === 'undefined') { retryChartLoad(renderCreditsChart); return; }
  const labels = state.semesters.map(s => s.name);
  const total  = state.semesters.map(s => calcSemesterGPA(s.courses).totalCredits);
  const earned = state.semesters.map(s => calcSemesterGPA(s.courses).earnedCredits);
  const { grid, text } = chartColors();
  charts.credits = new Chart(ctx, {
    type: 'bar',
    data: {
      labels,
      datasets: [
        { label: 'الساعات الكلية', data: total,  backgroundColor: 'rgba(37,99,235,0.5)', borderColor: '#2563eb', borderWidth: 1, borderRadius: 6 },
        { label: 'الساعات المكتسبة', data: earned, backgroundColor: 'rgba(34,197,94,0.5)', borderColor: '#22c55e', borderWidth: 1, borderRadius: 6 },
      ],
    },
    options: {
      responsive: true, maintainAspectRatio: true,
      plugins: { legend: { labels: { color: text, font: { size: 12 } } } },
      scales: {
        y: { beginAtZero: true, grid: { color: grid }, ticks: { color: text } },
        x: { grid: { color: grid }, ticks: { color: text } },
      },
    },
  });
}

/* ============================================================
   GOALS VIEW
   ============================================================ */
function renderGoals() {
  const { cgpa, earnedCredits } = calcCumulativeGPA();
  $('goal-earned').textContent = earnedCredits;
  const required  = parseInt($('goal-required-credits').value) || GRADING_CONFIG.requiredGraduationCredits;
  const remaining = Math.max(required - earnedCredits, 0);
  $('goal-remaining-disp').textContent = remaining;
  const pct = required > 0 ? Math.min((earnedCredits / required) * 100, 100) : 0;
  $('goal-progress-bar').style.width = `${pct.toFixed(1)}%`;
  $('goal-pct').textContent = `${pct.toFixed(1)}% مكتمل`;
  if (cgpa > 0) {
    const st = getStanding(cgpa);
    $('goal-standing-text').textContent = st.label;
    $('goal-standing-text').style.color = st.color;
    $('goal-standing-desc').textContent  = st.desc;
  } else {
    $('goal-standing-text').textContent = '—';
    $('goal-standing-desc').textContent  = 'أضف مواد لتحديد وضعك الأكاديمي.';
  }
}

/* ============================================================
   ACTIONS
   ============================================================ */
function addSemester() {
  const names = ['الفصل الأول','الفصل الثاني','الفصل الصيفي','الفصل الرابع','الفصل الخامس','الفصل السادس','الفصل السابع','الفصل الثامن'];
  const num  = state.semesters.length + 1;
  const name = names[num - 1] || `الفصل ${num}`;
  state.semesters.push({ id: state.nextSemId++, name, courses: [] });
  saveToStorage();
  renderAll();
  switchView('semesters');
  showToast('success', 'تمت الإضافة', `تم إنشاء ${name}.`);
  setTimeout(() => {
    const last = $(`sem-block-${state.nextSemId - 1}`);
    if (last) last.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, 100);
}

function deleteSemester(semId) {
  const sem = state.semesters.find(s => s.id === semId);
  if (!sem) return;
  showConfirm('حذف الفصل', `حذف "${sem.name}" وجميع موادها؟ لا يمكن التراجع.`, () => {
    state.semesters = state.semesters.filter(s => s.id !== semId);
    saveToStorage(); renderAll();
    showToast('info', 'تم الحذف', `تم حذف "${sem.name}".`);
  });
}

function resetSemester(semId) {
  const sem = state.semesters.find(s => s.id === semId);
  if (!sem) return;
  showConfirm('إعادة ضبط الفصل', `إزالة جميع المواد من "${sem.name}"؟`, () => {
    sem.courses = [];
    saveToStorage(); renderAll();
    showToast('info', 'تم الإعادة', 'تم حذف جميع المواد من الفصل.');
  });
}

function addCourse(semId) {
  const nameInput    = $(`cname-${semId}`);
  const creditsInput = $(`credits-${semId}`);
  const gradeSelect  = $(`grade-${semId}`);
  const name    = nameInput.value.trim();
  const credits = parseInt(creditsInput.value);
  const grade   = gradeSelect.value;

  if (!name) { nameInput.focus(); showToast('error', 'خطأ', 'اسم المادة مطلوب.'); return; }
  if (!credits || credits < 1 || credits > 6) { creditsInput.focus(); showToast('error', 'خطأ', 'الساعات يجب أن تكون بين 1 و 6.'); return; }

  const sem = state.semesters.find(s => s.id === semId);
  if (!sem) return;

  const g = getGradeInfo(grade);
  sem.courses.push({ id: state.nextCourseId++, name, credits, grade });
  saveToStorage(); renderAll();

  nameInput.value    = '';
  creditsInput.value = '3';
  gradeSelect.value  = 'B';
  nameInput.focus();

  showToast('success', 'تمت الإضافة', `"${name}" — ${g.points} نقطة × ${credits} ساعة = ${(g.points * credits).toFixed(4)}`);
}

function deleteCourse(semId, courseId) {
  const sem    = state.semesters.find(s => s.id === semId);
  const course = sem && sem.courses.find(c => c.id === courseId);
  if (!course) return;
  showConfirm('حذف المادة', `إزالة "${course.name}"؟`, () => {
    sem.courses = sem.courses.filter(c => c.id !== courseId);
    saveToStorage(); renderAll();
    showToast('info', 'تم الحذف', `تم حذف "${course.name}".`);
  });
}

/* ============================================================
   EDIT MODAL
   ============================================================ */
function openEditModal(semId, courseId) {
  const sem    = state.semesters.find(s => s.id === semId);
  const course = sem && sem.courses.find(c => c.id === courseId);
  if (!course) return;
  $('edit-semester-id').value  = semId;
  $('edit-course-id').value    = courseId;
  $('edit-course-name').value  = course.name;
  $('edit-credit-hours').value = course.credits;
  const gradeEl = $('edit-grade');
  populateGradeSelect(gradeEl);
  gradeEl.value = course.grade;
  $('edit-overlay').classList.remove('hidden');
  $('edit-course-name').focus();
}

function saveEditModal() {
  const semId    = parseInt($('edit-semester-id').value);
  const courseId = parseInt($('edit-course-id').value);
  const name     = $('edit-course-name').value.trim();
  const credits  = parseInt($('edit-credit-hours').value);
  const grade    = $('edit-grade').value;
  if (!name) { showToast('error', 'خطأ', 'اسم المادة مطلوب.'); return; }
  if (!credits || credits < 1 || credits > 6) { showToast('error', 'خطأ', 'الساعات بين 1 و 6.'); return; }
  const sem    = state.semesters.find(s => s.id === semId);
  const course = sem && sem.courses.find(c => c.id === courseId);
  if (!course) return;
  course.name = name; course.credits = credits; course.grade = grade;
  saveToStorage(); renderAll();
  $('edit-overlay').classList.add('hidden');
  showToast('success', 'تم الحفظ', `تم تحديث "${name}".`);
}

/* ============================================================
   RESET ALL
   ============================================================ */
function resetAll() {
  showConfirm('مسح جميع البيانات', 'سيتم حذف جميع الفصول والمواد نهائياً. هل أنت متأكد؟', () => {
    state = { semesters: [], nextSemId: 1, nextCourseId: 1 };
    saveToStorage(); renderAll();
    showToast('info', 'تم المسح', 'تم حذف جميع البيانات.');
  });
}

/* ============================================================
   EXPORT PDF
   ============================================================ */
async function exportPDF() {
  try {
    await ensurePdfLibs();
  } catch (e) {
    showToast('error', 'خطأ', 'تعذّر تحميل مكتبة PDF. تحقق من اتصال الإنترنت.');
    return;
  }
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const { cgpa, totalCredits, earnedCredits, failedCredits, totalQualityPoints } = calcCumulativeGPA();
  const standing = cgpa > 0 ? getStanding(cgpa) : null;

  doc.setFillColor(37, 99, 235);
  doc.rect(0, 0, 210, 36, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(18); doc.setFont('helvetica', 'bold');
  doc.text('GPA Tracker', 14, 15);
  doc.setFontSize(10); doc.setFont('helvetica', 'normal');
  doc.text(GRADING_CONFIG.universityName, 14, 23);
  doc.text(`Generated: ${new Date().toLocaleDateString('en-US', { dateStyle: 'long' })}`, 14, 30);

  doc.setTextColor(30, 30, 30);
  doc.setFontSize(12); doc.setFont('helvetica', 'bold');
  doc.text('Academic Summary', 14, 48);

  const summaryLines = [
    ['Cumulative GPA (4 decimals):', cgpa > 0 ? cgpa.toFixed(4) : '—'],
    ['Letter Grade:',   cgpa > 0 ? getLetterFromGPA(cgpa) : '—'],
    ['Standing:',       standing ? standing.label : '—'],
    ['Total Quality Points:', (totalQualityPoints || 0).toString()],
    ['GPA Credits:',    totalCredits.toString()],
    ['Earned Credits:', earnedCredits.toString()],
    ['Failed Credits:', failedCredits.toString()],
    ['Semesters:',      state.semesters.length.toString()],
  ];

  let y = 56;
  doc.setFontSize(10);
  summaryLines.forEach(([label, value]) => {
    doc.setFont('helvetica', 'bold');   doc.text(label, 14, y);
    doc.setFont('helvetica', 'normal'); doc.text(value, 90, y);
    y += 7;
  });

  y += 6;
  for (const sem of state.semesters) {
    if (sem.courses.length === 0) continue;
    const { gpa, totalCredits: tc, qualityPoints } = calcSemesterGPA(sem.courses);
    if (y > 250) { doc.addPage(); y = 20; }
    doc.setFontSize(11); doc.setFont('helvetica', 'bold'); doc.setTextColor(37, 99, 235);
    doc.text(`${sem.name}  —  GPA: ${gpa > 0 ? gpa.toFixed(4) : '—'}  |  Credits: ${tc}  |  QP: ${qualityPoints}`, 14, y);
    y += 4;
    doc.autoTable({
      startY: y,
      head: [['Course', 'Credits', 'Grade', 'Points', 'Quality Points', 'Result']],
      body: sem.courses.map(c => {
        const g = getGradeInfo(c.grade);
        const qp = (c.grade === 'W' || c.grade === 'I') ? '—' : (g.points * c.credits).toFixed(4);
        return [c.name, c.credits, c.grade, g.points.toFixed(2), qp, g.result];
      }),
      styles: { fontSize: 9, cellPadding: 3 },
      headStyles: { fillColor: [37, 99, 235], textColor: 255 },
      alternateRowStyles: { fillColor: [245, 248, 255] },
      margin: { left: 14, right: 14 },
    });
    y = doc.lastAutoTable.finalY + 10;
  }
  doc.save('GPA_Report_AABU.pdf');
  showToast('success', 'تم التصدير', 'تم تحميل تقرير PDF.');
}

/* ============================================================
   EXPORT EXCEL
   ============================================================ */
async function exportExcel() {
  try {
    await ensureXlsxLib();
  } catch (e) {
    showToast('error', 'خطأ', 'تعذّر تحميل مكتبة Excel. تحقق من اتصال الإنترنت.');
    return;
  }
  const wb = XLSX.utils.book_new();
  const { cgpa, totalCredits, earnedCredits, failedCredits, totalQualityPoints } = calcCumulativeGPA();
  const summaryData = [
    ['GPA Tracker — Al al-Bayt University'],
    ['Generated', new Date().toLocaleDateString()],
    [],
    ['Cumulative GPA (4 decimals)', cgpa.toFixed(4)],
    ['Letter Grade', cgpa > 0 ? getLetterFromGPA(cgpa) : '—'],
    ['Standing', cgpa > 0 ? getStanding(cgpa).label : '—'],
    ['Total Quality Points', totalQualityPoints],
    ['Total Credits', totalCredits],
    ['Earned Credits', earnedCredits],
    ['Failed Credits', failedCredits],
    ['Total Semesters', state.semesters.length],
  ];
  XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(summaryData), 'Summary');

  const allRows = [['Semester', 'Course', 'Credits', 'Grade', 'Points', 'Quality Points', 'Result']];
  for (const sem of state.semesters) {
    for (const c of sem.courses) {
      const g = getGradeInfo(c.grade);
      const qp = (c.grade === 'W' || c.grade === 'I') ? '—' : (g.points * c.credits).toFixed(4);
      allRows.push([sem.name, c.name, c.credits, c.grade, g.points.toFixed(2), qp, g.result]);
    }
  }
  XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(allRows), 'All Courses');
  XLSX.writeFile(wb, 'GPA_Report_AABU.xlsx');
  showToast('success', 'تم التصدير', 'تم تحميل ملف Excel.');
}

/* ============================================================
   IMPORT
   ============================================================ */
function importData(file) {
  if (!file) return;
  const reader = new FileReader();
  reader.onload = e => {
    try {
      const parsed = JSON.parse(e.target.result);
      if (!parsed.semesters || !Array.isArray(parsed.semesters)) throw new Error('Invalid');
      showConfirm('استيراد البيانات', 'سيستبدل هذا جميع بياناتك الحالية. متابعة؟', () => {
        state = parsed; saveToStorage(); renderAll();
        showToast('success', 'تم الاستيراد', `تم تحميل ${parsed.semesters.length} فصل.`);
      });
    } catch { showToast('error', 'خطأ في الاستيراد', 'صيغة الملف غير صحيحة.'); }
  };
  reader.readAsText(file);
}

function printResults() { window.print(); }

/* ============================================================
   GOAL GPA CALCULATOR
   ============================================================ */
function calcGoalGPA() {
  const target   = parseFloat($('goal-target').value);
  const remCreds = parseFloat($('goal-remaining').value);
  const { cgpa, totalGPACredits } = calcCumulativeGPA();
  const resultEl = $('goal-result');

  if (isNaN(target) || target < 0 || target > 4) { showToast('error', 'خطأ', 'المعدل المستهدف بين 0.00 و 4.00.'); return; }
  if (isNaN(remCreds) || remCreds < 1)             { showToast('error', 'خطأ', 'الساعات المتبقية يجب أن تكون على الأقل 1.'); return; }

  const currentQP = cgpa * totalGPACredits;
  const neededQP  = target * (totalGPACredits + remCreds);
  const neededGPA = (neededQP - currentQP) / remCreds;

  resultEl.classList.remove('hidden');
  if (neededGPA > 4.0) {
    resultEl.innerHTML = `<div style="color:var(--red-400)"><i class="fa-solid fa-circle-xmark"></i> المعدل المستهدف <strong>${target.toFixed(2)}</strong> غير قابل للتحقيق في الـ ${remCreds} ساعة المتبقية مع معدلك الحالي <strong>${cgpa.toFixed(4)}</strong>.</div>`;
  } else if (neededGPA <= 0) {
    resultEl.innerHTML = `<div style="color:var(--green-400)"><i class="fa-solid fa-circle-check"></i> لقد حققت مسبقاً معدلاً أعلى من هدفك <strong>${target.toFixed(2)}</strong>!</div>`;
  } else {
    resultEl.innerHTML = `تحتاج إلى معدل <strong style="font-size:18px;color:var(--blue-400)">${neededGPA.toFixed(4)}</strong> في الـ <strong>${remCreds}</strong> ساعة المتبقية للوصول إلى <strong>${target.toFixed(2)}</strong>.`;
  }
}

/* ============================================================
   EXPECTED GPA
   ============================================================ */
function calcExpectedGPA() {
  const nextCredits = parseFloat($('exp-credits').value);
  const nextGPA     = parseFloat($('exp-gpa').value);
  const { cgpa, totalGPACredits } = calcCumulativeGPA();
  const resultEl = $('expected-result');

  if (isNaN(nextCredits) || nextCredits < 1) { showToast('error', 'خطأ', 'الساعات يجب أن تكون على الأقل 1.'); return; }
  if (isNaN(nextGPA) || nextGPA < 0 || nextGPA > 4) { showToast('error', 'خطأ', 'المعدل المتوقع بين 0.00 و 4.00.'); return; }

  const currentQP  = cgpa * totalGPACredits;
  const expectedQP = nextGPA * nextCredits;
  const newTotal   = totalGPACredits + nextCredits;
  const newCGPA    = newTotal > 0 ? (currentQP + expectedQP) / newTotal : 0;
  const standing   = getStanding(newCGPA);

  resultEl.classList.remove('hidden');
  resultEl.innerHTML = `المعدل التراكمي المتوقع: <strong style="font-size:18px;color:var(--blue-400)">${newCGPA.toFixed(4)}</strong><br/><span style="font-size:12px;color:${standing.color}">${standing.label}</span>`;
}

/* ============================================================
   CONFIRM DIALOG
   ============================================================ */
let _confirmCallback = null;

function showConfirm(title, message, onConfirm) {
  $('confirm-title').textContent   = title;
  $('confirm-message').textContent = message;
  _confirmCallback = onConfirm;
  $('confirm-overlay').classList.remove('hidden');
}

/* ============================================================
   TOAST
   ============================================================ */
function showToast(type, title, message) {
  const icons = { success: 'fa-circle-check', error: 'fa-circle-xmark', info: 'fa-circle-info', warning: 'fa-triangle-exclamation' };
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.setAttribute('role', 'alert');
  toast.innerHTML = `
    <div class="toast-icon"><i class="fa-solid ${icons[type] || icons.info}"></i></div>
    <div class="toast-body">
      <div class="toast-title">${escapeHtml(title)}</div>
      ${message ? `<div class="toast-msg">${escapeHtml(message)}</div>` : ''}
    </div>`;
  $('toast-container').appendChild(toast);
  setTimeout(() => {
    toast.classList.add('out');
    toast.addEventListener('animationend', () => toast.remove());
  }, 4000);
}

/* ============================================================
   ANIMATED COUNTER
   ============================================================ */
function animateCounter(el, target, decimals = 0) {
  if (!el) return;
  const start = parseFloat(el.textContent) || 0;
  const duration = 700;
  const startTs = performance.now();
  function step(ts) {
    const progress = Math.min((ts - startTs) / duration, 1);
    const ease = 1 - Math.pow(1 - progress, 3);
    el.textContent = (start + (target - start) * ease).toFixed(decimals);
    if (progress < 1) requestAnimationFrame(step);
    else el.textContent = target.toFixed(decimals);
  }
  requestAnimationFrame(step);
}

/* ============================================================
   VIEW SWITCHING
   ============================================================ */
function switchView(viewName) {
  $$('.view').forEach(v => v.classList.remove('active'));
  $$('.nav-item').forEach(n => n.classList.remove('active'));
  const view = $(`view-${viewName}`);
  if (view) view.classList.add('active');
  const nav = document.querySelector(`.nav-item[data-view="${viewName}"]`);
  if (nav) nav.classList.add('active');
  const labels = { dashboard: 'Dashboard', semesters: 'Semesters', courses: 'All Courses', analytics: 'Analytics', goals: 'Goals' };
  $('breadcrumb').textContent = labels[viewName] || viewName;
  if (viewName === 'analytics') setTimeout(renderAnalytics, 50);
  if (window.innerWidth <= 768) closeSidebar();
}

function updateNavBadge() {
  $('nav-semester-count').textContent = state.semesters.length;
}

/* ============================================================
   THEME
   ============================================================ */
function initTheme() {
  applyTheme(localStorage.getItem('gpa_theme') || 'dark');
}

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  const icon = $('theme-icon');
  if (icon) icon.className = theme === 'dark' ? 'fa-solid fa-moon' : 'fa-solid fa-sun';
  localStorage.setItem('gpa_theme', theme);
  setTimeout(renderAnalytics, 100);
  setTimeout(() => updateArcChart(calcCumulativeGPA().cgpa), 100);
}

function toggleTheme() {
  applyTheme(document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
}

/* ============================================================
   SIDEBAR
   ============================================================ */
function openSidebar()  {
  $('sidebar').classList.add('open');
  $('sidebar-overlay').classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}
function closeSidebar() {
  $('sidebar').classList.remove('open');
  $('sidebar-overlay').classList.add('hidden');
  document.body.style.overflow = '';
}

/* ============================================================
   UTILITY
   ============================================================ */
function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;')
    .replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#039;');
}

/* ============================================================
   BIND EVENTS
   ============================================================ */
function bindEvents() {
  $$('.nav-item').forEach(item => {
    item.addEventListener('click', e => { e.preventDefault(); switchView(item.dataset.view); });
  });
  $('btn-add-semester').addEventListener('click', addSemester);
  $('btn-add-semester-empty').addEventListener('click', addSemester);
  $('view-all-semesters').addEventListener('click', () => switchView('semesters'));
  $('confirm-ok').addEventListener('click', () => {
    if (_confirmCallback) _confirmCallback();
    _confirmCallback = null;
    $('confirm-overlay').classList.add('hidden');
  });
  $('confirm-cancel').addEventListener('click', () => {
    _confirmCallback = null;
    $('confirm-overlay').classList.add('hidden');
  });
  $('confirm-overlay').addEventListener('click', e => {
    if (e.target === $('confirm-overlay')) { _confirmCallback = null; $('confirm-overlay').classList.add('hidden'); }
  });
  $('edit-save').addEventListener('click', saveEditModal);
  $('edit-close').addEventListener('click', () => $('edit-overlay').classList.add('hidden'));
  $('edit-overlay').addEventListener('click', e => { if (e.target === $('edit-overlay')) $('edit-overlay').classList.add('hidden'); });
  $('btn-open-goal').addEventListener('click', () => $('goal-overlay').classList.remove('hidden'));
  $('goal-close').addEventListener('click', () => $('goal-overlay').classList.add('hidden'));
  $('goal-overlay').addEventListener('click', e => { if (e.target === $('goal-overlay')) $('goal-overlay').classList.add('hidden'); });
  $('goal-calculate').addEventListener('click', calcGoalGPA);
  $('btn-calc-expected').addEventListener('click', calcExpectedGPA);
  $('goal-required-credits').addEventListener('input', renderGoals);
  $('theme-toggle').addEventListener('click', toggleTheme);
  $('sidebar-open').addEventListener('click', openSidebar);
  $('sidebar-close').addEventListener('click', closeSidebar);
  $('sidebar-overlay').addEventListener('click', closeSidebar);
  $('btn-export-pdf').addEventListener('click', exportPDF);
  $('btn-export-excel').addEventListener('click', exportExcel);
  $('btn-print').addEventListener('click', printResults);
  $('btn-reset-all').addEventListener('click', resetAll);
  $('btn-import').addEventListener('click', () => $('import-file-input').click());
  $('import-file-input').addEventListener('change', e => {
    if (e.target.files[0]) { importData(e.target.files[0]); e.target.value = ''; }
  });
  $('global-search').addEventListener('input', () => {
    renderCoursesTable($('courses-filter-grade').value, $('courses-filter-semester').value);
    if (!$('view-courses').classList.contains('active')) switchView('courses');
  });
  $('courses-filter-grade').addEventListener('change', e => renderCoursesTable(e.target.value, $('courses-filter-semester').value));
  $('courses-filter-semester').addEventListener('change', e => renderCoursesTable($('courses-filter-grade').value, e.target.value));
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      $('confirm-overlay').classList.add('hidden');
      $('edit-overlay').classList.add('hidden');
      $('goal-overlay').classList.add('hidden');
      closeSidebar();
    }
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') { e.preventDefault(); $('global-search').focus(); }
    if ((e.ctrlKey || e.metaKey) && e.key === 'n') { e.preventDefault(); addSemester(); }
  });
  $('edit-course-name').addEventListener('keydown', e => { if (e.key === 'Enter') saveEditModal(); });
}

/* ============================================================
   QUICK GPA CALCULATOR
   حساب المعدل التراكمي بإدخال المعدل السابق مباشرة
   ============================================================ */

/** بيانات الحاسبة السريعة */
let quickState = {
  prevGPA:     0,
  prevCredits: 0,
  courses: [],      // [{ id, name, credits, grade }]
  nextId: 1,
};

/** تهيئة الحاسبة السريعة */
function initQuickCalc() {
  // ملء قائمة الدرجات
  const sel = $('q-grade');
  if (sel) populateGradeSelect(sel);

  // حقل المعدل السابق
  $('q-prev-gpa').addEventListener('input',    updateQuickResult);
  $('q-prev-credits').addEventListener('input', updateQuickResult);

  // زر إضافة مادة
  $('q-add-btn').addEventListener('click', quickAddCourse);

  // Enter في حقل اسم المادة
  $('q-course-name').addEventListener('keydown', e => {
    if (e.key === 'Enter') quickAddCourse();
  });

  // زر حفظ كفصل دراسي
  $('q-save-as-semester').addEventListener('click', quickSaveAsSemester);

  // زر إعادة تعيين
  $('q-reset').addEventListener('click', quickReset);

  updateQuickResult();
}

/** إضافة مادة للحاسبة السريعة */
function quickAddCourse() {
  const nameInput = $('q-course-name');
  const credInput = $('q-credits');
  const gradeSel  = $('q-grade');

  const name    = nameInput.value.trim();
  const credits = parseInt(credInput.value);
  const grade   = gradeSel.value;

  if (!name) {
    nameInput.focus();
    showToast('error', 'خطأ', 'أدخل اسم المادة.');
    return;
  }
  if (!credits || credits < 1 || credits > 6) {
    credInput.focus();
    showToast('error', 'خطأ', 'الساعات بين 1 و 6.');
    return;
  }

  quickState.courses.push({ id: quickState.nextId++, name, credits, grade });

  // إعادة ضبط الفورم
  nameInput.value = '';
  credInput.value = '3';
  gradeSel.value  = 'B';
  nameInput.focus();

  const g = getGradeInfo(grade);
  showToast('success', 'تمت الإضافة', `${name} — ${g.points} × ${credits} = ${(g.points * credits).toFixed(4)}`);

  renderQuickTable();
  updateQuickResult();
}

/** حذف مادة من الحاسبة السريعة */
function quickDeleteCourse(id) {
  quickState.courses = quickState.courses.filter(c => c.id !== id);
  renderQuickTable();
  updateQuickResult();
}

/** رسم جدول المواد */
function renderQuickTable() {
  const tbody   = $('q-table-body');
  const table   = $('q-table');
  const emptyEl = $('q-empty-courses');

  if (quickState.courses.length === 0) {
    table.classList.add('hidden');
    emptyEl.classList.remove('hidden');
    $('q-sem-qp').textContent = '0';
    return;
  }

  table.classList.remove('hidden');
  emptyEl.classList.add('hidden');

  let totalSemQP      = 0;
  let totalSemCredits = 0;

  tbody.innerHTML = quickState.courses.map(c => {
    const g  = getGradeInfo(c.grade);
    const qp = (c.grade === 'W' || c.grade === 'I') ? 0 : g.points * c.credits;
    const qpDisplay = (c.grade === 'W' || c.grade === 'I') ? '—' : qp.toFixed(4);

    if (c.grade !== 'W' && c.grade !== 'I') {
      totalSemQP      += qp;
      totalSemCredits += c.credits;
    }

    return `
    <tr>
      <td><strong>${escapeHtml(c.name)}</strong></td>
      <td class="mono">${c.credits}</td>
      <td><span class="grade-chip ${gradeChipClass(c.grade)}">${c.grade}</span></td>
      <td class="mono">${g.points.toFixed(2)}</td>
      <td class="mono">${qpDisplay}</td>
      <td>
        <button class="btn-icon" style="color:var(--red-400)"
          onclick="quickDeleteCourse(${c.id})" title="حذف" aria-label="حذف ${escapeHtml(c.name)}">
          <i class="fa-solid fa-trash"></i>
        </button>
      </td>
    </tr>`;
  }).join('');

  $('q-sem-qp').textContent = totalSemQP.toFixed(4);
}

/** حساب وتحديث النتيجة */
function updateQuickResult() {
  const prevGPA     = parseFloat($('q-prev-gpa').value)     || 0;
  const prevCredits = parseFloat($('q-prev-credits').value) || 0;

  // إظهار نقاط الجودة السابقة
  const prevQP = prevGPA * prevCredits;
  const prevSummary = $('prev-summary');
  if (prevGPA > 0 && prevCredits > 0) {
    prevSummary.classList.remove('hidden');
    $('prev-qp-display').textContent = prevQP.toFixed(4);
  } else {
    prevSummary.classList.add('hidden');
  }

  // حساب الفصل الحالي
  let semQP      = 0;
  let semCredits = 0;
  for (const c of quickState.courses) {
    if (c.grade === 'W' || c.grade === 'I') continue;
    const g = getGradeInfo(c.grade);
    semQP      += g.points * c.credits;
    semCredits += c.credits;
  }

  const semGPA     = semCredits > 0 ? semQP / semCredits : 0;
  const totalQP    = prevQP + semQP;
  const totalCreds = prevCredits + semCredits;
  const newCGPA    = totalCreds > 0 ? totalQP / totalCreds : 0;
  const roundedCGPA = Math.round(newCGPA * 10000) / 10000;

  // تحديث واجهة النتيجة
  $('q-new-cgpa').textContent   = totalCreds > 0 ? roundedCGPA.toFixed(4) : '—';
  $('q-sem-gpa').textContent    = semCredits > 0 ? semGPA.toFixed(4)       : '—';
  $('q-sem-qp-disp').textContent = semCredits > 0 ? semQP.toFixed(4)       : '—';
  $('q-prev-qp-disp').textContent = prevQP > 0    ? prevQP.toFixed(4)      : '—';
  $('q-total-qp').textContent    = totalCreds > 0 ? totalQP.toFixed(4)     : '—';
  $('q-total-credits').textContent = totalCreds > 0 ? totalCreds           : '—';

  if (totalCreds > 0) {
    const letter  = getLetterFromGPA(roundedCGPA);
    const gInfo   = getGradeInfo(letter);
    const standing = getStanding(roundedCGPA);

    $('q-new-letter').textContent   = `${letter} — ${gInfo.result}`;
    $('q-standing').textContent     = standing.label;
    $('q-standing').style.color     = standing.color;

    // شريط التقدم
    const pct = Math.min((roundedCGPA / 4) * 100, 100);
    $('q-progress-bar').style.width    = `${pct}%`;
    $('q-progress-thumb').style.left   = `${pct}%`;

    // لون التدرج بحسب الوضع الأكاديمي
    $('q-progress-bar').style.background = `linear-gradient(90deg, ${standing.color}, ${standing.color}dd)`;

  } else {
    $('q-new-letter').textContent = '—';
    $('q-standing').textContent   = '—';
    $('q-standing').style.color   = '';
    $('q-progress-bar').style.width  = '0%';
    $('q-progress-thumb').style.left = '0%';
  }
}

/** حفظ الفصل الحالي كفصل دراسي في النظام الكامل */
function quickSaveAsSemester() {
  if (quickState.courses.length === 0) {
    showToast('warning', 'لا توجد مواد', 'أضف مواد الفصل أولاً.');
    return;
  }

  const prevGPA     = parseFloat($('q-prev-gpa').value)     || 0;
  const prevCredits = parseFloat($('q-prev-credits').value) || 0;

  // إنشاء فصل جديد بالمواد الحالية
  const num  = state.semesters.length + 1;
  const name = `الفصل ${num} (محفوظ من الحاسبة السريعة)`;

  const newSem = {
    id: state.nextSemId++,
    name,
    courses: quickState.courses.map(c => ({
      id: state.nextCourseId++,
      name: c.name,
      credits: c.credits,
      grade: c.grade,
    })),
  };

  state.semesters.push(newSem);
  saveToStorage();
  renderAll();

  showToast('success', 'تم الحفظ', `تم حفظ الفصل مع ${quickState.courses.length} مادة في قسم الفصول الدراسية.`);
  switchView('semesters');
}

/** إعادة تعيين الحاسبة السريعة */
function quickReset() {
  showConfirm('إعادة تعيين', 'مسح جميع البيانات المُدخلة في الحاسبة السريعة؟', () => {
    $('q-prev-gpa').value     = '';
    $('q-prev-credits').value = '';
    quickState.courses = [];
    quickState.nextId  = 1;
    renderQuickTable();
    updateQuickResult();
    showToast('info', 'تم الإعادة', 'تمت إعادة تعيين الحاسبة السريعة.');
  });
}

// إضافة view-quick لقائمة الـ switchView labels + تهيئة عند التحميل
const _origSwitchView = switchView;
// تمديد switchView لدعم quick
const _origBindEvents = bindEvents;

// تهيئة الحاسبة السريعة بعد تحميل الـ DOM
document.addEventListener('DOMContentLoaded', () => {
  // تأخير بسيط لضمان تحميل كل العناصر
  setTimeout(() => {
    initQuickCalc();

    // إضافة quick لأحداث القائمة
    $$('.nav-item').forEach(item => {
      if (item.dataset.view === 'quick') {
        item.addEventListener('click', e => {
          e.preventDefault();
          $$('.view').forEach(v => v.classList.remove('active'));
          $$('.nav-item').forEach(n => n.classList.remove('active'));
          $('view-quick').classList.add('active');
          item.classList.add('active');
          $('breadcrumb').textContent = 'حساب سريع';
          if (window.innerWidth <= 768) closeSidebar();
        });
      }
    });
  }, 100);
}, { once: false });