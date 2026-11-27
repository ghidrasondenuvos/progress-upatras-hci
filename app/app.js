// Κύρια λογική εφαρμογής progress.upatras.gr (Baseline Prototype - Plain Vanilla JS)

// --- Κατάσταση εφαρμογής ---
var currentPageId = "manual";
var pageHistory = ["manual"];
var sidebarCollapsed = false;

// Κατάσταση για το Ακαδημαϊκό Έργο (CAPTCHA & φίλτρα)
var captchaCode = "";
var captchaPassed = false;
var captchaErrorMsg = "";
var courseFilters = {
  semester: "",
  category: "",
  code: "",
  title: "",
  year: "",
  session: "",
  apprStatus: "",
  bkgStatus: ""
};

// Κατάσταση για τις υπόλοιπες οθόνες
var manualZoom = 90;
var manualCurrentPage = 1;
var treeOpenNodes = { upatras: true, polytech: true, ceid: true, pps2023: false };
var studentCardTab = "fixed";
var studentCardEditing = false;
var selectedAddressIdx = 0;
var hasTempAddress = true;
var studentCardMsg = "";
var declarationStep = 1;
var declarationChanged = false;
var declarationFeedback = "";
var degreeAuditStep = 1;
var selectedRequirementId = "req1";
var checksViewMode = "";
var certActiveTab = "create";
var certFeedback = "";
var selectedScholarshipIdx = 0;
var reregStatusMsg = "";
var specSelectedCode = STUDENT_SPECIALIZATION.code;
var specFeedback = "";
var activitiesFilters = { code: "", desc: "", course: "", room: "" };

// Κατάσταση βοηθητικής μπάρας HCI
var hciClicks = 0;
var hciCaptchaFails = 0;
var hciStartTime = Date.now();
var hciPanelOpen = false;

// --- Βοηθητικές συναρτήσεις ---

// Μετατρέπει αριθμό σε ελληνική μορφή με κόμμα (π.χ. 42 -> "42,00")
function formatGreekNumber(val, decimals) {
  return Number(val).toFixed(decimals).replace(".", ",");
}

// Απλό escaping για να μην σπάει η HTML από εισόδους χρήστη
function escapeHtml(text) {
  if (text === null || text === undefined) return "";
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// Επιστρέφει τον τίτλο της σελίδας από το MENU_ITEMS
function getMenuTitle(pageId) {
  for (var i = 0; i < MENU_ITEMS.length; i++) {
    if (MENU_ITEMS[i].id === pageId) {
      return MENU_ITEMS[i].title;
    }
  }
  return "Εγχειρίδιο Χρήσης";
}

// Υπολογίζει δυναμικά τα σύνολα μονάδων και τον Σταθμισμένο Μ.Ο. από τον πίνακα μαθημάτων
function computeAcademicStats() {
  var earnedGreek = 0;
  var attGreek = 0;
  var earnedCredits = 0;
  var attCredits = 0;
  var passedCount = 0;
  var weightedSum = 0;
  var weightTotal = 0;

  for (var i = 0; i < STUDENT_COURSES.length; i++) {
    var c = STUDENT_COURSES[i];
    earnedGreek += c.earnedGreek;
    attGreek += c.attGreek;
    earnedCredits += c.earnedCredits;
    attCredits += c.attmCredits;

    if (c.numericGrade !== null && c.numericGrade >= 5.0) {
      passedCount++;
      weightedSum += c.numericGrade * c.weighting;
      weightTotal += c.weighting;
    }
  }

  var gpa = weightTotal > 0 ? weightedSum / weightTotal : 0;

  return {
    earnedGreek: earnedGreek,
    attGreek: attGreek,
    earnedCredits: earnedCredits,
    attCredits: attCredits,
    passedCount: passedCount,
    weightTotal: weightTotal,
    gpa: gpa
  };
}

// --- Αριστερό μενού & Πλοήγηση ---

function renderSidebar() {
  var listEl = document.getElementById("sidebarMenu");
  var html = "";
  for (var i = 0; i < MENU_ITEMS.length; i++) {
    var item = MENU_ITEMS[i];
    var activeCls = item.id === currentPageId ? " active" : "";
    html += '<li class="sidebar-item' + activeCls + '" title="' + escapeHtml(item.title) + '" onclick="showPage(\'' + item.id + '\')">• ' + escapeHtml(item.title) + '</li>';
  }
  listEl.innerHTML = html;
}

// Εμφανίζει τη σελίδα που επέλεξε ο χρήστης
function showPage(pageId, isBackAction) {
  closeDropdowns();

  if (!isBackAction && pageId !== currentPageId) {
    pageHistory.push(pageId);
  }

  currentPageId = pageId;

  // Όταν μπαίνουμε στο Ακαδημαϊκό Έργο, ζητάει ξανά CAPTCHA (όπως το πραγματικό SAP portal)
  if (pageId === "academicWork") {
    captchaPassed = false;
    captchaErrorMsg = "";
    resetCourseFilters();
  }

  // Ενημέρωση breadcrumb, sidebar και HCI widget
  var title = getMenuTitle(pageId);
  document.getElementById("crumbCurrent").textContent = title;
  document.getElementById("hciScreenName").textContent = title;
  renderSidebar();

  var content = document.getElementById("contentArea");
  if (pageId === "manual") {
    content.className = "content-area pdf-mode";
  } else {
    content.className = "content-area";
  }
  content.scrollTop = 0;

  // Κλήση της κατάλληλης συνάρτησης απόδοσης
  if (pageId === "manual") renderManual();
  else if (pageId === "structure") renderStructure();
  else if (pageId === "studentCard") renderStudentCard();
  else if (pageId === "reregistration") renderReregistration();
  else if (pageId === "admissionList") renderAdmissionList();
  else if (pageId === "courseDeclaration") renderCourseDeclaration();
  else if (pageId === "specialization") renderSpecialization();
  else if (pageId === "specialApproval") renderSpecialApproval();
  else if (pageId === "degreeAudit") renderDegreeAudit();
  else if (pageId === "graduationApp") renderGraduationApp();
  else if (pageId === "showChecks") renderShowChecks();
  else if (pageId === "academicWork") renderAcademicWork();
  else if (pageId === "timetable") renderTimetable();
  else if (pageId === "certificates") renderCertificates();
  else if (pageId === "activities") renderActivities();
  else if (pageId === "scholarships") renderScholarships();
  else if (pageId === "helpdesk") renderHelpdesk();
}

function goBack() {
  if (pageHistory.length > 1) {
    pageHistory.pop();
    var prevId = pageHistory[pageHistory.length - 1];
    showPage(prevId, true);
  }
}

function toggleSidebar() {
  sidebarCollapsed = !sidebarCollapsed;
  document.getElementById("leftSidebar").style.display = sidebarCollapsed ? "none" : "flex";
  document.getElementById("collapsedSidebar").style.display = sidebarCollapsed ? "flex" : "none";
}

function refreshCurrentPage() {
  closeDropdowns();
  showPage(currentPageId, true);
}

function toggleHistoryMenu() {
  var dd = document.getElementById("historyDropdown");
  var opt = document.getElementById("optionsDropdown");
  opt.style.display = "none";

  if (dd.style.display === "block") {
    dd.style.display = "none";
    return;
  }

  var html = "";
  var shown = {};
  for (var i = pageHistory.length - 1; i >= 0; i--) {
    var id = pageHistory[i];
    if (!shown[id]) {
      shown[id] = true;
      html += '<div class="sap-dropdown-item" onclick="showPage(\'' + id + '\')">' + escapeHtml(getMenuTitle(id)) + '</div>';
    }
  }
  dd.innerHTML = html;
  dd.style.display = "block";
}

function toggleOptionsMenu() {
  var opt = document.getElementById("optionsDropdown");
  document.getElementById("historyDropdown").style.display = "none";
  opt.style.display = opt.style.display === "block" ? "none" : "block";
}

function closeDropdowns() {
  var h = document.getElementById("historyDropdown");
  var o = document.getElementById("optionsDropdown");
  if (h) h.style.display = "none";
  if (o) o.style.display = "none";
}

function runTopSearch() {
  var input = document.getElementById("topSearchInput");
  var query = input.value.trim().toLowerCase();
  if (!query) {
    alert("Εισάγετε λέξη-κλειδί για αναζήτηση υπηρεσίας (π.χ. Βαθμολογία, Πιστοποιητικά, Ακαδημαϊκό).");
    return;
  }
  for (var i = 0; i < MENU_ITEMS.length; i++) {
    if (MENU_ITEMS[i].title.toLowerCase().indexOf(query) !== -1) {
      showPage(MENU_ITEMS[i].id);
      return;
    }
  }
  if (query.indexOf("βαθμ") !== -1 || query.indexOf("μο") !== -1 || query.indexOf("ects") !== -1) {
    showPage("academicWork");
    return;
  }
  alert("Δεν βρέθηκαν αποτελέσματα για: \"" + input.value + "\".");
}

function newSessionAction() {
  if (confirm("Άνοιγμα νέας συνόδου; Θα επαναφερθεί η αρχική σελίδα.")) {
    pageHistory = ["manual"];
    showPage("manual", true);
  }
}

function logoutAction() {
  if (confirm("Είστε βέβαιοι ότι θέλετε να αποσυνδεθείτε από το σύστημα;")) {
    alert("Η συνεδρία τερματίστηκε (προσομοίωση πρωτοτύπου). Επιστροφή στην αρχική οθόνη.");
    pageHistory = ["manual"];
    showPage("manual", true);
  }
}

// =========================================================
// ΟΘΟΝΗ 1: ΕΓΧΕΙΡΙΔΙΟ ΧΡΗΣΗΣ (PDF VIEWER)
// =========================================================
function renderManual() {
  var widthPx = Math.round(680 * (manualZoom / 90));
  var html = "";

  // Επάνω σκούρα μπάρα PDF Viewer (#3C3C3C)
  html += '<div class="pdf-toolbar">';
  html += '  <div class="pdf-tb-left">';
  html += '    <span style="font-size:15px;">☰</span>';
  html += '    <span class="pdf-path" title="pcd!3aportal_content!2fcom.ups.UPS!2fcom.ups.UPS_ROLES!2fstudent_manual.pdf">pcd!3aportal_content!2fcom.ups.UPS!2fcom.ups.UPS_ROL...</span>';
  html += '  </div>';
  html += '  <div class="pdf-tb-center">';
  html += '    <input type="text" id="pdfPageInput" class="pdf-page-input" value="' + manualCurrentPage + '" onchange="jumpManualPage(this.value)">';
  html += '    <span>/ 10</span>';
  html += '    <span style="color:#666;">|</span>';
  html += '    <button type="button" class="pdf-icon-btn" onclick="changeManualZoom(-10)" title="Σμίκρυνση">−</button>';
  html += '    <span class="pdf-zoom-box">' + manualZoom + '%</span>';
  html += '    <button type="button" class="pdf-icon-btn" onclick="changeManualZoom(10)" title="Μεγέθυνση">+</button>';
  html += '  </div>';
  html += '  <div class="pdf-tb-right">';
  html += '    <button type="button" class="pdf-icon-btn" onclick="window.print()" title="Εκτύπωση">🖨</button>';
  html += '    <button type="button" class="pdf-icon-btn" onclick="alert(\'Τοπικό προεπισκοπημένο εγχειρίδιο (10 σελίδες).\')" title="Πληροφορίες">⋮</button>';
  html += '  </div>';
  html += '</div>';

  // Σκούρος καμβάς (#282828) με σελίδες Α4
  html += '<div class="pdf-canvas" id="pdfCanvas">';

  // Σελίδα 1: Πίνακας Περιεχομένων
  html += '  <div class="pdf-sheet" id="manual-page-1" style="width:' + widthPx + 'px;">';
  html += '    <h2 class="pdf-toc-heading">Πίνακας Περιεχομένων</h2>';
  for (var i = 0; i < MANUAL_TOC.length; i++) {
    var row = MANUAL_TOC[i];
    var lvlClass = "pdf-toc-l" + row.level;
    html += '    <div class="pdf-toc-row ' + lvlClass + '" onclick="jumpManualPage(' + row.page + ')">';
    html += '      <span>' + row.num + ' ' + escapeHtml(row.title) + '</span>';
    html += '      <span class="pdf-toc-dots"></span>';
    html += '      <span>' + row.page + '</span>';
    html += '    </div>';
  }
  html += '    <div class="pdf-sheet-footer"><span>Εγχειρίδιο Χρήσης \'Υπηρεσίες Φοιτητή\'</span><span>Σελίδα 1 / 10</span></div>';
  html += '  </div>';

  // Περιλήψεις κεφαλαίων 1.1 – 1.15
  html += '  <div class="pdf-sheet" id="manual-page-3" style="width:' + widthPx + 'px;">';
  html += '    <h2 class="pdf-toc-heading">1. Υπηρεσίες Φοιτητή — Συνοπτικός Οδηγός</h2>';
  for (var s = 0; s < MANUAL_SUMMARIES.length; s++) {
    var sec = MANUAL_SUMMARIES[s];
    html += '    <div id="manual-sec-' + sec.page + '">';
    html += '      <h3 class="pdf-section-h">' + escapeHtml(sec.heading) + '</h3>';
    html += '      <p style="margin:4px 0 10px 0;">' + escapeHtml(sec.text) + '</p>';
    html += '    </div>';
  }
  html += '    <div class="sap-warn-box" style="margin-top:14px;"><strong>Παρατήρηση Εγχειριδίου:</strong> Οι υπηρεσίες <em>«Ωρολόγιο Πρόγραμμα»</em> και <em>«Γραφείο Αρωγής»</em> υπάρχουν στο αριστερό μενού αλλά δεν τεκμηριώνονται στο παρόν εγχειρίδιο PDF.</div>';
  html += '    <div class="pdf-sheet-footer"><span>Εγχειρίδιο Χρήσης \'Υπηρεσίες Φοιτητή\'</span><span>Σελίδες 3–10 / 10</span></div>';
  html += '  </div>';

  html += '</div>';

  document.getElementById("contentArea").innerHTML = html;
}

function changeManualZoom(delta) {
  manualZoom = manualZoom + delta;
  if (manualZoom < 70) manualZoom = 70;
  if (manualZoom > 120) manualZoom = 120;
  renderManual();
}

function jumpManualPage(val) {
  var p = parseInt(val, 10);
  if (isNaN(p) || p < 1) p = 1;
  if (p > 10) p = 10;
  manualCurrentPage = p;
  var inp = document.getElementById("pdfPageInput");
  if (inp) inp.value = p;

  var target = null;
  if (p <= 2) {
    target = document.getElementById("manual-page-1");
  } else if (p === 7) {
    target = document.getElementById("manual-sec-6") || document.getElementById("manual-page-3");
  } else {
    target = document.getElementById("manual-sec-" + p) || document.getElementById("manual-page-3");
  }
  if (target) {
    target.scrollIntoView({ behavior: "smooth" });
  }
}

// =========================================================
// ΟΘΟΝΗ 12: ΑΚΑΔΗΜΑΪΚΟ ΕΡΓΟ (2 ΒΗΜΑΤΑ - ΠΙΣΤΟ ΑΝΤΙΓΡΑΦΟ)
// =========================================================
function renderStudentSummaryHtml() {
  var html = "";
  html += '<div class="student-summary-box">';
  html += '  <table class="student-summary-table">';
  html += '    <tr><td class="student-summary-label">Αρ. Μητρώου</td><td>' + escapeHtml(STUDENT_INFO.am) + '</td></tr>';
  html += '    <tr><td class="student-summary-label">Ονοματεπώνυμο</td><td>' + escapeHtml(STUDENT_INFO.summaryName) + '</td></tr>';
  html += '    <tr><td class="student-summary-label">Κατάσταση</td><td>' + escapeHtml(STUDENT_INFO.statusLine) + '</td></tr>';
  html += '  </table>';
  html += '</div>';
  return html;
}

function renderAcademicWork() {
  if (!captchaPassed) {
    renderAcademicCaptchaStep();
  } else {
    renderAcademicLoadedStep();
  }
}

// Βήμα 1: Πύλη CAPTCHA (όπως screenshot2.png)
function renderAcademicCaptchaStep() {
  var html = "";
  html += '<div class="sap-page-header">Επισκόπηση Ακαδημαϊκού Έργου</div>';
  html += renderStudentSummaryHtml();

  // Μήνυμα σφάλματος μόνο αν έδωσε λάθος κωδικό
  if (captchaErrorMsg) {
    html += '<div class="sap-error-box"><strong>✖</strong> <span>' + escapeHtml(captchaErrorMsg) + '</span></div>';
  }

  // Toolbar ΠΑΝΩ από το CAPTCHA με το κουμπί ΕΠΟΜΕΝΟ / NEXT ▸ (πιστό UX bug)
  html += '<div class="sap-toolbar">';
  html += '  <button type="button" class="sap-btn" onclick="checkCaptcha()">ΕΠΟΜΕΝΟ / NEXT ▸</button>';
  html += '</div>';

  // Πλαίσιο CAPTCHA με canvas, κουμπί ανανέωσης και input ΧΩΡΙΣ label/placeholder
  html += '<div class="captcha-panel">';
  html += '  <div class="captcha-row">';
  html += '    <canvas id="captchaCanvas" class="captcha-canvas" width="252" height="54"></canvas>';
  html += '    <button type="button" class="captcha-refresh-btn" onclick="generateCaptcha()" title="Ανανέωση εικόνας">↻</button>';
  html += '  </div>';
  html += '  <div>';
  html += '    <input type="text" id="captchaInput" class="captcha-input" autocomplete="off" onkeydown="if(event.key===\'Enter\') checkCaptcha()">';
  html += '  </div>';
  html += '</div>';

  document.getElementById("contentArea").innerHTML = html;
  generateCaptcha();

  var inp = document.getElementById("captchaInput");
  if (inp) inp.focus();
}

// Σχεδιάζει 6 τυχαία έγχρωμα γράμματα με οριζόντια γραμμή διαγραφής (όπως screenshot2.png)
function generateCaptcha() {
  var chars = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghkmnpqrstuvwxyz";
  var code = "";
  for (var i = 0; i < 6; i++) {
    var idx = Math.floor(Math.random() * chars.length);
    code += chars.charAt(idx);
  }
  captchaCode = code;

  var canvas = document.getElementById("captchaCanvas");
  if (!canvas || !canvas.getContext) return;
  var ctx = canvas.getContext("2d");

  // Γκρι-λευκό background gradient όπως στο SAP progress
  var grad = ctx.createLinearGradient(0, 0, canvas.width, 0);
  grad.addColorStop(0, "#505050");
  grad.addColorStop(0.55, "#BEBEBE");
  grad.addColorStop(1, "#F2F2F2");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Χρώματα γραμμάτων (πράσινο, μπλε, μαύρο, κόκκινο κλπ.)
  var colors = ["#4EB734", "#1230E0", "#0C3FE0", "#111111", "#D42A21", "#C62828"];

  for (var j = 0; j < code.length; j++) {
    ctx.save();
    var x = 18 + j * 27;
    var y = 37 + (Math.random() * 8 - 4);
    var angle = (Math.random() * 0.28) - 0.14;
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.font = "bold 31px Arial, sans-serif";
    ctx.fillStyle = colors[j % colors.length];
    ctx.fillText(code.charAt(j), 0, 0);
    ctx.restore();
  }

  // Μαύρη γραμμή που διαπερνά τα γράμματα
  ctx.strokeStyle = "#111111";
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(6, 28 + Math.random() * 6 - 3);
  ctx.lineTo(238, 24 + Math.random() * 6 - 3);
  ctx.stroke();
}

// Ελέγχει αν ο κωδικός CAPTCHA είναι σωστός (case-insensitive)
function checkCaptcha() {
  var inp = document.getElementById("captchaInput");
  var entered = inp ? inp.value.trim() : "";

  if (entered.toUpperCase() === captchaCode.toUpperCase() && entered.length > 0) {
    captchaPassed = true;
    captchaErrorMsg = "";
    renderAcademicLoadedStep();
  } else {
    hciCaptchaFails++;
    updateHciPanel();
    captchaErrorMsg = "Μη έγκυρος κωδικός επιβεβαίωσης";
    renderAcademicCaptchaStep();
  }
}

// Βήμα 2: Φορτωμένο Ακαδημαϊκό Έργο (όπως screenshot3.png)
function renderAcademicLoadedStep() {
  var stats = computeAcademicStats();
  var html = "";

  // Πράσινο εικονίδιο OK! στην κορυφή
  html += '<div class="sap-ok-banner"><span class="sap-ok-icon">✓</span> <span>OK!</span></div>';

  html += '<div class="sap-page-header">Επισκόπηση Ακαδημαϊκού Έργου</div>';
  html += renderStudentSummaryHtml();

  // Ενότητα 1: Ακαδημαϊκές Πληροφορίες
  html += '<div class="sap-section-title">Ακαδημαϊκές Πληροφορίες</div>';

  // Toolbar με Export + 4 read-only πεδία συνόλων (με αγγλικές ετικέτες όπως στο screenshot3)
  html += '<div class="credits-toolbar">';
  html += '  <button type="button" class="sap-btn" onclick="exportCoursesCSV()">📄 Export</button>';
  html += '  <span class="credit-field-label">Total Earned Greek Credits:</span>';
  html += '  <input type="text" class="credit-readonly" readonly value="' + formatGreekNumber(stats.earnedGreek, 2) + '">';
  html += '  <span class="credit-field-label">Total Att.Greek Cr.:</span>';
  html += '  <input type="text" class="credit-readonly" readonly value="' + formatGreekNumber(stats.attGreek, 2) + '">';
  html += '  <span class="credit-field-label">Total Earned Credits:</span>';
  html += '  <input type="text" class="credit-readonly" readonly value="' + formatGreekNumber(stats.earnedCredits, 2) + '">';
  html += '  <span class="credit-field-label">Total Att. Credits:</span>';
  html += '  <input type="text" class="credit-readonly" readonly value="' + formatGreekNumber(stats.attCredits, 2) + '">';
  html += '</div>';

  // Πίνακας 14 στηλών με οριζόντιο scroll
  html += '<div class="academic-table-wrap">';
  html += '  <table class="academic-table" id="coursesTable">';
  html += '    <thead>';
  html += '      <tr>';
  html += '        <th><span class="filter-icon">▼</span>Module Semester</th>';
  html += '        <th><span class="filter-icon">▼</span>Module Categ.</th>';
  html += '        <th><span class="filter-icon">▼</span>Κωδικός</th>';
  html += '        <th><span class="filter-icon">▼</span>Τίτλος</th>';
  html += '        <th>Grade Symbol</th>';
  html += '        <th><span class="filter-icon">▼</span>Academic year</th>';
  html += '        <th><span class="filter-icon">▼</span>Acad. Session</th>';
  html += '        <th><span class="filter-icon">▼</span>Appr.Status</th>';
  html += '        <th><span class="filter-icon">▼</span>Bkg Status</th>';
  html += '        <th>Earned Credits</th>';
  html += '        <th>Attm.Credits</th>';
  html += '        <th>Ολοκλ.ΔΜ</th>';
  html += '        <th>Att.Greek Cr.</th>';
  html += '        <th>Weighting</th>';
  html += '      </tr>';
  // Γραμμή φίλτρων (Row 0): inputs στις 8 φιλτραριζόμενες στήλες, κενά #E2EBF4 στις 6 μη-φιλτραριζόμενες
  html += '      <tr class="filter-row">';
  html += '        <td><input type="text" class="sap-filter-input" value="' + escapeHtml(courseFilters.semester) + '" oninput="onCourseFilterChange(\'semester\', this.value)"></td>';
  html += '        <td><input type="text" class="sap-filter-input" value="' + escapeHtml(courseFilters.category) + '" oninput="onCourseFilterChange(\'category\', this.value)"></td>';
  html += '        <td><input type="text" class="sap-filter-input" value="' + escapeHtml(courseFilters.code) + '" oninput="onCourseFilterChange(\'code\', this.value)"></td>';
  html += '        <td><input type="text" class="sap-filter-input" value="' + escapeHtml(courseFilters.title) + '" oninput="onCourseFilterChange(\'title\', this.value)"></td>';
  html += '        <td></td>';
  html += '        <td><input type="text" class="sap-filter-input" value="' + escapeHtml(courseFilters.year) + '" oninput="onCourseFilterChange(\'year\', this.value)"></td>';
  html += '        <td><input type="text" class="sap-filter-input" value="' + escapeHtml(courseFilters.session) + '" oninput="onCourseFilterChange(\'session\', this.value)"></td>';
  html += '        <td><input type="text" class="sap-filter-input" value="' + escapeHtml(courseFilters.apprStatus) + '" oninput="onCourseFilterChange(\'apprStatus\', this.value)"></td>';
  html += '        <td><input type="text" class="sap-filter-input" value="' + escapeHtml(courseFilters.bkgStatus) + '" oninput="onCourseFilterChange(\'bkgStatus\', this.value)"></td>';
  html += '        <td></td>';
  html += '        <td></td>';
  html += '        <td></td>';
  html += '        <td></td>';
  html += '        <td></td>';
  html += '      </tr>';
  html += '    </thead>';
  html += '    <tbody id="coursesTableBody"></tbody>';
  html += '  </table>';
  html += '</div>';

  // Ενότητα 2 (κάτω από τον πίνακα - απαιτεί scroll): Ειδικότητες
  html += '<div class="sap-section-title" style="margin-top:18px;">Ειδικότητες</div>';
  html += '<table class="sap-table">';
  html += '  <thead>';
  html += '    <tr><th>Κωδικός</th><th>Τίτλος Ειδικότητας</th><th>Ακαδημαϊκό Έτος</th><th>Περίοδος</th><th>Κατάσταση</th></tr>';
  html += '  </thead>';
  html += '  <tbody>';
  html += '    <tr>';
  html += '      <td>' + escapeHtml(STUDENT_SPECIALIZATION.code) + '</td>';
  html += '      <td>' + escapeHtml(STUDENT_SPECIALIZATION.title) + '</td>';
  html += '      <td>' + escapeHtml(STUDENT_SPECIALIZATION.year) + '</td>';
  html += '      <td>' + escapeHtml(STUDENT_SPECIALIZATION.session) + '</td>';
  html += '      <td>' + escapeHtml(STUDENT_SPECIALIZATION.status) + '</td>';
  html += '    </tr>';
  html += '  </tbody>';
  html += '</table>';

  // Ενότητα 3 (κάτω από τις Ειδικότητες): Δείκτες Απόδοσης
  html += '<div class="sap-section-title" style="margin-top:16px;">Δείκτες Απόδοσης</div>';
  html += '<table class="sap-table">';
  html += '  <thead>';
  html += '    <tr><th>Δείκτης</th><th>Περιγραφή</th><th style="text-align:right;">Τιμή</th></tr>';
  html += '  </thead>';
  html += '  <tbody>';
  html += '    <tr><td><strong>Βαθμός Πτυχίου</strong></td><td>Σταθμισμένος Μέσος Όρος (βάσει συντελεστή βαρύτητας)</td><td style="text-align:right;"><strong>' + formatGreekNumber(stats.gpa, 2) + '</strong></td></tr>';
  html += '    <tr><td>Επιτυχημένα Μαθήματα</td><td>Συνολικό πλήθος μαθημάτων με προβιβάσιμο βαθμό (&gt;= 5,0)</td><td style="text-align:right;">' + stats.passedCount + '</td></tr>';
  html += '    <tr><td>Ολοκληρωμένα ECTS</td><td>Σύνολο Πιστωτικών Μονάδων (Earned Credits)</td><td style="text-align:right;">' + formatGreekNumber(stats.earnedCredits, 2) + '</td></tr>';
  html += '    <tr><td>Ολοκληρωμένες ΔΜ</td><td>Σύνολο Διδακτικών Μονάδων (Earned Greek Credits)</td><td style="text-align:right;">' + formatGreekNumber(stats.earnedGreek, 2) + '</td></tr>';
  html += '    <tr><td>Άθροισμα Βαρύτητας</td><td>Συνολικός συντελεστής βαρύτητας επιτυχημένων μαθημάτων</td><td style="text-align:right;">' + formatGreekNumber(stats.weightTotal, 1) + '</td></tr>';
  html += '  </tbody>';
  html += '</table>';

  document.getElementById("contentArea").innerHTML = html;
  renderCoursesTbody();
}

function resetCourseFilters() {
  courseFilters = {
    semester: "",
    category: "",
    code: "",
    title: "",
    year: "",
    session: "",
    apprStatus: "",
    bkgStatus: ""
  };
}

function onCourseFilterChange(field, value) {
  courseFilters[field] = value;
  renderCoursesTbody();
}

function getFilteredCourses() {
  var result = [];
  for (var i = 0; i < STUDENT_COURSES.length; i++) {
    var c = STUDENT_COURSES[i];
    if (courseFilters.semester && c.semester.toLowerCase().indexOf(courseFilters.semester.toLowerCase()) === -1) continue;
    if (courseFilters.category && c.category.toLowerCase().indexOf(courseFilters.category.toLowerCase()) === -1) continue;
    if (courseFilters.code && c.code.toLowerCase().indexOf(courseFilters.code.toLowerCase()) === -1) continue;
    if (courseFilters.title && c.title.toLowerCase().indexOf(courseFilters.title.toLowerCase()) === -1) continue;
    if (courseFilters.year && c.year.toLowerCase().indexOf(courseFilters.year.toLowerCase()) === -1) continue;
    if (courseFilters.session && c.session.toLowerCase().indexOf(courseFilters.session.toLowerCase()) === -1) continue;
    if (courseFilters.apprStatus && c.apprStatus.toLowerCase().indexOf(courseFilters.apprStatus.toLowerCase()) === -1) continue;
    if (courseFilters.bkgStatus && c.bkgStatus.toLowerCase().indexOf(courseFilters.bkgStatus.toLowerCase()) === -1) continue;
    result.push(c);
  }
  return result;
}

// Ανανεώνει μόνο το tbody ώστε να μη χάνεται το focus στα πεδία φίλτρων
function renderCoursesTbody() {
  var tbody = document.getElementById("coursesTableBody");
  if (!tbody) return;

  var list = getFilteredCourses();
  if (list.length === 0) {
    tbody.innerHTML = '<tr><td colspan="14" style="text-align:center; padding:12px; color:#555;">Δεν βρέθηκαν μαθήματα με τα επιλεγμένα κριτήρια φίλτρου.</td></tr>';
    return;
  }

  var html = "";
  for (var i = 0; i < list.length; i++) {
    var c = list[i];
    var isFail = (c.grade === "NS") || (c.numericGrade !== null && c.numericGrade < 5.0);
    var gradeCls = isFail ? " grade-fail" : "";

    html += '<tr>';
    html += '  <td class="col-sem">' + escapeHtml(c.semester) + '</td>';
    html += '  <td class="col-cat">' + escapeHtml(c.category) + '</td>';
    html += '  <td class="col-code"><span class="course-link" onclick="openCourseDetails(\'' + c.code + '\')">' + escapeHtml(c.code) + '</span></td>';
    html += '  <td class="col-title"><span class="course-link" onclick="openCourseDetails(\'' + c.code + '\')">' + escapeHtml(c.title) + '</span></td>';
    html += '  <td class="col-grade' + gradeCls + '">' + escapeHtml(c.grade) + '</td>';
    html += '  <td class="col-year">' + escapeHtml(c.year) + '</td>';
    html += '  <td class="col-session">' + escapeHtml(c.session) + '</td>';
    html += '  <td class="col-appr">' + escapeHtml(c.apprStatus) + '</td>';
    html += '  <td class="col-bkg">' + escapeHtml(c.bkgStatus) + '</td>';
    html += '  <td class="col-num">' + formatGreekNumber(c.earnedCredits, 2) + '</td>';
    html += '  <td class="col-num">' + formatGreekNumber(c.attmCredits, 2) + '</td>';
    html += '  <td class="col-num">' + formatGreekNumber(c.earnedGreek, 2) + '</td>';
    html += '  <td class="col-num">' + formatGreekNumber(c.attGreek, 2) + '</td>';
    html += '  <td class="col-num">' + formatGreekNumber(c.weighting, 1) + '</td>';
    html += '</tr>';
  }
  tbody.innerHTML = html;
}

// Εμφανίζει popup με τις αναλυτικές προσπάθειες εξετάσεων ενός μαθήματος (§1.9)
function openCourseDetails(courseCode) {
  var course = null;
  for (var i = 0; i < STUDENT_COURSES.length; i++) {
    if (STUDENT_COURSES[i].code === courseCode) {
      course = STUDENT_COURSES[i];
      break;
    }
  }
  if (!course) return;

  var html = "";
  html += '<div class="sap-info-box" style="margin-top:0;">';
  html += '  <strong>' + escapeHtml(course.code) + ' — ' + escapeHtml(course.title) + '</strong><br>';
  html += '  Εξάμηνο: ' + escapeHtml(course.semester) + ' | Κατηγορία: ' + escapeHtml(course.category) + ' | Διδάσκων: ' + escapeHtml(course.instructor) + '<br>';
  html += '  ECTS: ' + formatGreekNumber(course.attmCredits, 2) + ' | ΔΜ: ' + formatGreekNumber(course.attGreek, 2) + ' | Συντελεστής Βαρύτητας: ' + formatGreekNumber(course.weighting, 1);
  html += '</div>';

  html += '<div class="sap-section-title" style="margin-top:8px;">Ιστορικό Προσπαθειών Αξιολόγησης (Εξαμήνου & Επαναληπτικής)</div>';
  html += '<table class="sap-table">';
  html += '  <thead><tr><th>Εξεταστική Περίοδος</th><th>Ημερομηνία</th><th>Βαθμός</th><th>Κατάσταση</th></tr></thead>';
  html += '  <tbody>';
  for (var j = 0; j < course.attempts.length; j++) {
    var att = course.attempts[j];
    var failCls = (att.grade === "NS" || att.status === "Αποτυχία") ? " grade-fail" : "";
    html += '    <tr>';
    html += '      <td>' + escapeHtml(att.period) + '</td>';
    html += '      <td>' + escapeHtml(att.date) + '</td>';
    html += '      <td class="' + failCls + '">' + escapeHtml(att.grade) + '</td>';
    html += '      <td>' + escapeHtml(att.status) + '</td>';
    html += '    </tr>';
  }
  html += '  </tbody>';
  html += '</table>';

  openSapModal("Αναλυτικές Προσπάθειες Μαθήματος: " + course.code, html);
}

// Εξάγει σε πραγματικό αρχείο CSV (με UTF-8 BOM) τις ορατές γραμμές του πίνακα
function exportCoursesCSV() {
  var rows = getFilteredCourses();
  var headers = [
    "Module Semester", "Module Categ.", "Κωδικός", "Τίτλος", "Grade Symbol",
    "Academic year", "Acad. Session", "Appr.Status", "Bkg Status",
    "Earned Credits", "Attm.Credits", "Ολοκλ.ΔΜ", "Att.Greek Cr.", "Weighting"
  ];

  var csvLines = [];
  csvLines.push(headers.join(";"));

  for (var i = 0; i < rows.length; i++) {
    var c = rows[i];
    var line = [
      c.semester,
      c.category,
      c.code,
      '"' + c.title.replace(/"/g, '""') + '"',
      c.grade,
      c.year,
      c.session,
      c.apprStatus,
      c.bkgStatus,
      formatGreekNumber(c.earnedCredits, 2),
      formatGreekNumber(c.attmCredits, 2),
      formatGreekNumber(c.earnedGreek, 2),
      formatGreekNumber(c.attGreek, 2),
      formatGreekNumber(c.weighting, 1)
    ];
    csvLines.push(line.join(";"));
  }

  // Προσθήκη UTF-8 BOM ώστε να ανοίγουν σωστά τα ελληνικά στο Excel
  var csvText = "\uFEFF" + csvLines.join("\r\n");
  var blob = new Blob([csvText], { type: "text/csv;charset=utf-8;" });
  var url = URL.createObjectURL(blob);

  var a = document.createElement("a");
  a.href = url;
  a.download = "akademaiko_ergo_" + STUDENT_INFO.am + ".csv";
  a.addEventListener("click", function (ev) {
    ev.stopPropagation();
  });
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

// =========================================================
// ΟΘΟΝΗ 2: ΑΚΑΔΗΜΑΪΚΗ ΔΟΜΗ (§1.1)
// =========================================================
function renderStructure() {
  var html = "";
  html += '<div class="sap-page-header">Ακαδημαϊκή Δομή</div>';
  html += '<div class="sap-toolbar">';
  html += '  <button type="button" class="sap-btn" onclick="setAllTreeNodes(true)">▾ Επέκταση Όλων</button>';
  html += '  <button type="button" class="sap-btn" onclick="setAllTreeNodes(false)">▸ Σύμπτυξη Όλων</button>';
  html += '</div>';
  html += '<div class="sap-panel" style="background:#FFFFFF; margin-top:6px;">';
  html += buildTreeHtml(ACADEMIC_TREE, true);
  html += '</div>';
  html += '<div class="sap-info-box" style="margin-top:10px;"><strong>Περίοδοι Τμήματος CEID (2026-27):</strong> Δηλώσεις Μαθημάτων: 15.10.2026 – 15.11.2026 | Επανεγγραφές: 01.10.2026 – 20.10.2026 | Εξεταστική Χειμερινού: 25.01.2027 – 19.02.2027.</div>';

  document.getElementById("contentArea").innerHTML = html;
}

function buildTreeHtml(nodes, isRoot) {
  var html = '<ul class="tree-list' + (isRoot ? ' tree-root' : '') + '">';
  for (var i = 0; i < nodes.length; i++) {
    var node = nodes[i];
    var hasChildren = node.children && node.children.length > 0;
    var isOpen = !!treeOpenNodes[node.id];
    var symbol = hasChildren ? (isOpen ? "▾" : "▸") : "•";

    html += '<li>';
    html += '  <div class="tree-node-row" onclick="toggleTreeNode(\'' + node.id + '\')">';
    html += '    <span class="tree-toggle">' + symbol + '</span>';
    html += '    <strong>' + escapeHtml(node.label) + '</strong>';
    if (node.info) {
      html += '    <span class="tree-info">— ' + escapeHtml(node.info) + '</span>';
    }
    html += '  </div>';
    if (hasChildren && isOpen) {
      html += buildTreeHtml(node.children, false);
    }
    html += '</li>';
  }
  html += '</ul>';
  return html;
}

function toggleTreeNode(nodeId) {
  treeOpenNodes[nodeId] = !treeOpenNodes[nodeId];
  renderStructure();
}

function setAllTreeNodes(openState) {
  function walk(nodes) {
    for (var i = 0; i < nodes.length; i++) {
      treeOpenNodes[nodes[i].id] = openState;
      if (nodes[i].children) walk(nodes[i].children);
    }
  }
  walk(ACADEMIC_TREE);
  renderStructure();
}

// =========================================================
// ΟΘΟΝΗ 3: ΚΑΡΤΕΛΑ ΦΟΙΤΗΤΗ (§1.2)
// =========================================================
function renderStudentCard() {
  var html = "";
  html += '<div class="sap-page-header">Καρτέλα Φοιτητή</div>';

  // Συγκεντρωτικά στοιχεία φοιτητή στο επάνω τμήμα
  html += '<div class="sap-panel" style="margin-bottom:8px;">';
  html += '  <table class="form-grid">';
  html += '    <tr>';
  html += '      <td class="form-label">Ονοματεπώνυμο:</td><td>' + escapeHtml(STUDENT_INFO.fullNameHeader) + '</td>';
  html += '      <td class="form-label" style="padding-left:24px;">Αρ. Μητρώου:</td><td>' + escapeHtml(STUDENT_INFO.am) + '</td>';
  html += '      <td class="form-label" style="padding-left:24px;">Εξάμηνο Φοίτησης:</td><td>' + STUDENT_INFO.semester + 'ο</td>';
  html += '    </tr>';
  html += '    <tr>';
  html += '      <td class="form-label">Πατρώνυμο:</td><td>' + escapeHtml(STUDENT_INFO.fatherName) + '</td>';
  html += '      <td class="form-label" style="padding-left:24px;">Κατάσταση:</td><td>Ενεργός Φοιτητής</td>';
  html += '      <td class="form-label" style="padding-left:24px;">Πρόγραμμα:</td><td>' + escapeHtml(STUDENT_INFO.programCode) + '</td>';
  html += '    </tr>';
  html += '  </table>';
  html += '</div>';

  if (studentCardMsg) {
    html += '<div class="sap-ok-banner"><span class="sap-ok-icon">✓</span> <span>' + escapeHtml(studentCardMsg) + '</span></div>';
  }

  // Οι 3 υπό-καρτέλες του εγχειριδίου (§1.2)
  html += '<div class="sub-tabs">';
  html += '  <button type="button" class="sub-tab-btn' + (studentCardTab === "fixed" ? " active" : "") + '" onclick="switchStudentCardTab(\'fixed\')">Σταθερή Διεύθυνση</button>';
  html += '  <button type="button" class="sub-tab-btn' + (studentCardTab === "overview" ? " active" : "") + '" onclick="switchStudentCardTab(\'overview\')">Επισκόπηση Διεύθυνσης</button>';
  html += '  <button type="button" class="sub-tab-btn' + (studentCardTab === "independent" ? " active" : "") + '" onclick="switchStudentCardTab(\'independent\')">Στοιχεία Ανεξάρτητα από Διεύθυνση</button>';
  html += '</div>';

  html += '<div class="sub-tab-body">';
  var roAttr = studentCardEditing ? "" : " readonly";

  if (studentCardTab === "fixed") {
    html += '<div class="sap-toolbar" style="margin-bottom:10px;">';
    if (!studentCardEditing) {
      html += '  <button type="button" class="sap-btn" onclick="startEditStudentCard()">Επεξεργασ.</button>';
    } else {
      html += '  <button type="button" class="sap-btn" onclick="saveStudentCardFixed()">Αποθήκευση</button>';
      html += '  <button type="button" class="sap-btn-secondary" onclick="cancelEditStudentCard()">Ακύρωση</button>';
    }
    html += '</div>';
    html += '<table class="form-grid">';
    html += '  <tr><td class="form-label">Οδός &amp; Αριθμός:</td><td><input id="addrStreet" class="sap-input" style="width:240px;" value="' + escapeHtml(STUDENT_INFO.address.street) + '"' + roAttr + '></td></tr>';
    html += '  <tr><td class="form-label">Ταχυδρομικός Κώδικας:</td><td><input id="addrZip" class="sap-input" style="width:110px;" value="' + escapeHtml(STUDENT_INFO.address.zip) + '"' + roAttr + '></td></tr>';
    html += '  <tr><td class="form-label">Πόλη:</td><td><input id="addrCity" class="sap-input" style="width:180px;" value="' + escapeHtml(STUDENT_INFO.address.city) + '"' + roAttr + '></td></tr>';
    html += '  <tr><td class="form-label">Τηλέφωνο:</td><td><input id="addrPhone" class="sap-input" style="width:180px;" value="' + escapeHtml(STUDENT_INFO.address.phone) + '"' + roAttr + '></td></tr>';
    html += '  <tr><td class="form-label">Προσωπικό E-mail:</td><td><input id="addrEmail" class="sap-input" style="width:240px;" value="' + escapeHtml(STUDENT_INFO.address.personalEmail) + '"' + roAttr + '></td></tr>';
    html += '</table>';
  } else if (studentCardTab === "overview") {
    html += '<div class="sap-toolbar" style="margin-bottom:8px;">';
    if (!studentCardEditing) {
      html += '  <button type="button" class="sap-btn" onclick="startEditStudentCard()">Επεξεργασ.</button>';
    } else {
      html += '  <button type="button" class="sap-btn" onclick="addTempAddress()">Προσθήκη</button>';
      html += '  <button type="button" class="sap-btn" onclick="deleteTempAddress()">Διαγραφή Προσωρινής</button>';
      html += '  <button type="button" class="sap-btn-secondary" onclick="cancelEditStudentCard()">Τέλος Επεξεργασίας</button>';
    }
    html += '</div>';
    html += '<table class="sap-table">';
    html += '  <thead><tr><th>Τύπος Διεύθυνσης</th><th>Οδός</th><th>Τ.Κ.</th><th>Πόλη</th><th>Τηλέφωνο</th></tr></thead>';
    html += '  <tbody>';
    html += '    <tr class="' + (selectedAddressIdx === 0 ? "selected-row" : "") + '" style="cursor:pointer;" onclick="selectedAddressIdx=0; renderStudentCard();">';
    html += '      <td>Πρότυπη (Σταθερή) Διεύθυνση</td><td>' + escapeHtml(STUDENT_INFO.address.street) + '</td><td>' + escapeHtml(STUDENT_INFO.address.zip) + '</td><td>' + escapeHtml(STUDENT_INFO.address.city) + '</td><td>' + escapeHtml(STUDENT_INFO.address.phone) + '</td>';
    html += '    </tr>';
    if (hasTempAddress) {
      html += '    <tr class="' + (selectedAddressIdx === 1 ? "selected-row" : "") + '" style="cursor:pointer;" onclick="selectedAddressIdx=1; renderStudentCard();">';
      html += '      <td>Προσωρινή Διεύθυνση</td><td>' + escapeHtml(STUDENT_INFO.tempAddress.street) + '</td><td>' + escapeHtml(STUDENT_INFO.tempAddress.zip) + '</td><td>' + escapeHtml(STUDENT_INFO.tempAddress.city) + '</td><td>' + escapeHtml(STUDENT_INFO.tempAddress.phone) + '</td>';
      html += '    </tr>';
    }
    html += '  </tbody>';
    html += '</table>';

    var selAddr = (selectedAddressIdx === 1 && hasTempAddress) ? STUDENT_INFO.tempAddress : STUDENT_INFO.address;
    html += '<div class="sap-info-box" style="margin-top:8px;"><strong>Λεπτομέρειες Επιλεγμένης Διεύθυνσης:</strong> ' + escapeHtml(selAddr.street) + ', Τ.Κ. ' + escapeHtml(selAddr.zip) + ', ' + escapeHtml(selAddr.city) + ' — Τηλ.: ' + escapeHtml(selAddr.phone) + '</div>';
  } else {
    html += '<div class="sap-toolbar" style="margin-bottom:10px;">';
    if (!studentCardEditing) {
      html += '  <button type="button" class="sap-btn" onclick="startEditStudentCard()">Επεξεργασ.</button>';
    } else {
      html += '  <button type="button" class="sap-btn" onclick="saveStudentCardIndep()">Αποθήκευση</button>';
      html += '  <button type="button" class="sap-btn-secondary" onclick="cancelEditStudentCard()">Ακύρωση</button>';
    }
    html += '</div>';
    html += '<table class="form-grid">';
    html += '  <tr><td class="form-label">Κινητό Τηλέφωνο:</td><td><input id="indepMobile" class="sap-input" style="width:180px;" value="' + escapeHtml(STUDENT_INFO.mobile) + '"' + roAttr + '></td></tr>';
    html += '  <tr><td class="form-label">Φαξ:</td><td><input id="indepFax" class="sap-input" style="width:180px;" value="' + escapeHtml(STUDENT_INFO.fax) + '"' + roAttr + '></td></tr>';
    html += '  <tr><td class="form-label">Δ/νση E-mail (Πανεπιστημίου):</td><td><input class="sap-input" style="width:240px;" value="' + escapeHtml(STUDENT_INFO.uniEmail) + '" readonly disabled></td></tr>';
    html += '</table>';
    html += '<div class="sap-warn-box" style="margin-top:10px;"><strong>Σημείωση:</strong> Στο πεδίο «Δ/νση E-mail» καταχωρείται το mail του Πανεπιστημίου σας (<code>' + escapeHtml(STUDENT_INFO.uniEmail) + '</code>) και δεν υπάρχει δυνατότητα αλλαγής στο πεδίο αυτό.</div>';
  }

  html += '</div>';
  document.getElementById("contentArea").innerHTML = html;
}

function switchStudentCardTab(tabName) {
  studentCardTab = tabName;
  studentCardEditing = false;
  studentCardMsg = "";
  renderStudentCard();
}

function startEditStudentCard() {
  studentCardEditing = true;
  studentCardMsg = "";
  renderStudentCard();
}

function cancelEditStudentCard() {
  studentCardEditing = false;
  renderStudentCard();
}

function saveStudentCardFixed() {
  STUDENT_INFO.address.street = document.getElementById("addrStreet").value;
  STUDENT_INFO.address.zip = document.getElementById("addrZip").value;
  STUDENT_INFO.address.city = document.getElementById("addrCity").value;
  STUDENT_INFO.address.phone = document.getElementById("addrPhone").value;
  STUDENT_INFO.address.personalEmail = document.getElementById("addrEmail").value;
  studentCardEditing = false;
  studentCardMsg = "Τα στοιχεία σταθερής διεύθυνσης αποθηκεύτηκαν επιτυχώς.";
  renderStudentCard();
}

function saveStudentCardIndep() {
  STUDENT_INFO.mobile = document.getElementById("indepMobile").value;
  STUDENT_INFO.fax = document.getElementById("indepFax").value;
  studentCardEditing = false;
  studentCardMsg = "Τα στοιχεία ανεξάρτητα από διεύθυνση αποθηκεύτηκαν επιτυχώς.";
  renderStudentCard();
}

function addTempAddress() {
  if (hasTempAddress) {
    alert("Υπάρχει ήδη καταχωρημένη προσωρινή διεύθυνση.");
    return;
  }
  hasTempAddress = true;
  studentCardMsg = "Προστέθηκε η προσωρινή διεύθυνση.";
  renderStudentCard();
}

function deleteTempAddress() {
  hasTempAddress = false;
  selectedAddressIdx = 0;
  studentCardMsg = "Η προσωρινή διεύθυνση διαγράφηκε.";
  renderStudentCard();
}

// =========================================================
// ΟΘΟΝΗ 4: ΕΠΑΝΕΓΓΡΑΦΗ ΣΕ ΕΞΑΜΗΝΟ (§1.5)
// =========================================================
function renderReregistration() {
  var html = "";
  html += '<div class="sap-page-header">Επανεγγραφή Φοιτητή σε Εξάμηνο</div>';
  html += renderStudentSummaryHtml();

  if (reregStatusMsg) {
    html += '<div class="sap-ok-banner"><span class="sap-ok-icon">✓</span> <span>' + escapeHtml(reregStatusMsg) + '</span></div>';
  }

  html += '<div class="sap-toolbar">';
  html += '  <button type="button" class="sap-btn" onclick="completeReregistration()">🏁 Ολοκλήρωση Επανεγγραφής</button>';
  html += '  <button type="button" class="sap-btn-secondary" onclick="showPage(\'admissionList\')">Λίστα Αιτήσεων Εισαγωγής</button>';
  html += '</div>';

  html += '<table class="sap-table" style="margin-top:6px;">';
  html += '  <thead><tr><th>Επιλογή</th><th>Πρόγραμμα Σπουδών</th><th>Ακαδ. Έτος</th><th>Εξάμηνο</th><th>Κατάσταση Επανεγγραφής</th></tr></thead>';
  html += '  <tbody>';
  html += '    <tr class="selected-row"><td><input type="radio" checked name="reregProg"></td><td>' + escapeHtml(STUDENT_INFO.programCode) + '</td><td>2026-27</td><td>Χειμερινό Εξάμηνο (7ο)</td><td><span class="status-green-sq"></span> Ολοκληρωμένη (05.10.2026)</td></tr>';
  html += '  </tbody>';
  html += '</table>';

  html += '<div class="sap-info-box" style="margin-top:8px;">Η επανεγγραφή σας για το 7ο εξάμηνο (2026-27 Χειμερινό) έχει ήδη καταχωρηθεί επιτυχώς. Μπορείτε να ελέγξετε το ιστορικό στην καρτέλα «Λίστα Αιτήσεων Εισαγωγής».</div>';
  document.getElementById("contentArea").innerHTML = html;
}

function completeReregistration() {
  reregStatusMsg = "Ο έλεγχος επανεγγραφής είναι επιτυχής: Είστε ήδη εγγεγραμμένος για το Χειμερινό Εξάμηνο 2026-27.";
  renderReregistration();
}

// =========================================================
// ΟΘΟΝΗ 5: ΛΙΣΤΑ ΑΙΤΗΣΕΩΝ ΕΙΣΑΓΩΓΗΣ (§1.4)
// =========================================================
function renderAdmissionList() {
  var html = "";
  html += '<div class="sap-page-header">Λίστα Αιτήσεων Εισαγωγής</div>';
  html += renderStudentSummaryHtml();

  html += '<table class="sap-table" style="margin-top:6px;">';
  html += '  <thead><tr><th>Κωδικός Αίτησης</th><th>Ακαδ. Έτος</th><th>Περίοδος</th><th>Τύπος Αίτησης</th><th>Ημερομηνία</th><th>Κατάσταση Αίτησης Εισαγωγής</th></tr></thead>';
  html += '  <tbody>';
  for (var i = 0; i < ADMISSION_APPS.length; i++) {
    var a = ADMISSION_APPS[i];
    html += '    <tr>';
    html += '      <td>' + escapeHtml(a.id) + '</td>';
    html += '      <td>' + escapeHtml(a.year) + '</td>';
    html += '      <td>' + escapeHtml(a.session) + '</td>';
    html += '      <td>' + escapeHtml(a.type) + '</td>';
    html += '      <td>' + escapeHtml(a.date) + '</td>';
    html += '      <td><span class="status-green-sq"></span> ' + escapeHtml(a.status) + '</td>';
    html += '    </tr>';
  }
  html += '  </tbody>';
  html += '</table>';
  document.getElementById("contentArea").innerHTML = html;
}

// =========================================================
// ΟΘΟΝΗ 6: ΔΗΛΩΣΗ ΜΑΘΗΜΑΤΩΝ (§1.8)
// =========================================================
function renderCourseDeclaration() {
  var html = "";
  html += '<div class="sap-page-header">Δήλωση Μαθημάτων — Χειμερινό Εξάμηνο 2026-27</div>';

  if (declarationStep === 1) {
    html += renderStudentSummaryHtml();
    html += '<div class="sap-warn-box"><strong>Προθεσμία Δήλωσης Μαθημάτων:</strong> 15.10.2026 έως 15.11.2026. Αλλαγές μπορούν να πραγματοποιηθούν μόνο εντός της προθεσμίας.</div>';
    html += '<div class="sap-panel">';
    html += '  <strong>Χρήσιμες Πληροφορίες (§1.8):</strong>';
    html += '  <ul style="margin:6px 0 10px 18px; line-height:1.6;">';
    html += '    <li>☑ Μαθήματα Ολοκληρωμένα Επιτυχώς ή Δηλωμένα (μη επιλέξιμα αν έχουν ήδη περαστεί)</li>';
    html += '    <li>⚠ Υποχρεωτικά Μαθήματα Προγράμματος (ΥΠΟ)</li>';
    html += '    <li>Κανόνας Δήλωσης: Μέγιστο 8 μαθήματα / 42 ECTS ανά εξάμηνο</li>';
    html += '  </ul>';
    html += '  <button type="button" class="sap-btn" onclick="declarationStep=2; declarationFeedback=\'\'; renderCourseDeclaration();">Αποδοχή και Επόμενο Βήμα ▸</button>';
    html += '</div>';
  } else {
    // Υπολογισμός επιλεγμένων μαθημάτων
    var count = 0, ectsSum = 0, dmSum = 0;
    for (var i = 0; i < DECLARATION_CATALOG.length; i++) {
      if (DECLARATION_CATALOG[i].selected) {
        count++;
        ectsSum += DECLARATION_CATALOG[i].ects;
        dmSum += DECLARATION_CATALOG[i].dm;
      }
    }

    if (declarationFeedback) {
      html += declarationFeedback;
    }

    html += '<div class="sap-toolbar">';
    html += '  <button type="button" class="sap-btn" onclick="checkDeclarationRules()">✓ Έλεγχος</button>';
    html += '  <button type="button" class="sap-btn" onclick="openDeclarationRulesModal()">🔍 Κανόνες Δήλωσης</button>';
    html += '  <button type="button" class="sap-btn" onclick="saveCourseDeclaration()">💾 Αποθήκευση</button>';
    html += '  <button type="button" class="sap-btn-secondary" onclick="declarationStep=1; renderCourseDeclaration();">◂ Εισαγωγή</button>';
    html += '  <span style="margin-left:auto;"><strong>Επιλεγμένα Μαθήματα:</strong> ' + count + ' | <strong>ECTS:</strong> ' + formatGreekNumber(ectsSum, 2) + ' | <strong>ΔΜ:</strong> ' + formatGreekNumber(dmSum, 2) + '</span>';
    html += '</div>';

    html += '<table class="sap-table" style="margin-top:6px;">';
    html += '  <thead><tr><th style="width:45px;">Επιλ.</th><th>Κωδικός</th><th>Τίτλος Μαθήματος</th><th>Εξ.</th><th>Κατηγ.</th><th style="text-align:right;">ECTS</th><th style="text-align:right;">ΔΜ</th><th>Σημείωση</th></tr></thead>';
    html += '  <tbody>';
    for (var j = 0; j < DECLARATION_CATALOG.length; j++) {
      var m = DECLARATION_CATALOG[j];
      var disabledAttr = m.passed ? " disabled" : "";
      var checkedAttr = m.selected ? " checked" : "";
      var note = m.passed ? "Ολοκληρωμένο επιτυχώς" : (m.mandatory ? "⚠ Υποχρεωτικό" : "Επιλογής Κατεύθυνσης");

      html += '    <tr>';
      html += '      <td style="text-align:center;"><input type="checkbox"' + checkedAttr + disabledAttr + ' onchange="toggleDeclCourse(' + j + ', this.checked)"></td>';
      html += '      <td>' + escapeHtml(m.code) + '</td>';
      html += '      <td>' + escapeHtml(m.title) + '</td>';
      html += '      <td>' + m.sem + '</td>';
      html += '      <td>' + escapeHtml(m.cat) + '</td>';
      html += '      <td style="text-align:right;">' + formatGreekNumber(m.ects, 2) + '</td>';
      html += '      <td style="text-align:right;">' + formatGreekNumber(m.dm, 2) + '</td>';
      html += '      <td>' + escapeHtml(note) + '</td>';
      html += '    </tr>';
    }
    html += '  </tbody>';
    html += '</table>';
  }

  document.getElementById("contentArea").innerHTML = html;
}

function toggleDeclCourse(index, isChecked) {
  DECLARATION_CATALOG[index].selected = isChecked;
  declarationChanged = true;
  declarationFeedback = "";
  renderCourseDeclaration();
}

function evaluateDeclarationRules() {
  var count = 0, ectsSum = 0;
  for (var i = 0; i < DECLARATION_CATALOG.length; i++) {
    if (DECLARATION_CATALOG[i].selected) {
      count++;
      ectsSum += DECLARATION_CATALOG[i].ects;
    }
  }
  return {
    count: count,
    ectsSum: ectsSum,
    minOk: count >= 1,
    maxCoursesOk: count <= 8,
    maxEctsOk: ectsSum <= 42
  };
}

function checkDeclarationRules() {
  var r = evaluateDeclarationRules();
  if (r.minOk && r.maxCoursesOk && r.maxEctsOk) {
    declarationFeedback = '<div class="sap-ok-banner"><span class="sap-ok-icon">✓</span> <span>Επιτυχής έλεγχος κανόνων δήλωσης (' + r.count + ' μαθήματα, ' + formatGreekNumber(r.ectsSum, 2) + ' ECTS).</span></div>';
  } else {
    declarationFeedback = '<div class="sap-error-box"><strong>✖</strong> <span>Ανεπιτυχής έλεγχος κανόνων δήλωσης! Πατήστε «Κανόνες Δήλωσης» για λεπτομέρειες (όριο 42,00 ECTS / 8 μαθήματα).</span></div>';
  }
  renderCourseDeclaration();
}

function openDeclarationRulesModal() {
  var r = evaluateDeclarationRules();
  var html = '<table class="sap-table">';
  html += '<thead><tr><th>Ένδειξη</th><th>Κανόνας Δήλωσης Προγράμματος</th><th>Τρέχουσα Τιμή</th></tr></thead><tbody>';
  html += '<tr><td style="text-align:center;"><span class="' + (r.minOk ? "status-green-sq" : "status-red-circle") + '"></span></td><td>Τουλάχιστον 1 επιλεγμένο μάθημα</td><td>' + r.count + ' μαθήματα</td></tr>';
  html += '<tr><td style="text-align:center;"><span class="' + (r.maxCoursesOk ? "status-green-sq" : "status-red-circle") + '"></span></td><td>Μέγιστο πλήθος μαθημάτων: 8</td><td>' + r.count + ' / 8</td></tr>';
  html += '<tr><td style="text-align:center;"><span class="' + (r.maxEctsOk ? "status-green-sq" : "status-red-circle") + '"></span></td><td>Μέγιστο σύνολο ECTS εξαμήνου: 42,00</td><td>' + formatGreekNumber(r.ectsSum, 2) + ' / 42,00</td></tr>';
  html += '</tbody></table>';
  openSapModal("Κανόνες Δήλωσης Μαθημάτων (EU_CEID)", html);
}

function saveCourseDeclaration() {
  var r = evaluateDeclarationRules();
  if (!r.minOk || !r.maxCoursesOk || !r.maxEctsOk) {
    checkDeclarationRules();
    return;
  }
  // Όπως αναφέρει η σημείωση "Προσοχή!" στο §1.8 του εγχειριδίου:
  if (declarationChanged) {
    declarationChanged = false;
    declarationFeedback = '<div class="sap-ok-banner"><span class="sap-ok-icon">✓</span> <span>Επιτυχής Αποθήκευση δήλωσης μαθημάτων!</span></div>';
  } else {
    declarationFeedback = '<div class="sap-info-box">Επιτυχής έλεγχος κανόνων δήλωσης (δεν πραγματοποιήθηκαν αλλαγές από την προηγούμενη αποθήκευση).</div>';
  }
  renderCourseDeclaration();
}

// =========================================================
// ΟΘΟΝΗ 7: ΔΗΛΩΣΗ ΕΙΔΙΚΕΥΣΗΣ/ΚΑΤΕΥΘΥΝΣΗΣ (§1.6)
// =========================================================
function renderSpecialization() {
  var html = "";
  html += '<div class="sap-page-header">Δήλωση Ειδίκευσης / Κατεύθυνσης</div>';
  html += renderStudentSummaryHtml();

  if (specFeedback) html += specFeedback;

  html += '<div class="sap-toolbar">';
  html += '  <button type="button" class="sap-btn" onclick="checkSpecialization()">✓ Έλεγχος</button>';
  html += '  <button type="button" class="sap-btn" onclick="submitSpecialization()">Υποβολή ▸</button>';
  html += '</div>';

  html += '<div class="sap-panel" style="margin-top:6px;">';
  html += '  <label class="form-label">Επιλογή Ειδίκευσης/Κατεύθυνσης: </label>';
  html += '  <select id="specSelect" class="sap-select" onchange="specSelectedCode=this.value">';
  for (var i = 0; i < AVAILABLE_SPECIALIZATIONS.length; i++) {
    var sp = AVAILABLE_SPECIALIZATIONS[i];
    var sel = sp.code === specSelectedCode ? " selected" : "";
    html += '    <option value="' + sp.code + '"' + sel + '>' + escapeHtml(sp.code + " — " + sp.title) + '</option>';
  }
  html += '  </select>';
  html += '</div>';

  html += '<div class="sap-section-title">Τρέχουσα Δηλωμένη Ειδίκευση</div>';
  html += '<table class="sap-table">';
  html += '  <thead><tr><th>Κωδικός</th><th>Τίτλος</th><th>Ακαδ. Έτος</th><th>Περίοδος</th><th>Κατάσταση</th></tr></thead>';
  html += '  <tbody><tr><td>' + escapeHtml(STUDENT_SPECIALIZATION.code) + '</td><td>' + escapeHtml(STUDENT_SPECIALIZATION.title) + '</td><td>' + escapeHtml(STUDENT_SPECIALIZATION.year) + '</td><td>' + escapeHtml(STUDENT_SPECIALIZATION.session) + '</td><td>' + escapeHtml(STUDENT_SPECIALIZATION.status) + '</td></tr></tbody>';
  html += '</table>';

  document.getElementById("contentArea").innerHTML = html;
}

function checkSpecialization() {
  specFeedback = '<div class="sap-ok-banner"><span class="sap-ok-icon">✓</span> <span>Έλεγχος Επιτυχής! Ολοκληρώστε την δήλωση!</span></div>';
  renderSpecialization();
}

function submitSpecialization() {
  for (var i = 0; i < AVAILABLE_SPECIALIZATIONS.length; i++) {
    if (AVAILABLE_SPECIALIZATIONS[i].code === specSelectedCode) {
      STUDENT_SPECIALIZATION.code = AVAILABLE_SPECIALIZATIONS[i].code;
      STUDENT_SPECIALIZATION.title = AVAILABLE_SPECIALIZATIONS[i].title;
    }
  }
  specFeedback = '<div class="sap-ok-banner"><span class="sap-ok-icon">✓</span> <span>Η δήλωση ειδίκευσης (' + escapeHtml(STUDENT_SPECIALIZATION.code) + ') υποβλήθηκε επιτυχώς.</span></div>';
  renderSpecialization();
}

// =========================================================
// ΟΘΟΝΗ 8: ΑΙΤΗΣΗ ΕΙΔΙΚΗΣ ΕΓΚΡΙΣΗΣ (§1.7)
// =========================================================
function renderSpecialApproval() {
  var html = "";
  html += '<div class="sap-page-header">Αίτηση Ειδικής Έγκρισης (Μαθήματα άλλων Τμημάτων)</div>';
  html += '<div class="sap-panel">';
  html += '  <table class="form-grid">';
  html += '    <tr><td class="form-label">Τμήμα Προσφοράς:</td><td><select id="spDept" class="sap-select"><option>Τμήμα Ηλεκτρολόγων Μηχανικών (EU_ECE)</option><option>Τμήμα Μαθηματικών</option><option>Τμήμα Διοίκησης Επιχειρήσεων</option></select></td></tr>';
  html += '    <tr><td class="form-label">Μάθημα:</td><td><input id="spCourse" class="sap-input" style="width:280px;" placeholder="π.χ. ECE_410 - Ρομποτική"></td></tr>';
  html += '    <tr><td class="form-label">Εξάμηνο Αίτησης:</td><td><select id="spSem" class="sap-select"><option>7ο</option><option>5ο</option><option>3ο</option></select></td></tr>';
  html += '    <tr><td class="form-label">Σχόλια προς αξιολογητή:</td><td><input id="spComments" class="sap-input" style="width:280px;"></td></tr>';
  html += '    <tr><td></td><td><button type="button" class="sap-btn" onclick="createSpecialRequest()">Δημιουργία Αίτησης</button></td></tr>';
  html += '  </table>';
  html += '</div>';

  html += '<div class="sap-section-title">Υποβληθείσες Αιτήσεις Ειδικής Έγκρισης</div>';
  html += '<table class="sap-table">';
  html += '  <thead><tr><th>Κωδικός</th><th>Τμήμα</th><th>Μάθημα</th><th>Εξάμηνο</th><th>Ημερομηνία</th><th>Σχόλια</th><th>Κατάσταση</th></tr></thead>';
  html += '  <tbody>';
  for (var i = 0; i < SPECIAL_REQUESTS.length; i++) {
    var r = SPECIAL_REQUESTS[i];
    html += '    <tr><td>' + escapeHtml(r.id) + '</td><td>' + escapeHtml(r.dept) + '</td><td>' + escapeHtml(r.course) + '</td><td>' + escapeHtml(r.sem) + '</td><td>' + escapeHtml(r.date) + '</td><td>' + escapeHtml(r.comments) + '</td><td>' + escapeHtml(r.status) + '</td></tr>';
  }
  html += '  </tbody>';
  html += '</table>';
  document.getElementById("contentArea").innerHTML = html;
}

function createSpecialRequest() {
  var course = document.getElementById("spCourse").value.trim();
  if (!course) {
    alert("Συμπληρώστε τον τίτλο ή κωδικό του μαθήματος.");
    return;
  }
  SPECIAL_REQUESTS.unshift({
    id: "SP-2026-0" + (SPECIAL_REQUESTS.length + 2),
    dept: document.getElementById("spDept").value,
    course: course,
    sem: document.getElementById("spSem").value,
    date: "27.11.2026",
    status: "Αρχική",
    comments: document.getElementById("spComments").value.trim() || "-"
  });
  renderSpecialApproval();
}

// =========================================================
// ΟΘΟΝΗ 9: ΕΛΕΓΧΟΣ ΑΠΟΚΤΗΣΗΣ ΤΙΤΛΟΥ ΣΠΟΥΔΩΝ (§1.10)
// =========================================================
function renderDegreeAudit() {
  var html = "";
  html += '<div class="sap-page-header">Έλεγχος Απόκτησης Τίτλου Σπουδών</div>';
  html += renderStudentSummaryHtml();

  if (degreeAuditStep === 1) {
    html += '<div class="sap-panel">';
    html += '  <table class="form-grid">';
    html += '    <tr>';
    html += '      <td class="form-label">Πρόγραμμα Σπουδών:</td>';
    html += '      <td><select class="sap-select" style="width:260px;"><option>' + escapeHtml(STUDENT_INFO.programCode) + '</option></select></td>';
    html += '      <td><button type="button" class="sap-btn" onclick="degreeAuditStep=2; renderDegreeAudit();">Συνέχεια ▸</button></td>';
    html += '    </tr>';
    html += '  </table>';
    html += '</div>';
  } else {
    html += '<div class="sap-toolbar">';
    html += '  <button type="button" class="sap-btn-secondary" onclick="degreeAuditStep=1; renderDegreeAudit();">◂ Αλλαγή Προγράμματος</button>';
    html += '  <span style="margin-left:10px;"><span class="status-green-sq"></span> Πληρούται &nbsp;&nbsp; <span class="status-red-circle"></span> Δεν πληρούται</span>';
    html += '</div>';

    var selectedReq = DEGREE_REQUIREMENTS[0];
    for (var i = 0; i < DEGREE_REQUIREMENTS.length; i++) {
      if (DEGREE_REQUIREMENTS[i].id === selectedRequirementId) {
        selectedReq = DEGREE_REQUIREMENTS[i];
        break;
      }
    }

    html += '<div class="split-view">';
    // Αριστερό πλαίσιο: λίστα απαιτήσεων πτυχίου
    html += '  <div class="split-left">';
    html += '    <div class="sap-section-title" style="margin-top:0;">Απαιτήσεις Προγράμματος Σπουδών</div>';
    html += '    <table class="sap-table">';
    html += '      <thead><tr><th style="width:36px;">Ένδ.</th><th>Απαίτηση / Κανόνας</th></tr></thead>';
    html += '      <tbody>';
    for (var j = 0; j < DEGREE_REQUIREMENTS.length; j++) {
      var req = DEGREE_REQUIREMENTS[j];
      var selCls = req.id === selectedReq.id ? " selected-row" : "";
      var dot = req.met ? '<span class="status-green-sq" title="Πληρούται"></span>' : '<span class="status-red-circle" title="Δεν πληρούται"></span>';
      html += '        <tr class="req-row' + selCls + '" onclick="selectedRequirementId=\'' + req.id + '\'; renderDegreeAudit();">';
      html += '          <td style="text-align:center;">' + dot + '</td>';
      html += '          <td>' + escapeHtml(req.name) + '</td>';
      html += '        </tr>';
    }
    html += '      </tbody>';
    html += '    </table>';
    html += '  </div>';

    // Δεξιό πλαίσιο: αναλυτικά μαθήματα της επιλεγμένης απαίτησης
    html += '  <div class="split-right">';
    html += '    <div class="sap-section-title" style="margin-top:0;">Αναλυτικός Έλεγχος: ' + escapeHtml(selectedReq.name) + '</div>';
    html += '    <div class="sap-info-box" style="margin-top:0; border-top:none;">' + escapeHtml(selectedReq.summary) + '</div>';
    html += '    <table class="sap-table">';
    html += '      <thead><tr><th>Κωδικός</th><th>Μάθημα</th><th>Προσπ.</th><th>ECTS</th><th>ΔΜ</th><th>Ημ/νία Αξιολ.</th><th>Βαθμός</th><th>Αναγν.</th></tr></thead>';
    html += '      <tbody>';
    if (selectedReq.courses.length === 0) {
      html += '        <tr><td colspan="8" style="text-align:center; padding:10px; color:#555;">Δεν υπάρχουν ακόμη καταχωρημένα μαθήματα/εργασίες για αυτή την απαίτηση.</td></tr>';
    } else {
      for (var k = 0; k < selectedReq.courses.length; k++) {
        var mc = selectedReq.courses[k];
        html += '        <tr><td>' + escapeHtml(mc.code) + '</td><td>' + escapeHtml(mc.title) + '</td><td style="text-align:center;">' + mc.attempts + '</td><td style="text-align:right;">' + escapeHtml(mc.ects) + '</td><td style="text-align:right;">' + escapeHtml(mc.dm) + '</td><td>' + escapeHtml(mc.date) + '</td><td>' + escapeHtml(mc.grade) + '</td><td>' + escapeHtml(mc.rec) + '</td></tr>';
      }
    }
    html += '      </tbody>';
    html += '    </table>';
    html += '  </div>';
    html += '</div>';
  }

  document.getElementById("contentArea").innerHTML = html;
}

// =========================================================
// ΟΘΟΝΗ 10: ΑΙΤΗΣΗ ΑΠΟΦΟΙΤΗΣΗΣ (§1.11)
// =========================================================
function renderGraduationApp() {
  var html = "";
  html += '<div class="sap-page-header">Αίτηση Αποφοίτησης</div>';
  html += renderStudentSummaryHtml();

  html += '<div class="sap-toolbar">';
  html += '  <button type="button" class="sap-btn" onclick="alert(\'Η δημιουργία αίτησης αποφοίτησης δεν είναι δυνατή: Δεν έχετε συμπληρώσει το απαιτούμενο 10ο εξάμηνο φοίτησης.\')">Δημιουργία Αίτησης Αποφοίτησης</button>';
  html += '  <button type="button" class="sap-btn-secondary" onclick="alert(\'Δεν υπάρχει ενεργή αίτηση αποφοίτησης προς απόσυρση.\')">Απόσυρση Αίτησης Αποφοίτησης</button>';
  html += '</div>';

  html += '<table class="sap-table" style="margin-top:6px;">';
  html += '  <thead><tr><th>Πρόγραμμα Σπουδών</th><th>Εξάμηνο Φοίτησης</th><th>Απαιτούμενο Εξάμηνο</th><th>Κατάσταση Αίτησης</th></tr></thead>';
  html += '  <tbody><tr><td>' + escapeHtml(STUDENT_INFO.programCode) + '</td><td>7ο</td><td>10ο</td><td>Μη διαθέσιμη</td></tr></tbody>';
  html += '</table>';

  html += '<div class="sap-warn-box" style="margin-top:8px;"><strong>Σημείωση (§1.11):</strong> Η δημιουργία αίτησης αποφοίτησης δεν είναι δυνατή για φοιτητές που δεν έχουν συμπληρώσει το απαιτούμενο εξάμηνο φοίτησης που ορίζει το πρόγραμμα σπουδών ή δεν έχουν επανεγγραφή στην τρέχουσα περίοδο.</div>';
  document.getElementById("contentArea").innerHTML = html;
}

// =========================================================
// ΟΘΟΝΗ 11: ΕΜΦΑΝΙΣΗ ΕΛΕΓΧΩΝ (§1.3 & §1.12)
// =========================================================
function renderShowChecks() {
  var html = "";
  html += '<div class="sap-page-header">Εμφάνιση Ελέγχων</div>';
  html += renderStudentSummaryHtml();

  html += '<div class="sap-panel">';
  html += '  <table class="form-grid">';
  html += '    <tr>';
  html += '      <td class="form-label">Πρόγραμμα Σπουδών:</td>';
  html += '      <td><select id="checkProgSelect" class="sap-select" style="width:230px;"><option>' + escapeHtml(STUDENT_INFO.programCode) + '</option></select></td>';
  html += '      <td class="form-label" style="padding-left:16px;">Τύπος Ελέγχου:</td>';
  html += '      <td>';
  html += '        <select id="checkTypeSelect" class="sap-select" style="width:190px;">';
  html += '          <option value="admission"' + (checksViewMode === "admission" ? " selected" : "") + '>Αίτηση Εισαγωγής</option>';
  html += '          <option value="graduation"' + (checksViewMode === "graduation" ? " selected" : "") + '>Έλεγχος Αποφοίτησης</option>';
  html += '        </select>';
  html += '      </td>';
  html += '      <td><button type="button" class="sap-btn" onclick="runShowChecks()">Συνέχεια ▸</button></td>';
  html += '    </tr>';
  html += '  </table>';
  html += '</div>';

  if (checksViewMode === "admission") {
    html += '<div class="sap-section-title">Έλεγχος Κανόνων Εισαγωγής (Δικαιολογητικά)</div>';
    html += '<table class="sap-table">';
    html += '  <thead><tr><th style="width:45px;">Ένδ.</th><th>Απαραίτητο Δικαιολογητικό / Κανόνας</th><th>Ημερομηνία</th><th>Παρατήρηση Γραμματείας</th></tr></thead>';
    html += '  <tbody>';
    for (var i = 0; i < ADMISSION_CHECKS.length; i++) {
      var ch = ADMISSION_CHECKS[i];
      var icon = ch.met ? '<span class="status-green-sq" title="Πληρούται"></span>' : '<span class="status-red-circle" title="Εκκρεμεί"></span>';
      html += '    <tr><td style="text-align:center;">' + icon + '</td><td>' + escapeHtml(ch.rule) + '</td><td>' + escapeHtml(ch.date) + '</td><td>' + escapeHtml(ch.note) + '</td></tr>';
    }
    html += '  </tbody>';
    html += '</table>';
  } else if (checksViewMode === "graduation") {
    html += '<div class="sap-error-box" style="margin-top:10px;"><strong>!</strong> <span>Δεν υπάρχει αίτηση αποφοίτησης για το επιλεγμένο Πρόγραμμα Σπουδών. Ο έλεγχος αποφοίτησης εμφανίζεται μόνο εφόσον έχει δημιουργηθεί αίτηση αποφοίτησης (§1.12).</span></div>';
  }

  document.getElementById("contentArea").innerHTML = html;
}

function runShowChecks() {
  var sel = document.getElementById("checkTypeSelect");
  checksViewMode = sel ? sel.value : "admission";
  renderShowChecks();
}

// =========================================================
// ΟΘΟΝΗ 13: ΩΡΟΛΟΓΙΟ ΠΡΟΓΡΑΜΜΑ (Δεν υπάρχει στο PDF εγχειρίδιο)
// =========================================================
function renderTimetable() {
  var html = "";
  html += '<div class="sap-page-header">Ωρολόγιο Πρόγραμμα — Χειμερινό Εξάμηνο 2026-27</div>';
  html += '<div class="sap-warn-box"><strong>Ενημέρωση:</strong> Η υπηρεσία «Ωρολόγιο Πρόγραμμα» προστέθηκε μεταγενέστερα στο μενού και δεν περιλαμβάνεται στο εγχειρίδιο χρήσης PDF (2013).</div>';

  html += '<table class="sap-table" style="margin-top:8px;">';
  html += '  <thead><tr><th>Ημέρα</th><th>Ώρα</th><th>Κωδικός</th><th>Μάθημα</th><th>Αίθουσα</th><th>Τύπος</th></tr></thead>';
  html += '  <tbody>';
  for (var i = 0; i < TIMETABLE_DATA.length; i++) {
    var t = TIMETABLE_DATA[i];
    html += '    <tr><td><strong>' + escapeHtml(t.day) + '</strong></td><td>' + escapeHtml(t.time) + '</td><td>' + escapeHtml(t.code) + '</td><td>' + escapeHtml(t.title) + '</td><td>' + escapeHtml(t.room) + '</td><td>' + escapeHtml(t.type) + '</td></tr>';
  }
  html += '  </tbody>';
  html += '</table>';
  document.getElementById("contentArea").innerHTML = html;
}

// =========================================================
// ΟΘΟΝΗ 14: ΑΙΤΗΣΗ ΠΙΣΤΟΠΟΙΗΤΙΚΩΝ (§1.13)
// =========================================================
function renderCertificates() {
  var html = "";
  html += '<div class="sap-page-header">Αίτηση Πιστοποιητικών</div>';
  html += renderStudentSummaryHtml();

  if (certFeedback) {
    html += '<div class="sap-ok-banner"><span class="sap-ok-icon">✓</span> <span>' + escapeHtml(certFeedback) + '</span></div>';
  }

  html += '<div class="sub-tabs">';
  html += '  <button type="button" class="sub-tab-btn' + (certActiveTab === "create" ? " active" : "") + '" onclick="certActiveTab=\'create\'; certFeedback=\'\'; renderCertificates();">Δημιουργία Αίτησης</button>';
  html += '  <button type="button" class="sub-tab-btn' + (certActiveTab === "list" ? " active" : "") + '" onclick="certActiveTab=\'list\'; renderCertificates();">Λίστα Αιτήσεων (' + CERTIFICATES_LIST.length + ')</button>';
  html += '</div>';

  html += '<div class="sub-tab-body">';
  if (certActiveTab === "create") {
    html += '<table class="form-grid">';
    html += '  <tr><td class="form-label">Πρόγραμμα Σπουδών:</td><td><select class="sap-select" style="width:260px;"><option>' + escapeHtml(STUDENT_INFO.programCode) + '</option></select></td></tr>';
    html += '  <tr><td class="form-label">Τύπος Πιστοποιητικού:</td><td><select id="certType" class="sap-select" style="width:260px;"><option>Βεβαίωση Σπουδών</option><option>Αναλυτική Βαθμολογία</option><option>Πιστοποιητικό Στρατολογικής Χρήσης</option><option>Βεβαίωση Φοίτησης (Αγγλικά)</option></select></td></tr>';
    html += '  <tr><td class="form-label">Λόγος Χορήγησης:</td><td><select id="certReason" class="sap-select" style="width:260px;"><option>Φοιτητικό Πάσο / Μεταφορές</option><option>Εφορία</option><option>Εργασία / Πρακτική Άσκηση</option><option>Στρατολογία</option><option>Άλλος</option></select></td></tr>';
    html += '  <tr><td class="form-label">Επιλογή Αναλυτικής:</td><td><input type="checkbox" id="certWithAnalyt" onchange="document.getElementById(\'certAnalytType\').disabled=!this.checked"> Συνδυασμός με αναλυτική βαθμολογία</td></tr>';
    html += '  <tr><td class="form-label">Τύπος Αναλυτικής:</td><td><select id="certAnalytType" class="sap-select" style="width:260px;" disabled><option>Με όλες τις προσπάθειες</option><option>Μόνο προβιβάσιμοι βαθμοί</option></select></td></tr>';
    html += '  <tr><td></td><td style="padding-top:8px;"><button type="button" class="sap-btn" onclick="submitCertificateRequest()">Υποβολή Αίτησης</button></td></tr>';
    html += '</table>';
  } else {
    html += '<table class="sap-table">';
    html += '  <thead><tr><th>Κωδικός</th><th>Τύπος Πιστοποιητικού</th><th>Λόγος Χορήγησης</th><th>Αναλυτική</th><th>Ημερομηνία</th><th>Κατάσταση</th></tr></thead>';
    html += '  <tbody>';
    for (var i = 0; i < CERTIFICATES_LIST.length; i++) {
      var item = CERTIFICATES_LIST[i];
      var stColor = "#1A1A1A";
      if (item.status === "Ολοκληρωμένο" || item.status === "Παραδόθηκε") stColor = "#1F6E26";
      if (item.status === "Αναμονή") stColor = "#8C5B0B";
      if (item.status === "Δεν εμφανίστηκε") stColor = "#A52715";
      html += '    <tr>';
      html += '      <td>' + escapeHtml(item.id) + '</td>';
      html += '      <td>' + escapeHtml(item.type) + '</td>';
      html += '      <td>' + escapeHtml(item.reason) + '</td>';
      html += '      <td>' + escapeHtml(item.analytical) + '</td>';
      html += '      <td>' + escapeHtml(item.date) + '</td>';
      html += '      <td style="font-weight:bold; color:' + stColor + ';">' + escapeHtml(item.status) + '</td>';
      html += '    </tr>';
    }
    html += '  </tbody>';
    html += '</table>';
  }
  html += '</div>';

  document.getElementById("contentArea").innerHTML = html;
}

function submitCertificateRequest() {
  if (!confirm("Επιβεβαίωση υποβολής αίτησης πιστοποιητικού; (Επιλέξτε OK / Ναι για ολοκλήρωση)")) {
    return;
  }
  var withAn = document.getElementById("certWithAnalyt").checked;
  CERTIFICATES_LIST.unshift({
    id: "CERT-2026-" + (120 + CERTIFICATES_LIST.length),
    type: document.getElementById("certType").value,
    reason: document.getElementById("certReason").value,
    analytical: withAn ? document.getElementById("certAnalytType").value : "Όχι",
    date: "27.11.2026",
    status: "Αναμονή"
  });
  certFeedback = "Η αίτηση πιστοποιητικού δημιουργήθηκε με κατάσταση «Αναμονή».";
  certActiveTab = "list";
  renderCertificates();
}

// =========================================================
// ΟΘΟΝΗ 15: ΔΡΑΣΤΗΡΙΟΤΗΤΕΣ (§1.15 - με φίλτρα)
// =========================================================
function renderActivities() {
  var html = "";
  html += '<div class="sap-page-header">Δηλωμένες Δραστηριότητες (Εργαστήρια / Ασκήσεις)</div>';
  html += '<table class="sap-table" style="margin-top:6px;">';
  html += '  <thead>';
  html += '    <tr>';
  html += '      <th><span class="filter-icon">▼</span>Κωδικός</th>';
  html += '      <th><span class="filter-icon">▼</span>Περιγραφή</th>';
  html += '      <th>Ημ/νία Δήλωσης</th>';
  html += '      <th><span class="filter-icon">▼</span>Μάθημα</th>';
  html += '      <th>Έτος / Περίοδος</th>';
  html += '      <th><span class="filter-icon">▼</span>Δωμάτιο</th>';
  html += '      <th>Εκπαιδευτής</th>';
  html += '      <th>Προγραμματισμός</th>';
  html += '      <th>Ημέρες</th>';
  html += '    </tr>';
  html += '    <tr class="filter-row">';
  html += '      <td><input class="sap-filter-input" value="' + escapeHtml(activitiesFilters.code) + '" oninput="activitiesFilters.code=this.value; renderActivitiesBody();"></td>';
  html += '      <td><input class="sap-filter-input" value="' + escapeHtml(activitiesFilters.desc) + '" oninput="activitiesFilters.desc=this.value; renderActivitiesBody();"></td>';
  html += '      <td></td>';
  html += '      <td><input class="sap-filter-input" value="' + escapeHtml(activitiesFilters.course) + '" oninput="activitiesFilters.course=this.value; renderActivitiesBody();"></td>';
  html += '      <td></td>';
  html += '      <td><input class="sap-filter-input" value="' + escapeHtml(activitiesFilters.room) + '" oninput="activitiesFilters.room=this.value; renderActivitiesBody();"></td>';
  html += '      <td></td><td></td><td></td>';
  html += '    </tr>';
  html += '  </thead>';
  html += '  <tbody id="activitiesBody"></tbody>';
  html += '</table>';

  document.getElementById("contentArea").innerHTML = html;
  renderActivitiesBody();
}

function renderActivitiesBody() {
  var tbody = document.getElementById("activitiesBody");
  if (!tbody) return;
  var html = "";
  var found = 0;

  for (var i = 0; i < ACTIVITIES_DATA.length; i++) {
    var a = ACTIVITIES_DATA[i];
    if (activitiesFilters.code && a.code.toLowerCase().indexOf(activitiesFilters.code.toLowerCase()) === -1) continue;
    if (activitiesFilters.desc && a.desc.toLowerCase().indexOf(activitiesFilters.desc.toLowerCase()) === -1) continue;
    if (activitiesFilters.course && a.course.toLowerCase().indexOf(activitiesFilters.course.toLowerCase()) === -1) continue;
    if (activitiesFilters.room && a.room.toLowerCase().indexOf(activitiesFilters.room.toLowerCase()) === -1) continue;
    found++;
    html += '<tr><td>' + escapeHtml(a.code) + '</td><td>' + escapeHtml(a.desc) + '</td><td>' + escapeHtml(a.regDate) + '</td><td>' + escapeHtml(a.course) + '</td><td>' + escapeHtml(a.year + " " + a.period) + '</td><td>' + escapeHtml(a.room) + '</td><td>' + escapeHtml(a.instructor) + '</td><td>' + escapeHtml(a.schedule) + '</td><td style="text-align:right;">' + escapeHtml(a.days) + '</td></tr>';
  }
  if (found === 0) {
    html = '<tr><td colspan="9" style="text-align:center; padding:8px;">Δεν βρέθηκαν δραστηριότητες.</td></tr>';
  }
  tbody.innerHTML = html;
}

// =========================================================
// ΟΘΟΝΗ 16: ΥΠΟΤΡΟΦΙΕΣ (§1.14)
// =========================================================
function renderScholarships() {
  var html = "";
  html += '<div class="sap-page-header">Υποτροφίες</div>';
  html += '<table class="sap-table" style="margin-top:6px;">';
  html += '  <thead><tr><th>Έτος</th><th>Φορέας Παροχής</th><th>Τύπος Υποτροφίας</th><th>Κατάσταση</th><th>Κατάταξη</th><th>Βαθμός</th><th>Παροχή</th></tr></thead>';
  html += '  <tbody>';
  for (var i = 0; i < SCHOLARSHIPS_DATA.length; i++) {
    var sc = SCHOLARSHIPS_DATA[i];
    var sel = i === selectedScholarshipIdx ? " selected-row" : "";
    html += '    <tr class="' + sel + '" style="cursor:pointer;" onclick="selectedScholarshipIdx=' + i + '; renderScholarships();">';
    html += '      <td>' + escapeHtml(sc.year) + '</td><td>' + escapeHtml(sc.provider) + '</td><td>' + escapeHtml(sc.type) + '</td><td>' + escapeHtml(sc.status) + '</td><td>' + escapeHtml(sc.rank) + '</td><td>' + escapeHtml(sc.grade) + '</td><td>' + escapeHtml(sc.award) + '</td>';
    html += '    </tr>';
  }
  html += '  </tbody>';
  html += '</table>';

  if (SCHOLARSHIPS_DATA[selectedScholarshipIdx]) {
    html += '<div class="sap-info-box" style="margin-top:10px;"><strong>Επιπλέον Πληροφορίες Υποτροφίας:</strong> ' + escapeHtml(SCHOLARSHIPS_DATA[selectedScholarshipIdx].details) + '</div>';
  }
  document.getElementById("contentArea").innerHTML = html;
}

// =========================================================
// ΟΘΟΝΗ 17: ΓΡΑΦΕΙΟ ΑΡΩΓΗΣ (Δεν υπάρχει στο PDF εγχειρίδιο)
// =========================================================
function renderHelpdesk() {
  var html = "";
  html += '<div class="sap-page-header">Γραφείο Αρωγής Φοιτητών (Helpdesk)</div>';
  html += '<div class="sap-warn-box"><strong>Ενημέρωση:</strong> Η υπηρεσία «Γραφείο Αρωγής» υπάρχει στο μενού του portal αλλά δεν αναφέρεται στον Πίνακα Περιεχομένων του παλαιού εγχειριδίου PDF.</div>';

  html += '<div class="sap-panel">';
  html += '  <table class="form-grid">';
  html += '    <tr><td class="form-label">Κατηγορία:</td><td><select id="hdCat" class="sap-select"><option>Δήλωση Μαθημάτων</option><option>Βαθμολογία / Ακαδημαϊκό Έργο</option><option>Πιστοποιητικά</option><option>Τεχνικό Πρόβλημα Πύλης</option></select></td></tr>';
  html += '    <tr><td class="form-label">Θέμα:</td><td><input id="hdSubject" class="sap-input" style="width:300px;"></td></tr>';
  html += '    <tr><td class="form-label">Περιγραφή:</td><td><textarea id="hdDesc" class="sap-textarea" rows="3" style="width:300px;"></textarea></td></tr>';
  html += '    <tr><td></td><td><button type="button" class="sap-btn" onclick="submitHelpdeskTicket()">Υποβολή Αιτήματος</button></td></tr>';
  html += '  </table>';
  html += '</div>';

  html += '<div class="sap-section-title">Ιστορικό Αιτημάτων Αρωγής</div>';
  html += '<table class="sap-table">';
  html += '  <thead><tr><th>Κωδικός</th><th>Ημερομηνία</th><th>Κατηγορία</th><th>Θέμα</th><th>Κατάσταση</th></tr></thead>';
  html += '  <tbody>';
  for (var i = 0; i < HELPDESK_TICKETS.length; i++) {
    var tk = HELPDESK_TICKETS[i];
    html += '    <tr><td>' + escapeHtml(tk.id) + '</td><td>' + escapeHtml(tk.date) + '</td><td>' + escapeHtml(tk.category) + '</td><td>' + escapeHtml(tk.subject) + '</td><td>' + escapeHtml(tk.status) + '</td></tr>';
  }
  html += '  </tbody>';
  html += '</table>';
  document.getElementById("contentArea").innerHTML = html;
}

function submitHelpdeskTicket() {
  var subj = document.getElementById("hdSubject").value.trim();
  if (!subj) {
    alert("Παρακαλώ συμπληρώστε το θέμα του αιτήματος.");
    return;
  }
  HELPDESK_TICKETS.unshift({
    id: "HD-2026-" + (420 + HELPDESK_TICKETS.length),
    date: "27.11.2026",
    category: document.getElementById("hdCat").value,
    subject: subj,
    status: "Υποβλήθηκε"
  });
  renderHelpdesk();
}

// =========================================================
// SAP MODAL (Για Προσπάθειες Μαθημάτων & Κανόνες)
// =========================================================
function openSapModal(title, bodyHtml) {
  document.getElementById("sapModalTitle").textContent = title;
  document.getElementById("sapModalBody").innerHTML = bodyHtml;
  document.getElementById("sapModal").style.display = "flex";
}

function closeSapModal() {
  document.getElementById("sapModal").style.display = "none";
}

// =========================================================
// ΒΟΗΘΗΤΙΚΟ ΕΡΓΑΛΕΙΟ ΠΑΡΑΤΗΡΗΣΗΣ HCI (Κάτω Δεξιά)
// =========================================================
function toggleHciWidget() {
  hciPanelOpen = !hciPanelOpen;
  document.getElementById("hciPanel").style.display = hciPanelOpen ? "block" : "none";
  document.getElementById("hciArrow").textContent = hciPanelOpen ? "▾" : "▴";
  updateHciPanel();
}

function updateHciPanel() {
  var sec = Math.floor((Date.now() - hciStartTime) / 1000);
  var elTime = document.getElementById("hciElapsed");
  var elClicks = document.getElementById("hciClicks");
  var elFails = document.getElementById("hciCaptchaFails");
  if (elTime) elTime.textContent = sec + "s";
  if (elClicks) elClicks.textContent = String(hciClicks);
  if (elFails) elFails.textContent = String(hciCaptchaFails);
}

function resetHciStats() {
  hciClicks = 0;
  hciCaptchaFails = 0;
  hciStartTime = Date.now();
  updateHciPanel();
}

// --- Αρχικοποίηση κατά το φόρτωμα της σελίδας ---
window.onload = function () {
  document.getElementById("welcomeUser").textContent = STUDENT_INFO.fullNameHeader;
  showPage("manual", true);

  // Καταμέτρηση κλικ για τη μέτρηση HCI (εξαιρούνται τα κλικ μέσα στο ίδιο το HCI widget)
  document.addEventListener("click", function (e) {
    var widget = document.getElementById("hciWidget");
    if (widget && widget.contains(e.target)) {
      return;
    }
    hciClicks++;
    updateHciPanel();

    // Κλείσιμο dropdowns αν γίνει κλικ εκτός
    if (!e.target.closest(".util-dropdown-wrap")) {
      closeDropdowns();
    }
  });

  // Χρονόμετρο HCI κάθε 1 δευτερόλεπτο
  setInterval(updateHciPanel, 1000);
};
