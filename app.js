/* ==========================================================================
   EduPulse — Student Management & Report Card System (Frontend Logic)
   ========================================================================== */

(() => {
  "use strict";

  const STORAGE_KEY = "edupulse_students_v1";
  const INST_STORAGE_KEY = "edupulse_institution_v1";

  const DEFAULT_INSTITUTION = {
    name: "National Public School & Arts College",
    tagline: "Empowering School & College Excellence · Academic Session 2026–2027"
  };

  const DEFAULT_SUBJECTS = [
    { name: "Tamil", mark: 88, maxMark: 100 },
    { name: "English", mark: 85, maxMark: 100 },
    { name: "Mathematics", mark: 92, maxMark: 100 },
    { name: "Science", mark: 90, maxMark: 100 }
  ];

  const SEED_STUDENTS = [
    {
      id: "SCH-101",
      name: "Kavya Sundaram",
      institutionType: "School",
      classOrCourse: "Grade 10 - Section A",
      fatherName: "Sundaram Murugan",
      motherName: "Meenakshi Sundaram",
      bloodGroup: "O+",
      conduct: "Exemplary",
      academicTerm: "Annual Examination 2026",
      teacherReview:
        "Kavya demonstrates consistent curiosity in Mathematics and Science, submits neat lab work on time, and actively supports classmates.",
      subjects: [
        { name: "Tamil", mark: 92, maxMark: 100 },
        { name: "English", mark: 89, maxMark: 100 },
        { name: "Mathematics", mark: 96, maxMark: 100 },
        { name: "Science", mark: 94, maxMark: 100 },
        { name: "Social Science", mark: 90, maxMark: 100 }
      ]
    },
    {
      id: "COL-204",
      name: "Arjun Karthikeyan",
      institutionType: "College",
      classOrCourse: "B.Sc. Computer Science (Semester IV)",
      fatherName: "Karthikeyan Velu",
      motherName: "Lakshmi Karthikeyan",
      bloodGroup: "B+",
      conduct: "Very Good",
      academicTerm: "Even Semester Examinations 2026",
      teacherReview:
        "Strong analytical skills in problem-solving and programming. Shows commendable leadership during technical seminars and project reviews.",
      subjects: [
        { name: "Tamil", mark: 84, maxMark: 100 },
        { name: "English", mark: 86, maxMark: 100 },
        { name: "Mathematics", mark: 91, maxMark: 100 },
        { name: "Science", mark: 87, maxMark: 100 },
        { name: "Data Structures", mark: 95, maxMark: 100 }
      ]
    },
    {
      id: "SCH-118",
      name: "Nithya Prakash",
      institutionType: "School",
      classOrCourse: "Grade 12 - Bio-Maths",
      fatherName: "Prakash Natarajan",
      motherName: "Revathi Prakash",
      bloodGroup: "A+",
      conduct: "Good",
      academicTerm: "Model Board Examination 2026",
      teacherReview:
        "Diligent student with steady improvement in language papers and keen interest in practical laboratory investigations.",
      subjects: [
        { name: "Tamil", mark: 78, maxMark: 100 },
        { name: "English", mark: 81, maxMark: 100 },
        { name: "Mathematics", mark: 76, maxMark: 100 },
        { name: "Science", mark: 83, maxMark: 100 }
      ]
    },
    {
      id: "COL-309",
      name: "Harish Kumar R.",
      institutionType: "College",
      classOrCourse: "B.Com. Accounting & Finance (Year II)",
      fatherName: "Rajendran Pillai",
      motherName: "Saraswathi Rajendran",
      bloodGroup: "AB+",
      conduct: "Very Good",
      academicTerm: "Semester IV Assessment 2026",
      teacherReview:
        "Maintains punctuality and strong quantitative accuracy. Encouraged to participate even more in inter-collegiate case competitions.",
      subjects: [
        { name: "Tamil", mark: 80, maxMark: 100 },
        { name: "English", mark: 85, maxMark: 100 },
        { name: "Mathematics", mark: 88, maxMark: 100 },
        { name: "Science", mark: 79, maxMark: 100 },
        { name: "Corporate Accounting", mark: 91, maxMark: 100 }
      ]
    }
  ];

  // Application State
  const state = {
    students: [],
    institution: { ...DEFAULT_INSTITUTION },
    activeView: "records",
    campusMode: "All",
    searchQuery: "",
    bloodFilter: "",
    editingOriginalId: null,
    viewingStudentId: null,
    deletingStudentId: null,
    reportCard: {
      studentId: "",
      style: "classic",
      orientation: "portrait",
      copies: 1
    },
    serverAvailable: false
  };

  // DOM References
  const el = {
    welcomeOverlay: document.getElementById("welcome-overlay"),
    skipWelcomeBtn: document.getElementById("skip-welcome-btn"),
    navTabs: document.querySelectorAll(".nav-tab"),
    viewRecords: document.getElementById("view-records"),
    viewReportCard: document.getElementById("view-report-card"),
    campusModeSelect: document.getElementById("campus-mode-select"),
    openAddStudentBtn: document.getElementById("open-add-student-btn"),
    emptyAddBtn: document.getElementById("empty-add-btn"),
    rcGoAddBtn: document.getElementById("rc-go-add-btn"),
    institutionHeading: document.getElementById("institution-heading"),
    editInstitutionBtn: document.getElementById("edit-institution-btn"),
    exportJsonBtn: document.getElementById("export-json-btn"),
    importJsonInput: document.getElementById("import-json-input"),
    resetDemoBtn: document.getElementById("reset-demo-btn"),
    searchInput: document.getElementById("search-input"),
    filterBlood: document.getElementById("filter-blood"),
    recordsGrid: document.getElementById("records-grid"),
    recordsEmptyState: document.getElementById("records-empty-state"),
    statTotal: document.getElementById("stat-total"),
    statSplit: document.getElementById("stat-split"),
    statAverage: document.getElementById("stat-average"),
    statTop: document.getElementById("stat-top"),
    statTopScore: document.getElementById("stat-top-score"),
    statPassRate: document.getElementById("stat-pass-rate"),
    toastContainer: document.getElementById("toast-container"),

    // Student Modal
    studentModal: document.getElementById("student-modal"),
    studentModalTitle: document.getElementById("student-modal-title"),
    studentModalSubtitle: document.getElementById("student-modal-subtitle"),
    studentForm: document.getElementById("student-form"),
    formErrorBanner: document.getElementById("form-error-banner"),
    fStudentId: document.getElementById("f-student-id"),
    fStudentName: document.getElementById("f-student-name"),
    fInstitutionType: document.getElementById("f-institution-type"),
    fClassCourse: document.getElementById("f-class-course"),
    fBloodGroup: document.getElementById("f-blood-group"),
    fFatherName: document.getElementById("f-father-name"),
    fMotherName: document.getElementById("f-mother-name"),
    fConduct: document.getElementById("f-conduct"),
    fAcademicTerm: document.getElementById("f-academic-term"),
    fTeacherReview: document.getElementById("f-teacher-review"),
    subjectsList: document.getElementById("subjects-list"),
    addSubjectRowBtn: document.getElementById("add-subject-row-btn"),
    liveMarksSummary: document.getElementById("live-marks-summary"),

    // View Modal
    viewModal: document.getElementById("view-modal"),
    viewModalTitle: document.getElementById("view-modal-title"),
    viewModalSubtitle: document.getElementById("view-modal-subtitle"),
    viewModalBody: document.getElementById("view-modal-body"),
    viewToEditBtn: document.getElementById("view-to-edit-btn"),
    viewToReportBtn: document.getElementById("view-to-report-btn"),

    // Institution Modal
    institutionModal: document.getElementById("institution-modal"),
    institutionForm: document.getElementById("institution-form"),
    instNameInput: document.getElementById("inst-name-input"),
    instTaglineInput: document.getElementById("inst-tagline-input"),

    // Delete Modal
    deleteModal: document.getElementById("delete-modal"),
    deleteModalDesc: document.getElementById("delete-modal-desc"),
    confirmDeleteBtn: document.getElementById("confirm-delete-btn"),

    // Report Card Studio
    rcStudentSelect: document.getElementById("rc-student-select"),
    rcStyleSelect: document.getElementById("rc-style-select"),
    orientationBtns: document.querySelectorAll("[data-orientation]"),
    rcCopiesInput: document.getElementById("rc-copies-input"),
    copiesMinus: document.getElementById("copies-minus"),
    copiesPlus: document.getElementById("copies-plus"),
    rcPrintSummary: document.getElementById("rc-print-summary"),
    printArea: document.getElementById("print-area"),
    rcEmptyNotice: document.getElementById("rc-empty-notice"),
    printReportBtn: document.getElementById("print-report-btn"),
    editCurrentStudentBtn: document.getElementById("edit-current-student-btn"),
    dynamicPrintStyle: document.getElementById("dynamic-print-style")
  };

  /* ------------------------------------------------------------------------
     Utility & Grading Helpers
     ------------------------------------------------------------------------ */
  function escapeHtml(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function showToast(message, type = "info") {
    const toast = document.createElement("div");
    toast.className = `toast toast-${type}`;
    toast.textContent = message;
    el.toastContainer.appendChild(toast);
    setTimeout(() => {
      toast.remove();
    }, 3400);
  }

  function calculateSubjectGrade(pct, institutionType) {
    if (pct >= 90) return { grade: institutionType === "College" ? "O" : "A+", points: 10.0 };
    if (pct >= 80) return { grade: institutionType === "College" ? "A+" : "A", points: 9.0 };
    if (pct >= 70) return { grade: institutionType === "College" ? "A" : "B+", points: 8.0 };
    if (pct >= 60) return { grade: institutionType === "College" ? "B+" : "B", points: 7.0 };
    if (pct >= 50) return { grade: institutionType === "College" ? "B" : "C", points: 6.0 };
    if (pct >= 40) return { grade: "C", points: 5.0 };
    if (pct >= 35) return { grade: "P", points: 4.0 };
    return { grade: "F", points: 0.0 };
  }

  function evaluateStudent(student) {
    const subjects = Array.isArray(student.subjects) ? student.subjects : [];
    let obtained = 0;
    let totalMax = 0;
    let allPassed = subjects.length > 0;
    let totalGradePoints = 0;

    const evaluatedSubjects = subjects.map((subj) => {
      const mark = Number(subj.mark) || 0;
      const maxMark = Math.max(1, Number(subj.maxMark) || 100);
      const pct = (mark / maxMark) * 100;
      const passed = pct >= 35;
      if (!passed) allPassed = false;
      const { grade, points } = calculateSubjectGrade(pct, student.institutionType);
      obtained += mark;
      totalMax += maxMark;
      totalGradePoints += points;
      return {
        name: subj.name,
        mark,
        maxMark,
        pct,
        passed,
        grade,
        points
      };
    });

    const percentage = totalMax > 0 ? (obtained / totalMax) * 100 : 0;
    const avgPoints = subjects.length > 0 ? totalGradePoints / subjects.length : 0;
    const overallGradeInfo = calculateSubjectGrade(percentage, student.institutionType);

    let performance = "Needs Improvement";
    if (!allPassed) {
      performance = "Needs Improvement";
    } else if (percentage >= 90) {
      performance = "Outstanding";
    } else if (percentage >= 75) {
      performance = "Distinction";
    } else if (percentage >= 60) {
      performance = "First Class";
    } else if (percentage >= 50) {
      performance = "Good";
    } else if (percentage >= 35) {
      performance = "Pass";
    }

    return {
      subjects: evaluatedSubjects,
      obtained,
      totalMax,
      percentage,
      allPassed,
      grade: allPassed ? overallGradeInfo.grade : "F",
      gradePoints: allPassed ? avgPoints.toFixed(2) : "0.00",
      performance
    };
  }

  /* ------------------------------------------------------------------------
     Persistence (localStorage + optional backend /api/students sync)
     ------------------------------------------------------------------------ */
  async function loadInitialData() {
    // Load institution settings
    try {
      const savedInst = localStorage.getItem(INST_STORAGE_KEY);
      if (savedInst) {
        state.institution = { ...DEFAULT_INSTITUTION, ...JSON.parse(savedInst) };
      }
    } catch {
      state.institution = { ...DEFAULT_INSTITUTION };
    }

    // Try loading from backend API if running under server.py or Java --web
    if (window.location.protocol.startsWith("http")) {
      try {
        const res = await fetch("/api/students", { cache: "no-store" });
        if (res.ok) {
          const data = await res.json();
          if (Array.isArray(data)) {
            state.serverAvailable = true;
            state.students = data;
            localStorage.setItem(STORAGE_KEY, JSON.stringify(state.students));
            return;
          }
        }
      } catch {
        // Fallback to localStorage seamlessly
      }
    }

    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          state.students = parsed;
          return;
        }
      }
    } catch {
      // Ignore corrupt localStorage and seed fresh data
    }

    state.students = structuredClone(SEED_STUDENTS);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.students));
  }

  async function persistStudents() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.students));
    if (state.serverAvailable) {
      try {
        await fetch("/api/students", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(state.students)
        });
      } catch {
        // Silent fallback: already safely stored in localStorage
      }
    }
  }

  function persistInstitution() {
    localStorage.setItem(INST_STORAGE_KEY, JSON.stringify(state.institution));
    el.institutionHeading.textContent = state.institution.name;
  }

  /* ------------------------------------------------------------------------
     Filtering & Stats
     ------------------------------------------------------------------------ */
  function getFilteredStudents() {
    const q = state.searchQuery.trim().toLowerCase();
    const blood = state.bloodFilter;
    const mode = state.campusMode;

    return state.students.filter((student) => {
      if (mode !== "All" && student.institutionType !== mode) {
        return false;
      }
      if (blood && student.bloodGroup !== blood) {
        return false;
      }
      if (!q) return true;

      const subjectNames = (student.subjects || []).map((s) => s.name).join(" ");
      const haystack = [
        student.id,
        student.name,
        student.classOrCourse,
        student.fatherName,
        student.motherName,
        student.bloodGroup,
        student.institutionType,
        student.conduct,
        subjectNames
      ]
        .join(" ")
        .toLowerCase();

      return haystack.includes(q);
    });
  }

  function renderStats() {
    const visible = state.students.filter(
      (s) => state.campusMode === "All" || s.institutionType === state.campusMode
    );
    const schoolCount = state.students.filter((s) => s.institutionType === "School").length;
    const collegeCount = state.students.filter((s) => s.institutionType === "College").length;

    el.statTotal.textContent = String(visible.length);
    el.statSplit.textContent = `${schoolCount} School · ${collegeCount} College`;

    if (visible.length === 0) {
      el.statAverage.textContent = "0%";
      el.statTop.textContent = "—";
      el.statTopScore.textContent = "No records in view";
      el.statPassRate.textContent = "0%";
      return;
    }

    let pctSum = 0;
    let passedCount = 0;
    let topStudent = null;
    let topEval = null;

    for (const student of visible) {
      const ev = evaluateStudent(student);
      pctSum += ev.percentage;
      if (ev.allPassed) passedCount += 1;
      if (!topEval || ev.percentage > topEval.percentage) {
        topEval = ev;
        topStudent = student;
      }
    }

    el.statAverage.textContent = `${(pctSum / visible.length).toFixed(1)}%`;
    el.statTop.textContent = topStudent ? topStudent.name : "—";
    el.statTopScore.textContent = topEval
      ? `${topEval.percentage.toFixed(1)}% (${topEval.grade})`
      : "";
    el.statPassRate.textContent = `${Math.round((passedCount / visible.length) * 100)}%`;
  }

  /* ------------------------------------------------------------------------
     Render Student Directory
     ------------------------------------------------------------------------ */
  function renderRecords() {
    renderStats();
    const list = getFilteredStudents();

    if (list.length === 0) {
      el.recordsGrid.innerHTML = "";
      el.recordsEmptyState.classList.remove("hidden");
      return;
    }

    el.recordsEmptyState.classList.add("hidden");
    el.recordsGrid.innerHTML = list
      .map((student) => {
        const ev = evaluateStudent(student);
        const levelClass = student.institutionType === "College" ? "level-college" : "level-school";
        const gradeTone =
          !ev.allPassed || ev.percentage < 50
            ? "grade-low"
            : ev.percentage >= 75
              ? "grade-high"
              : "grade-mid";

        const subjectChips = ev.subjects
          .slice(0, 5)
          .map(
            (s) =>
              `<span class="subject-chip">${escapeHtml(s.name)}<strong>${s.mark}/${s.maxMark}</strong></span>`
          )
          .join("");
        const extraCount = ev.subjects.length > 5 ? `<span class="subject-chip">+${ev.subjects.length - 5} more</span>` : "";

        return `
          <article class="student-card" data-id="${escapeHtml(student.id)}">
            <div>
              <div class="student-card-top">
                <div>
                  <span class="student-id-badge">${escapeHtml(student.id)}</span>
                  <h3 class="student-name">${escapeHtml(student.name)}</h3>
                  <p class="student-course">${escapeHtml(student.classOrCourse)}</p>
                </div>
                <div class="pill-group">
                  <span class="level-pill ${levelClass}">${escapeHtml(student.institutionType)}</span>
                  <span class="blood-pill">${escapeHtml(student.bloodGroup)}</span>
                </div>
              </div>

              <div class="student-meta">
                <div>
                  <span>Father</span>
                  <strong>${escapeHtml(student.fatherName)}</strong>
                </div>
                <div>
                  <span>Mother</span>
                  <strong>${escapeHtml(student.motherName)}</strong>
                </div>
              </div>

              <div class="subject-chips" style="margin-top: 10px;">
                ${subjectChips}${extraCount}
              </div>
            </div>

            <div>
              <div class="card-score-bar">
                <span class="score-readout">
                  ${ev.obtained}/${ev.totalMax} (${ev.percentage.toFixed(1)}%)
                </span>
                <span class="grade-badge ${gradeTone}">
                  ${ev.grade} · ${ev.performance}
                </span>
              </div>

              <div class="student-card-actions" style="margin-top: 12px;">
                <button type="button" class="btn btn-secondary btn-sm" data-action="view" data-id="${escapeHtml(student.id)}">
                  View
                </button>
                <button type="button" class="btn btn-secondary btn-sm" data-action="edit" data-id="${escapeHtml(student.id)}">
                  Edit
                </button>
                <button type="button" class="btn btn-primary btn-sm" data-action="report" data-id="${escapeHtml(student.id)}">
                  Report Card
                </button>
                <button type="button" class="btn btn-ghost btn-sm" data-action="delete" data-id="${escapeHtml(student.id)}" title="Delete record">
                  Delete
                </button>
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  /* ------------------------------------------------------------------------
     Modal Helpers & Student Form
     ------------------------------------------------------------------------ */
  function openModal(modalEl) {
    modalEl.classList.remove("hidden");
  }

  function closeModal(modalEl) {
    modalEl.classList.add("hidden");
  }

  function createSubjectRow(name = "", mark = "", maxMark = 100) {
    const row = document.createElement("div");
    row.className = "subject-row";
    row.innerHTML = `
      <input type="text" class="subj-name" placeholder="Subject name (e.g. Tamil)" value="${escapeHtml(name)}" required />
      <input type="number" class="subj-mark" placeholder="Mark" min="0" max="1000" value="${escapeHtml(mark)}" required />
      <input type="number" class="subj-max" placeholder="Max" min="1" max="1000" value="${escapeHtml(maxMark)}" required />
      <button type="button" class="remove-subject-btn" title="Remove subject" aria-label="Remove subject">&times;</button>
    `;

    row.querySelector(".remove-subject-btn").addEventListener("click", () => {
      if (el.subjectsList.children.length <= 1) {
        showToast("At least one subject is required.", "error");
        return;
      }
      row.remove();
      updateLiveMarksSummary();
    });

    row.querySelectorAll("input").forEach((inp) => {
      inp.addEventListener("input", updateLiveMarksSummary);
    });

    return row;
  }

  function updateLiveMarksSummary() {
    const rows = Array.from(el.subjectsList.querySelectorAll(".subject-row"));
    let obtained = 0;
    let maxTotal = 0;
    rows.forEach((row) => {
      const m = Number(row.querySelector(".subj-mark").value) || 0;
      const mx = Number(row.querySelector(".subj-max").value) || 0;
      obtained += m;
      maxTotal += mx;
    });
    const pct = maxTotal > 0 ? ((obtained / maxTotal) * 100).toFixed(1) : "0.0";
    el.liveMarksSummary.textContent = `Total: ${obtained} / ${maxTotal} · ${pct}%`;
  }

  function openAddStudentModal() {
    state.editingOriginalId = null;
    el.studentModalTitle.textContent = "Add Student Record";
    el.studentModalSubtitle.textContent =
      "Includes Tamil, English, Mathematics, and Science by default—add more subjects anytime.";
    el.formErrorBanner.classList.add("hidden");
    el.studentForm.reset();

    if (state.campusMode === "School" || state.campusMode === "College") {
      el.fInstitutionType.value = state.campusMode;
    }
    el.fConduct.value = "Very Good";
    el.fAcademicTerm.value = "Annual Examination 2026";

    el.subjectsList.innerHTML = "";
    DEFAULT_SUBJECTS.forEach((subj) => {
      el.subjectsList.appendChild(createSubjectRow(subj.name, subj.mark, subj.maxMark));
    });
    updateLiveMarksSummary();
    openModal(el.studentModal);
    el.fStudentId.focus();
  }

  function openEditStudentModal(studentId) {
    const student = state.students.find((s) => s.id === studentId);
    if (!student) return;

    state.editingOriginalId = student.id;
    el.studentModalTitle.textContent = `Edit Record — ${student.name}`;
    el.studentModalSubtitle.textContent = `Updating Student ID ${student.id}`;
    el.formErrorBanner.classList.add("hidden");

    el.fStudentId.value = student.id;
    el.fStudentName.value = student.name;
    el.fInstitutionType.value = student.institutionType || "School";
    el.fClassCourse.value = student.classOrCourse;
    el.fBloodGroup.value = student.bloodGroup;
    el.fFatherName.value = student.fatherName;
    el.fMotherName.value = student.motherName;
    el.fConduct.value = student.conduct || "Good";
    el.fAcademicTerm.value = student.academicTerm || "Annual Examination 2026";
    el.fTeacherReview.value = student.teacherReview || "";

    el.subjectsList.innerHTML = "";
    (student.subjects || []).forEach((subj) => {
      el.subjectsList.appendChild(createSubjectRow(subj.name, subj.mark, subj.maxMark));
    });
    updateLiveMarksSummary();
    openModal(el.studentModal);
  }

  function showFormError(msg) {
    el.formErrorBanner.textContent = msg;
    el.formErrorBanner.classList.remove("hidden");
  }

  async function handleSaveStudent(event) {
    event.preventDefault();
    el.formErrorBanner.classList.add("hidden");

    const id = el.fStudentId.value.trim();
    const name = el.fStudentName.value.trim();
    const institutionType = el.fInstitutionType.value;
    const classOrCourse = el.fClassCourse.value.trim();
    const bloodGroup = el.fBloodGroup.value;
    const fatherName = el.fFatherName.value.trim();
    const motherName = el.fMotherName.value.trim();
    const conduct = el.fConduct.value;
    const academicTerm = el.fAcademicTerm.value.trim() || "Academic Examination 2026";
    const teacherReview = el.fTeacherReview.value.trim();

    if (!id || !name || !classOrCourse || !bloodGroup || !fatherName || !motherName) {
      showFormError("Please fill in all required student, class/course, parent, and blood group fields.");
      return;
    }

    // Duplicate ID prevention using Set
    const idSet = new Set(
      state.students
        .filter((s) => s.id !== state.editingOriginalId)
        .map((s) => s.id.trim().toLowerCase())
    );
    if (idSet.has(id.toLowerCase())) {
      showFormError(`Duplicate Student ID "${id}" detected. Each student must have a unique ID.`);
      return;
    }

    const subjectRows = Array.from(el.subjectsList.querySelectorAll(".subject-row"));
    const subjects = [];
    const seenSubjects = new Set();

    for (const row of subjectRows) {
      const subjName = row.querySelector(".subj-name").value.trim();
      const markRaw = row.querySelector(".subj-mark").value;
      const maxRaw = row.querySelector(".subj-max").value;

      if (!subjName) {
        showFormError("Every subject row must have a subject name.");
        return;
      }
      if (seenSubjects.has(subjName.toLowerCase())) {
        showFormError(`Duplicate subject "${subjName}" found. Please combine or rename it.`);
        return;
      }
      seenSubjects.add(subjName.toLowerCase());

      const mark = Number(markRaw);
      const maxMark = Number(maxRaw);

      if (markRaw === "" || Number.isNaN(mark) || mark < 0) {
        showFormError(`Enter a valid non-negative mark for "${subjName}".`);
        return;
      }
      if (maxRaw === "" || Number.isNaN(maxMark) || maxMark <= 0) {
        showFormError(`Max marks for "${subjName}" must be greater than 0.`);
        return;
      }
      if (mark > maxMark) {
        showFormError(`Marks obtained (${mark}) cannot exceed max marks (${maxMark}) in "${subjName}".`);
        return;
      }

      subjects.push({ name: subjName, mark, maxMark });
    }

    if (subjects.length === 0) {
      showFormError("Add at least one subject and mark.");
      return;
    }

    const record = {
      id,
      name,
      institutionType,
      classOrCourse,
      fatherName,
      motherName,
      bloodGroup,
      conduct,
      academicTerm,
      teacherReview:
        teacherReview ||
        "Consistent effort and positive engagement observed across academic activities.",
      subjects
    };

    if (state.editingOriginalId) {
      const idx = state.students.findIndex((s) => s.id === state.editingOriginalId);
      if (idx !== -1) {
        state.students[idx] = record;
      }
      if (state.reportCard.studentId === state.editingOriginalId) {
        state.reportCard.studentId = record.id;
      }
      showToast(`Updated record for ${record.name}.`, "success");
    } else {
      state.students.unshift(record);
      state.reportCard.studentId = record.id;
      showToast(`Saved new student ${record.name} (${record.id}).`, "success");
    }

    await persistStudents();
    closeModal(el.studentModal);
    renderRecords();
    syncReportCardControls();
    renderReportCard();
  }

  function openViewStudentModal(studentId) {
    const student = state.students.find((s) => s.id === studentId);
    if (!student) return;
    state.viewingStudentId = student.id;
    const ev = evaluateStudent(student);

    el.viewModalTitle.textContent = student.name;
    el.viewModalSubtitle.textContent = `${student.id} · ${student.institutionType} · ${student.classOrCourse}`;

    const rowsHtml = ev.subjects
      .map(
        (s) => `
        <tr>
          <td>${escapeHtml(s.name)}</td>
          <td>${s.mark} / ${s.maxMark}</td>
          <td>${s.pct.toFixed(1)}%</td>
          <td>${s.grade} (${s.points.toFixed(1)})</td>
        </tr>
      `
      )
      .join("");

    el.viewModalBody.innerHTML = `
      <div class="detail-grid">
        <div class="detail-box"><span>Father's Name</span><strong>${escapeHtml(student.fatherName)}</strong></div>
        <div class="detail-box"><span>Mother's Name</span><strong>${escapeHtml(student.motherName)}</strong></div>
        <div class="detail-box"><span>Blood Group</span><strong>${escapeHtml(student.bloodGroup)}</strong></div>
        <div class="detail-box"><span>Conduct / Behavior</span><strong>${escapeHtml(student.conduct)}</strong></div>
        <div class="detail-box"><span>Total Marks</span><strong>${ev.obtained} / ${ev.totalMax} (${ev.percentage.toFixed(1)}%)</strong></div>
        <div class="detail-box"><span>Overall Performance</span><strong>${ev.grade} (${ev.gradePoints} GP) · ${ev.performance}</strong></div>
      </div>
      <table class="detail-table">
        <thead>
          <tr><th>Subject</th><th>Marks</th><th>%</th><th>Grade</th></tr>
        </thead>
        <tbody>${rowsHtml}</tbody>
      </table>
      <div class="detail-box">
        <span>Teacher Review</span>
        <p style="margin:4px 0 0; font-size:0.9rem; color:var(--text-secondary);">${escapeHtml(student.teacherReview)}</p>
      </div>
    `;

    openModal(el.viewModal);
  }

  function openDeleteModal(studentId) {
    const student = state.students.find((s) => s.id === studentId);
    if (!student) return;
    state.deletingStudentId = student.id;
    el.deleteModalDesc.textContent = `Remove "${student.name}" (${student.id}) permanently?`;
    openModal(el.deleteModal);
  }

  async function confirmDeleteStudent() {
    if (!state.deletingStudentId) return;
    const removed = state.students.find((s) => s.id === state.deletingStudentId);
    state.students = state.students.filter((s) => s.id !== state.deletingStudentId);

    if (state.reportCard.studentId === state.deletingStudentId) {
      state.reportCard.studentId = state.students[0]?.id || "";
    }
    state.deletingStudentId = null;

    await persistStudents();
    closeModal(el.deleteModal);
    renderRecords();
    syncReportCardControls();
    renderReportCard();
    if (removed) {
      showToast(`Deleted ${removed.name} (${removed.id}).`, "info");
    }
  }

  /* ------------------------------------------------------------------------
     View Switching & Report Card Studio
     ------------------------------------------------------------------------ */
  function switchView(viewName) {
    state.activeView = viewName;
    el.navTabs.forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.view === viewName);
    });
    el.viewRecords.classList.toggle("active", viewName === "records");
    el.viewReportCard.classList.toggle("active", viewName === "report-card");

    if (viewName === "report-card") {
      syncReportCardControls();
      renderReportCard();
    }
  }

  function syncReportCardControls() {
    const currentId = state.reportCard.studentId;
    el.rcStudentSelect.innerHTML = state.students
      .map(
        (s) =>
          `<option value="${escapeHtml(s.id)}">${escapeHtml(s.name)} (${escapeHtml(s.id)} · ${escapeHtml(s.classOrCourse)})</option>`
      )
      .join("");

    if (state.students.length > 0) {
      const exists = state.students.some((s) => s.id === currentId);
      state.reportCard.studentId = exists ? currentId : state.students[0].id;
      el.rcStudentSelect.value = state.reportCard.studentId;
    } else {
      state.reportCard.studentId = "";
    }
  }

  function updateDynamicPrintOrientation() {
    const orientation = state.reportCard.orientation === "landscape" ? "landscape" : "portrait";
    el.dynamicPrintStyle.textContent = `@page { size: A4 ${orientation}; margin: 10mm; }`;
  }

  function buildSingleReportCardMarkup(student, copyIndex, totalCopies) {
    const ev = evaluateStudent(student);
    const { style, orientation } = state.reportCard;
    const styleClass = `rc-style-${style}`;
    const orientClass = orientation === "landscape" ? "rc-landscape" : "rc-portrait";
    const docLabel = student.institutionType === "College" ? "Academic Grade Sheet" : "Progress Report Card";
    const copyBadge =
      totalCopies > 1 ? `<div class="rc-copy-tag">Copy ${copyIndex} of ${totalCopies}</div>` : "";

    const subjectRows = ev.subjects
      .map(
        (s, idx) => `
        <tr>
          <td class="num">${idx + 1}</td>
          <td>${escapeHtml(s.name)}</td>
          <td class="num">${s.maxMark}</td>
          <td class="num"><strong>${s.mark}</strong></td>
          <td class="num">${s.pct.toFixed(1)}%</td>
          <td class="num">${s.grade} (${s.points.toFixed(1)})</td>
          <td class="num">${s.passed ? "Pass" : "Needs Support"}</td>
        </tr>
      `
      )
      .join("");

    const summaryCardsHtml = `
      <div class="rc-summary-cards">
        <div class="rc-metric-box">
          <span>Total Marks</span>
          <strong>${ev.obtained} / ${ev.totalMax}</strong>
        </div>
        <div class="rc-metric-box">
          <span>Percentage</span>
          <strong>${ev.percentage.toFixed(1)}%</strong>
        </div>
        <div class="rc-metric-box">
          <span>Grade &amp; Points</span>
          <strong>${ev.grade} (${ev.gradePoints} GP)</strong>
        </div>
        <div class="rc-metric-box">
          <span>Overall Performance</span>
          <strong>${ev.performance}</strong>
        </div>
      </div>
    `;

    const reviewHtml = `
      <div class="rc-review-box">
        <div class="rc-review-header">
          <strong>Teacher / Faculty Review</strong>
          <span class="rc-conduct-pill">Conduct / Behavior: ${escapeHtml(student.conduct || "Good")}</span>
        </div>
        <p class="rc-review-text">${escapeHtml(student.teacherReview)}</p>
      </div>
    `;

    const signaturesHtml = `
      <div class="rc-signatures">
        <div class="rc-sig-item">
          <div class="rc-sig-line"></div>
          <span>${student.institutionType === "College" ? "Faculty Advisor" : "Class Teacher"}</span>
        </div>
        <div class="rc-sig-item">
          <div class="rc-sig-line"></div>
          <span>Parent / Guardian</span>
        </div>
        <div class="rc-sig-item">
          <div class="rc-sig-line"></div>
          <span>${student.institutionType === "College" ? "Dean / Principal" : "Principal"}</span>
        </div>
      </div>
    `;

    const tableHtml = `
      <table class="rc-marks-table">
        <thead>
          <tr>
            <th class="num">#</th>
            <th>Subject</th>
            <th class="num">Max</th>
            <th class="num">Marks</th>
            <th class="num">%</th>
            <th class="num">Grade (GP)</th>
            <th class="num">Status</th>
          </tr>
        </thead>
        <tbody>${subjectRows}</tbody>
      </table>
    `;

    const bodyContent =
      orientation === "landscape"
        ? `
          <div class="rc-body-layout">
            <div>${tableHtml}</div>
            <div>
              ${summaryCardsHtml}
              ${reviewHtml}
              ${signaturesHtml}
            </div>
          </div>
        `
        : `
          ${tableHtml}
          ${summaryCardsHtml}
          ${reviewHtml}
          ${signaturesHtml}
        `;

    return `
      <div class="rc-copy">
        <article class="rc-sheet ${styleClass} ${orientClass}">
          ${copyBadge}
          <header class="rc-header">
            <div class="rc-inst-wrap">
              <div class="rc-crest" aria-hidden="true">
                <svg viewBox="0 0 32 32" fill="none">
                  <path d="M16 4L3 10.5L16 17L29 10.5L16 4Z" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" />
                  <path d="M7.5 13V22C7.5 24.8 11.3 27 16 27C20.7 27 24.5 24.8 24.5 22V13" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" />
                </svg>
              </div>
              <div>
                <h1 class="rc-inst-name">${escapeHtml(state.institution.name)}</h1>
                <p class="rc-inst-sub">${escapeHtml(state.institution.tagline)}</p>
              </div>
            </div>
            <div class="rc-doc-badge">
              <strong>${docLabel}</strong>
              <span>${escapeHtml(student.academicTerm || "Academic Session 2026")}</span>
            </div>
          </header>

          <section class="rc-student-grid">
            <div class="rc-student-field">
              <span>Student Name</span>
              <strong>${escapeHtml(student.name)}</strong>
            </div>
            <div class="rc-student-field">
              <span>Student ID</span>
              <strong>${escapeHtml(student.id)}</strong>
            </div>
            <div class="rc-student-field">
              <span>${student.institutionType === "College" ? "Course / Program" : "Class / Grade"}</span>
              <strong>${escapeHtml(student.classOrCourse)}</strong>
            </div>
            <div class="rc-student-field">
              <span>Father's Name</span>
              <strong>${escapeHtml(student.fatherName)}</strong>
            </div>
            <div class="rc-student-field">
              <span>Mother's Name</span>
              <strong>${escapeHtml(student.motherName)}</strong>
            </div>
            <div class="rc-student-field">
              <span>Blood Group &amp; Level</span>
              <strong>${escapeHtml(student.bloodGroup)} · ${escapeHtml(student.institutionType)}</strong>
            </div>
          </section>

          ${bodyContent}
        </article>
      </div>
    `;
  }

  function renderReportCard() {
    updateDynamicPrintOrientation();
    const student = state.students.find((s) => s.id === state.reportCard.studentId);

    const styleNames = {
      classic: "Classic Academic",
      modern: "Modern Executive",
      minimal: "Minimalist Transcript"
    };
    const copies = Math.max(1, Math.min(10, Number(state.reportCard.copies) || 1));
    const orientLabel = state.reportCard.orientation === "landscape" ? "Landscape" : "Portrait";
    el.rcPrintSummary.innerHTML = `Ready to print: <strong>${copies} ${copies === 1 ? "copy" : "copies"}</strong> · <strong>${orientLabel}</strong> · <strong>${styleNames[state.reportCard.style]}</strong>`;

    if (!student) {
      el.rcEmptyNotice.classList.remove("hidden");
      el.printArea.innerHTML = "";
      el.printReportBtn.disabled = true;
      el.editCurrentStudentBtn.disabled = true;
      return;
    }

    el.rcEmptyNotice.classList.add("hidden");
    el.printReportBtn.disabled = false;
    el.editCurrentStudentBtn.disabled = false;

    let allCopiesHtml = "";
    for (let i = 1; i <= copies; i += 1) {
      allCopiesHtml += buildSingleReportCardMarkup(student, i, copies);
    }
    el.printArea.innerHTML = allCopiesHtml;
  }

  /* ------------------------------------------------------------------------
     File Export / Import (.json)
     ------------------------------------------------------------------------ */
  function exportRecordsToJson() {
    const payload = {
      exportedAt: new Date().toISOString(),
      institution: state.institution,
      students: state.students
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "student-records.json";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast("Saved student-records.json to your downloads.", "success");
  }

  async function importRecordsFromJson(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      const imported = Array.isArray(parsed) ? parsed : parsed.students;
      if (!Array.isArray(imported)) {
        throw new Error("Invalid file format: expected a list of student records.");
      }

      // Deduplicate IDs using a Set
      const seenIds = new Set();
      const validStudents = [];
      for (const item of imported) {
        if (!item || !item.id || !item.name) continue;
        const normId = String(item.id).trim().toLowerCase();
        if (seenIds.has(normId)) continue;
        seenIds.add(normId);
        validStudents.push(item);
      }

      if (parsed.institution?.name) {
        state.institution = { ...DEFAULT_INSTITUTION, ...parsed.institution };
        persistInstitution();
      }

      state.students = validStudents;
      await persistStudents();
      renderRecords();
      syncReportCardControls();
      renderReportCard();
      showToast(`Loaded ${validStudents.length} student records from ${file.name}.`, "success");
    } catch (err) {
      showToast(`Could not load file: ${err.message}`, "error");
    } finally {
      event.target.value = "";
    }
  }

  /* ------------------------------------------------------------------------
     Event Wiring & Startup
     ------------------------------------------------------------------------ */
  function dismissWelcomeOverlay() {
    el.welcomeOverlay.classList.add("fade-out");
  }

  function wireEvents() {
    el.skipWelcomeBtn.addEventListener("click", dismissWelcomeOverlay);
    setTimeout(dismissWelcomeOverlay, 1150);

    // Navigation Tabs
    el.navTabs.forEach((tab) => {
      tab.addEventListener("click", () => switchView(tab.dataset.view));
    });

    // Campus Mode
    el.campusModeSelect.addEventListener("change", (e) => {
      state.campusMode = e.target.value;
      renderRecords();
    });

    // Add Student Triggers
    el.openAddStudentBtn.addEventListener("click", openAddStudentModal);
    el.emptyAddBtn.addEventListener("click", openAddStudentModal);
    el.rcGoAddBtn.addEventListener("click", () => {
      switchView("records");
      openAddStudentModal();
    });

    // Search & Filters
    el.searchInput.addEventListener("input", (e) => {
      state.searchQuery = e.target.value;
      renderRecords();
    });
    el.filterBlood.addEventListener("change", (e) => {
      state.bloodFilter = e.target.value;
      renderRecords();
    });

    // Reset Sample Data
    el.resetDemoBtn.addEventListener("click", async () => {
      state.students = structuredClone(SEED_STUDENTS);
      await persistStudents();
      renderRecords();
      syncReportCardControls();
      renderReportCard();
      showToast("Restored sample school and college student records.", "info");
    });

    // File Save / Load
    el.exportJsonBtn.addEventListener("click", exportRecordsToJson);
    el.importJsonInput.addEventListener("change", importRecordsFromJson);

    // Institution Settings
    el.editInstitutionBtn.addEventListener("click", () => {
      el.instNameInput.value = state.institution.name;
      el.instTaglineInput.value = state.institution.tagline;
      openModal(el.institutionModal);
    });
    el.institutionForm.addEventListener("submit", (e) => {
      e.preventDefault();
      state.institution.name = el.instNameInput.value.trim() || DEFAULT_INSTITUTION.name;
      state.institution.tagline = el.instTaglineInput.value.trim() || DEFAULT_INSTITUTION.tagline;
      persistInstitution();
      closeModal(el.institutionModal);
      renderReportCard();
      showToast("Updated institution header settings.", "success");
    });

    // Student Card Delegated Actions
    el.recordsGrid.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-action]");
      if (!btn) return;
      const { action, id } = btn.dataset;
      if (action === "view") openViewStudentModal(id);
      if (action === "edit") openEditStudentModal(id);
      if (action === "delete") openDeleteModal(id);
      if (action === "report") {
        state.reportCard.studentId = id;
        switchView("report-card");
      }
    });

    // Student Form Subjects
    el.addSubjectRowBtn.addEventListener("click", () => {
      el.subjectsList.appendChild(createSubjectRow("", "", 100));
      updateLiveMarksSummary();
    });

    document.querySelectorAll("[data-quick-subject]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const name = btn.dataset.quickSubject;
        const existing = Array.from(el.subjectsList.querySelectorAll(".subj-name")).some(
          (inp) => inp.value.trim().toLowerCase() === name.toLowerCase()
        );
        if (existing) {
          showToast(`${name} is already listed.`, "info");
          return;
        }
        el.subjectsList.appendChild(createSubjectRow(name, 85, 100));
        updateLiveMarksSummary();
      });
    });

    el.studentForm.addEventListener("submit", handleSaveStudent);

    // View Modal Actions
    el.viewToEditBtn.addEventListener("click", () => {
      closeModal(el.viewModal);
      if (state.viewingStudentId) openEditStudentModal(state.viewingStudentId);
    });
    el.viewToReportBtn.addEventListener("click", () => {
      closeModal(el.viewModal);
      if (state.viewingStudentId) {
        state.reportCard.studentId = state.viewingStudentId;
        switchView("report-card");
      }
    });

    // Delete Modal Confirm
    el.confirmDeleteBtn.addEventListener("click", confirmDeleteStudent);

    // Generic Modal Close Buttons & Backdrop Click
    document.querySelectorAll("[data-close-modal]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const modal = document.getElementById(btn.dataset.closeModal);
        if (modal) closeModal(modal);
      });
    });
    document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
      backdrop.addEventListener("click", (e) => {
        if (e.target === backdrop) closeModal(backdrop);
      });
    });

    // Report Card Controls
    el.rcStudentSelect.addEventListener("change", (e) => {
      state.reportCard.studentId = e.target.value;
      renderReportCard();
    });
    el.rcStyleSelect.addEventListener("change", (e) => {
      state.reportCard.style = e.target.value;
      renderReportCard();
    });
    el.orientationBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        state.reportCard.orientation = btn.dataset.orientation;
        el.orientationBtns.forEach((b) => b.classList.toggle("active", b === btn));
        renderReportCard();
      });
    });
    el.copiesMinus.addEventListener("click", () => {
      const val = Math.max(1, (Number(el.rcCopiesInput.value) || 1) - 1);
      el.rcCopiesInput.value = String(val);
      state.reportCard.copies = val;
      renderReportCard();
    });
    el.copiesPlus.addEventListener("click", () => {
      const val = Math.min(10, (Number(el.rcCopiesInput.value) || 1) + 1);
      el.rcCopiesInput.value = String(val);
      state.reportCard.copies = val;
      renderReportCard();
    });
    el.rcCopiesInput.addEventListener("input", () => {
      const val = Math.max(1, Math.min(10, Number(el.rcCopiesInput.value) || 1));
      state.reportCard.copies = val;
      renderReportCard();
    });

    el.editCurrentStudentBtn.addEventListener("click", () => {
      if (state.reportCard.studentId) {
        openEditStudentModal(state.reportCard.studentId);
      }
    });

    el.printReportBtn.addEventListener("click", () => {
      renderReportCard();
      window.print();
    });
  }

  async function init() {
    await loadInitialData();
    el.institutionHeading.textContent = state.institution.name;
    wireEvents();
    renderRecords();
    syncReportCardControls();
    renderReportCard();
  }

  init();
})();
