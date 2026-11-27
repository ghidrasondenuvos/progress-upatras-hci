// Εργαλείο καταγραφής ευχρηστίας (HCI Φάση 1 - progress.upatras.gr)
// Απλή vanilla JavaScript ώστε να τρέχει offline μέσω file://

// Τα 5 σενάρια της Φάσης 1
var TASKS = [
  {
    id: "T1",
    name: "Πρόσβαση στο Ακαδημαϊκό Έργο (CAPTCHA + πρόσφατοι βαθμοί)",
    optimalClicks: "3",
    optimalLabel: "3 κλικ",
    tip: "Για το T1 μπορείτε να σημειώσετε και τον επιμέρους χρόνο CAPTCHA."
  },
  {
    id: "T2",
    name: "Έλεγχος αναλυτικών προσπαθειών μαθήματος",
    optimalClicks: "1",
    optimalLabel: "1 κλικ",
    tip: "Αναζητείται το ιστορικό προσπαθειών/εξεταστικών ενός συγκεκριμένου μαθήματος."
  },
  {
    id: "T3",
    name: "Εύρεση ECTS, ΔΜ, Κατεύθυνσης και Μ.Ο. (Δείκτες Απόδοσης)",
    optimalClicks: "0",
    optimalLabel: "0 κλικ / scroll",
    tip: "Ο φοιτητής χρειάζεται μόνο scroll στην οθόνη Ακαδημαϊκού Έργου (Δείκτες Απόδοσης)."
  },
  {
    id: "T4",
    name: "Φιλτράρισμα, συντελεστής βαρύτητας & Export",
    optimalClicks: "2-3",
    optimalLabel: "2-3 κλικ",
    tip: "Έλεγχος φίλτρων στον πίνακα μαθημάτων, στήλης συντελεστή βαρύτητας και εξαγωγής."
  },
  {
    id: "T5",
    name: "Έλεγχος Απόκτησης Τίτλου Σπουδών (κανόνες πτυχίου)",
    optimalClicks: "3",
    optimalLabel: "3 κλικ",
    tip: "Πλοήγηση στον έλεγχο προϋποθέσεων πτυχίου / Απόκτηση Τίτλου Σπουδών."
  }
];

// Κλειδιά για το localStorage
var STORAGE_TRIALS = "hci_progress_trials_v1";
var STORAGE_NOTES = "hci_progress_thinkaloud_v1";
var STORAGE_PARTICIPANTS = "hci_progress_participants_v1";

// Δεδομένα εφαρμογής στη μνήμη
var trials = [];
var thinkAloudNotes = [];
var participantsMap = {};

// Κατάσταση χρονομέτρου
var isRunning = false;
var elapsedMs = 0;
var startTimestamp = 0;
var timerInterval = null;
var captchaTimeSec = null;

// Κατάσταση μετρητών τρέχουσας προσπάθειας
var counts = {
  clicks: 0,
  navErrors: 0,
  captchaErrors: 0,
  otherErrors: 0,
  hints: 0
};

// Βοηθητική: βρίσκει αντικείμενο task από το id του (T1..T5)
function getTaskById(taskId) {
  for (var i = 0; i < TASKS.length; i++) {
    if (TASKS[i].id === taskId) {
      return TASKS[i];
    }
  }
  return TASKS[0];
}

// Βοηθητική: μετατρέπει δευτερόλεπτα σε μορφή mm:ss
function formatMMSS(totalSeconds) {
  var wholeSec = Math.floor(totalSeconds);
  var mins = Math.floor(wholeSec / 60);
  var secs = wholeSec % 60;
  var minStr = mins < 10 ? "0" + mins : String(mins);
  var secStr = secs < 10 ? "0" + secs : String(secs);
  return minStr + ":" + secStr;
}

// Βοηθητική: ασφαλές κείμενο για εμφάνιση σε HTML
function escapeHtml(text) {
  if (text === null || text === undefined) {
    return "";
  }
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// Βοηθητική: μορφοποίηση τιμής για CSV
function escapeCsv(value) {
  if (value === null || value === undefined) {
    return "";
  }
  var str = String(value);
  if (str.indexOf(",") !== -1 || str.indexOf('"') !== -1 || str.indexOf("\n") !== -1 || str.indexOf("\r") !== -1) {
    str = '"' + str.replace(/"/g, '""') + '"';
  }
  return str;
}

// Φόρτωση από localStorage
function loadFromStorage() {
  try {
    var savedTrials = localStorage.getItem(STORAGE_TRIALS);
    if (savedTrials) {
      trials = JSON.parse(savedTrials);
    }
    var savedNotes = localStorage.getItem(STORAGE_NOTES);
    if (savedNotes) {
      thinkAloudNotes = JSON.parse(savedNotes);
    }
    var savedParticipants = localStorage.getItem(STORAGE_PARTICIPANTS);
    if (savedParticipants) {
      participantsMap = JSON.parse(savedParticipants);
    }
  } catch (err) {
    // Αν το localStorage δεν είναι διαθέσιμο, συνεχίζουμε κανονικά στη μνήμη
  }
}

// Αποθήκευση στο localStorage
function saveToStorage() {
  try {
    localStorage.setItem(STORAGE_TRIALS, JSON.stringify(trials));
    localStorage.setItem(STORAGE_NOTES, JSON.stringify(thinkAloudNotes));
    localStorage.setItem(STORAGE_PARTICIPANTS, JSON.stringify(participantsMap));
  } catch (err) {
    // Αγνοούμε αν ο browser μπλοκάρει το storage σε file://
  }
}

// --- Στοιχεία Συμμετέχοντα & Task ---

function loadParticipantFields() {
  var pid = document.getElementById("participantId").value;
  var info = participantsMap[pid];
  if (info) {
    document.getElementById("department").value = info.department || "";
    document.getElementById("semester").value = info.semester || "";
    document.getElementById("experience").value = info.experience || "Μέτριος";
  } else {
    document.getElementById("department").value = "";
    document.getElementById("semester").value = "";
    document.getElementById("experience").value = "Μέτριος";
  }
  updateStampPreview();
}

function saveParticipantFields() {
  var pid = document.getElementById("participantId").value;
  participantsMap[pid] = {
    department: document.getElementById("department").value.trim(),
    semester: document.getElementById("semester").value.trim(),
    experience: document.getElementById("experience").value
  };
  saveToStorage();
}

function updateTaskInfo() {
  var taskId = document.getElementById("taskSelect").value;
  var task = getTaskById(taskId);
  var infoBox = document.getElementById("taskInfoBox");
  infoBox.innerHTML = "<strong>Optimal:</strong> " + escapeHtml(task.optimalLabel) + " • " + escapeHtml(task.tip);
  updateStampPreview();
}

// --- Χρονόμετρο ---

function getCurrentElapsedMs() {
  if (isRunning) {
    return elapsedMs + (Date.now() - startTimestamp);
  }
  return elapsedMs;
}

function getCurrentElapsedSec() {
  var ms = getCurrentElapsedMs();
  return Math.round(ms / 100) / 10;
}

function updateTimerDisplay() {
  var sec = getCurrentElapsedSec();
  document.getElementById("timerDisplay").textContent = formatMMSS(sec);
  document.getElementById("timerSecondsDisplay").textContent = "(" + sec.toFixed(1) + " δευτ.)";
  updateStampPreview();
}

function updateTimerBadge(state) {
  var badge = document.getElementById("timerStatusBadge");
  badge.className = "status-badge";
  if (state === "running") {
    badge.className += " badge-running";
    badge.textContent = "Σε εξέλιξη";
  } else if (state === "paused") {
    badge.className += " badge-paused";
    badge.textContent = "Σε παύση";
  } else {
    badge.className += " badge-idle";
    badge.textContent = "Έτοιμο";
  }
}

function startTimer() {
  if (isRunning) {
    return;
  }
  isRunning = true;
  startTimestamp = Date.now();
  updateTimerBadge("running");
  timerInterval = setInterval(updateTimerDisplay, 100);
}

function pauseTimer() {
  if (!isRunning) {
    return;
  }
  elapsedMs = getCurrentElapsedMs();
  isRunning = false;
  clearInterval(timerInterval);
  timerInterval = null;
  updateTimerBadge("paused");
  updateTimerDisplay();
}

function resetTimer() {
  clearInterval(timerInterval);
  timerInterval = null;
  isRunning = false;
  elapsedMs = 0;
  startTimestamp = 0;
  captchaTimeSec = null;
  updateCaptchaDisplay();
  updateTimerBadge("idle");
  updateTimerDisplay();
}

function markCaptchaTime() {
  captchaTimeSec = getCurrentElapsedSec();
  updateCaptchaDisplay();
}

function clearCaptchaTime() {
  captchaTimeSec = null;
  updateCaptchaDisplay();
}

function updateCaptchaDisplay() {
  var el = document.getElementById("captchaDisplay");
  if (captchaTimeSec === null) {
    el.textContent = "CAPTCHA: —";
  } else {
    el.textContent = "CAPTCHA: " + captchaTimeSec.toFixed(1) + " sec (" + formatMMSS(captchaTimeSec) + ")";
  }
}

// Ενημερώνει την προεπισκόπηση tag στο panel Think-Aloud
function updateStampPreview() {
  var pid = document.getElementById("participantId").value;
  var tid = document.getElementById("taskSelect").value;
  var sec = getCurrentElapsedSec();
  document.getElementById("taStampPreview").textContent = pid + " • " + tid + " • " + formatMMSS(sec);
}

// --- Μετρητές ---

function changeCounter(key, delta) {
  var nextVal = counts[key] + delta;
  if (nextVal < 0) {
    nextVal = 0;
  }
  counts[key] = nextVal;
  renderCounters();
}

function renderCounters() {
  document.getElementById("countClicks").textContent = counts.clicks;
  document.getElementById("countNavErrors").textContent = counts.navErrors;
  document.getElementById("countCaptchaErrors").textContent = counts.captchaErrors;
  document.getElementById("countOtherErrors").textContent = counts.otherErrors;
  document.getElementById("countHints").textContent = counts.hints;
}

function resetCurrentForm() {
  resetTimer();
  counts.clicks = 0;
  counts.navErrors = 0;
  counts.captchaErrors = 0;
  counts.otherErrors = 0;
  counts.hints = 0;
  renderCounters();
  document.getElementById("trialNotes").value = "";

  // Επαναφορά ραδιοκουμπιού στο "Επιτυχία (1)"
  var radios = document.getElementsByName("outcomeScore");
  for (var i = 0; i < radios.length; i++) {
    radios[i].checked = (radios[i].value === "1");
  }
}

function getSelectedOutcome() {
  var radios = document.getElementsByName("outcomeScore");
  for (var i = 0; i < radios.length; i++) {
    if (radios[i].checked) {
      return parseFloat(radios[i].value);
    }
  }
  return 1;
}

// --- Αποθήκευση Προσπάθειας ---

function saveTrial() {
  // Αν τρέχει ακόμα το χρονόμετρο, το σταματάμε
  if (isRunning) {
    pauseTimer();
  }

  var timeSec = getCurrentElapsedSec();
  if (timeSec === 0 && counts.clicks === 0) {
    var ok = confirm("Το χρονόμετρο και τα κλικ είναι στο 0. Θέλετε σίγουρα να αποθηκεύσετε αυτή την προσπάθεια;");
    if (!ok) {
      return;
    }
  }

  saveParticipantFields();

  var pid = document.getElementById("participantId").value;
  var taskId = document.getElementById("taskSelect").value;
  var taskObj = getTaskById(taskId);
  var outcomeScore = getSelectedOutcome();
  var notesText = document.getElementById("trialNotes").value.trim();

  var trial = {
    participant_id: pid,
    task_id: taskObj.id,
    task_name: taskObj.name,
    optimal_clicks: taskObj.optimalClicks,
    actual_clicks: counts.clicks,
    time_sec: timeSec,
    captcha_time_sec: captchaTimeSec === null ? "" : captchaTimeSec,
    nav_errors: counts.navErrors,
    captcha_errors: counts.captchaErrors,
    other_errors: counts.otherErrors,
    hints: counts.hints,
    outcome_score: outcomeScore,
    notes: notesText
  };

  trials.push(trial);
  saveToStorage();
  renderTrialsTable();
  renderSummary();
  resetCurrentForm();

  // Σύντομο μήνυμα επιβεβαίωσης
  var msgEl = document.getElementById("saveMessage");
  msgEl.textContent = "Αποθηκεύτηκε (" + pid + " - " + taskObj.id + ")!";
  setTimeout(function () {
    msgEl.textContent = "";
  }, 3000);
}

// --- Think-Aloud Σημειώσεις ---

function addThinkAloudNote() {
  var quoteInput = document.getElementById("taQuote");
  var screenInput = document.getElementById("taScreen");
  var noteInput = document.getElementById("taObserverNote");
  var issueInput = document.getElementById("taIssueId");

  var quoteText = quoteInput.value.trim();
  var observerText = noteInput.value.trim();

  if (quoteText === "" && observerText === "") {
    alert("Γράψτε πρώτα μια δήλωση φοιτητή ή παρατήρηση ερευνητή.");
    quoteInput.focus();
    return;
  }

  var noteObj = {
    participant_id: document.getElementById("participantId").value,
    task_id: document.getElementById("taskSelect").value,
    timestamp_sec: getCurrentElapsedSec(),
    screen_or_action: screenInput.value.trim(),
    user_quote: quoteText,
    observer_note: observerText,
    related_issue_id: issueInput.value.trim()
  };

  thinkAloudNotes.push(noteObj);
  saveToStorage();
  renderThinkAloudList();

  // Καθαρισμός πεδίων για γρήγορη επόμενη καταχώρηση
  quoteInput.value = "";
  noteInput.value = "";
  issueInput.value = "";
  quoteInput.focus();
}

function renderThinkAloudList() {
  var container = document.getElementById("thinkAloudList");
  document.getElementById("taCount").textContent = thinkAloudNotes.length;

  if (thinkAloudNotes.length === 0) {
    container.innerHTML = '<div class="empty-note">Δεν έχουν προστεθεί σημειώσεις Think-Aloud ακόμα.</div>';
    return;
  }

  // Εμφάνιση με τις πιο πρόσφατες πάνω-πάνω για ευκολία του παρατηρητή
  var html = "";
  for (var i = thinkAloudNotes.length - 1; i >= 0; i--) {
    var item = thinkAloudNotes[i];
    var timeLabel = formatMMSS(item.timestamp_sec) + " (" + Number(item.timestamp_sec).toFixed(1) + "s)";

    html += '<div class="ta-item">';
    html += '  <div class="ta-item-head">';
    html += '    <span class="ta-badge">[' + escapeHtml(timeLabel) + '] ' + escapeHtml(item.participant_id) + ' • ' + escapeHtml(item.task_id) + '</span>';
    html += '    <button type="button" class="ta-delete-btn" data-note-index="' + i + '" title="Διαγραφή σημείωσης">&times;</button>';
    html += '  </div>';

    if (item.user_quote) {
      html += '  <div class="ta-quote-text">«' + escapeHtml(item.user_quote) + '»</div>';
    }

    var metaParts = [];
    if (item.screen_or_action) {
      metaParts.push("Οθόνη: " + escapeHtml(item.screen_or_action));
    }
    if (item.observer_note) {
      metaParts.push("Παρατήρηση: " + escapeHtml(item.observer_note));
    }
    if (item.related_issue_id) {
      metaParts.push("Issue: " + escapeHtml(item.related_issue_id));
    }
    if (metaParts.length > 0) {
      html += '  <div class="ta-meta-line">' + metaParts.join(" | ") + '</div>';
    }

    html += '</div>';
  }

  container.innerHTML = html;
}

// --- Πίνακας Καταγεγραμμένων Προσπαθειών ---

function formatOutcomeBadge(score) {
  if (score === 1) {
    return '<span class="outcome-pill pill-success">Επιτυχία (1)</span>';
  }
  if (score === 0.5) {
    return '<span class="outcome-pill pill-partial">Με βοήθεια (0.5)</span>';
  }
  return '<span class="outcome-pill pill-fail">Αποτυχία (0)</span>';
}

function renderTrialsTable() {
  var tbody = document.getElementById("trialsTableBody");
  document.getElementById("trialsCountBadge").textContent = trials.length;

  if (trials.length === 0) {
    tbody.innerHTML = '<tr><td colspan="13" class="empty-cell">Δεν έχουν καταγραφεί προσπάθειες ακόμα.</td></tr>';
    return;
  }

  var html = "";
  for (var i = 0; i < trials.length; i++) {
    var t = trials[i];
    var captchaStr = (t.captcha_time_sec === "" || t.captcha_time_sec === null || t.captcha_time_sec === undefined)
      ? "—"
      : Number(t.captcha_time_sec).toFixed(1);

    html += "<tr>";
    html += '  <td class="num-cell">' + (i + 1) + "</td>";
    html += "  <td><strong>" + escapeHtml(t.participant_id) + "</strong></td>";
    html += "  <td><strong>" + escapeHtml(t.task_id) + "</strong></td>";
    html += '  <td class="num-cell">' + Number(t.time_sec).toFixed(1) + "</td>";
    html += '  <td class="num-cell">' + captchaStr + "</td>";
    html += '  <td class="num-cell">' + t.actual_clicks + " <small>(" + escapeHtml(t.optimal_clicks) + ")</small></td>";
    html += '  <td class="num-cell">' + t.nav_errors + "</td>";
    html += '  <td class="num-cell">' + t.captcha_errors + "</td>";
    html += '  <td class="num-cell">' + t.other_errors + "</td>";
    html += '  <td class="num-cell">' + t.hints + "</td>";
    html += "  <td>" + formatOutcomeBadge(Number(t.outcome_score)) + "</td>";
    html += "  <td>" + escapeHtml(t.notes || "—") + "</td>";
    html += '  <td><button type="button" class="btn btn-small btn-danger-outline" data-trial-index="' + i + '">Διαγραφή</button></td>';
    html += "</tr>";
  }

  tbody.innerHTML = html;
}

// --- Υπολογισμός Συνοπτικών Στατιστικών με απλά loops ---

function renderSummary() {
  var total = trials.length;
  document.getElementById("statTotalTrials").textContent = total;

  if (total === 0) {
    document.getElementById("statOutcomeBreakdown").textContent = "Πλήρεις: 0 • Με βοήθεια: 0 • Αποτυχίες: 0";
    document.getElementById("statCompletionRate").textContent = "—";
    document.getElementById("statAvgTime").textContent = "—";
    document.getElementById("statAvgClicks").textContent = "—";
    document.getElementById("statAvgErrors").textContent = "—";
  } else {
    var sumTime = 0;
    var sumClicks = 0;
    var sumErrors = 0;
    var sumOutcome = 0;
    var countFull = 0;
    var countPartial = 0;
    var countFail = 0;

    for (var i = 0; i < trials.length; i++) {
      var t = trials[i];
      sumTime += Number(t.time_sec);
      sumClicks += Number(t.actual_clicks);
      sumErrors += Number(t.nav_errors) + Number(t.captcha_errors) + Number(t.other_errors);

      var sc = Number(t.outcome_score);
      sumOutcome += sc;
      if (sc === 1) {
        countFull++;
      } else if (sc === 0.5) {
        countPartial++;
      } else {
        countFail++;
      }
    }

    var completionPct = (sumOutcome / total) * 100;
    var avgTime = sumTime / total;
    var avgClicks = sumClicks / total;
    var avgErrors = sumErrors / total;

    document.getElementById("statOutcomeBreakdown").textContent =
      "Πλήρεις: " + countFull + " • Με βοήθεια: " + countPartial + " • Αποτυχίες: " + countFail;
    document.getElementById("statCompletionRate").textContent = completionPct.toFixed(1) + "%";
    document.getElementById("statAvgTime").textContent = avgTime.toFixed(1);
    document.getElementById("statAvgClicks").textContent = avgClicks.toFixed(2);
    document.getElementById("statAvgErrors").textContent = avgErrors.toFixed(2);
  }

  // Υπολογισμός ανά Task (T1..T5)
  var tbody = document.getElementById("perTaskSummaryBody");
  var rowsHtml = "";

  for (var k = 0; k < TASKS.length; k++) {
    var task = TASKS[k];
    var n = 0;
    var tTime = 0;
    var tClicks = 0;
    var tErrors = 0;
    var tHints = 0;
    var tOutcome = 0;

    for (var j = 0; j < trials.length; j++) {
      if (trials[j].task_id === task.id) {
        n++;
        tTime += Number(trials[j].time_sec);
        tClicks += Number(trials[j].actual_clicks);
        tErrors += Number(trials[j].nav_errors) + Number(trials[j].captcha_errors) + Number(trials[j].other_errors);
        tHints += Number(trials[j].hints);
        tOutcome += Number(trials[j].outcome_score);
      }
    }

    rowsHtml += "<tr>";
    rowsHtml += "  <td><strong>" + escapeHtml(task.id) + "</strong>: " + escapeHtml(task.name) + "</td>";
    rowsHtml += '  <td class="num-cell">' + escapeHtml(task.optimalLabel) + "</td>";
    rowsHtml += '  <td class="num-cell">' + n + "</td>";

    if (n === 0) {
      rowsHtml += '  <td class="num-cell">—</td>';
      rowsHtml += '  <td class="num-cell">—</td>';
      rowsHtml += '  <td class="num-cell">—</td>';
      rowsHtml += '  <td class="num-cell">—</td>';
      rowsHtml += '  <td class="num-cell">—</td>';
    } else {
      rowsHtml += '  <td class="num-cell">' + ((tOutcome / n) * 100).toFixed(1) + "%</td>";
      rowsHtml += '  <td class="num-cell">' + (tTime / n).toFixed(1) + "</td>";
      rowsHtml += '  <td class="num-cell">' + (tClicks / n).toFixed(2) + "</td>";
      rowsHtml += '  <td class="num-cell">' + (tErrors / n).toFixed(2) + "</td>";
      rowsHtml += '  <td class="num-cell">' + (tHints / n).toFixed(2) + "</td>";
    }

    rowsHtml += "</tr>";
  }

  tbody.innerHTML = rowsHtml;
}

// --- Εξαγωγή CSV (με UTF-8 BOM για σωστά ελληνικά στο Excel) ---

function downloadCsvFile(filename, csvContent) {
  var bom = "\uFEFF";
  var blob = new Blob([bom + csvContent], { type: "text/csv;charset=utf-8;" });
  var url = URL.createObjectURL(blob);
  var link = document.createElement("a");
  link.setAttribute("href", url);
  link.setAttribute("download", filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

function exportQuantitativeCsv() {
  if (trials.length === 0) {
    alert("Δεν υπάρχουν καταγεγραμμένες προσπάθειες για εξαγωγή ακόμα.");
    return;
  }

  var header = [
    "participant_id",
    "task_id",
    "task_name",
    "optimal_clicks",
    "actual_clicks",
    "time_sec",
    "captcha_time_sec",
    "nav_errors",
    "captcha_errors",
    "other_errors",
    "hints",
    "outcome_score",
    "notes"
  ];

  var lines = [header.join(",")];

  for (var i = 0; i < trials.length; i++) {
    var t = trials[i];
    var row = [
      escapeCsv(t.participant_id),
      escapeCsv(t.task_id),
      escapeCsv(t.task_name),
      escapeCsv(t.optimal_clicks),
      escapeCsv(t.actual_clicks),
      escapeCsv(t.time_sec),
      escapeCsv(t.captcha_time_sec),
      escapeCsv(t.nav_errors),
      escapeCsv(t.captcha_errors),
      escapeCsv(t.other_errors),
      escapeCsv(t.hints),
      escapeCsv(t.outcome_score),
      escapeCsv(t.notes)
    ];
    lines.push(row.join(","));
  }

  downloadCsvFile("quantitative_log.csv", lines.join("\r\n"));
}

function exportThinkAloudCsv() {
  if (thinkAloudNotes.length === 0) {
    alert("Δεν υπάρχουν σημειώσεις Think-Aloud για εξαγωγή ακόμα.");
    return;
  }

  var header = [
    "participant_id",
    "task_id",
    "timestamp_sec",
    "screen_or_action",
    "user_quote",
    "observer_note",
    "related_issue_id"
  ];

  var lines = [header.join(",")];

  for (var i = 0; i < thinkAloudNotes.length; i++) {
    var n = thinkAloudNotes[i];
    var row = [
      escapeCsv(n.participant_id),
      escapeCsv(n.task_id),
      escapeCsv(n.timestamp_sec),
      escapeCsv(n.screen_or_action),
      escapeCsv(n.user_quote),
      escapeCsv(n.observer_note),
      escapeCsv(n.related_issue_id)
    ];
    lines.push(row.join(","));
  }

  downloadCsvFile("think_aloud_log.csv", lines.join("\r\n"));
}

// --- Σύνδεση Events και Αρχικοποίηση ---

function setupEvents() {
  // Συμμετέχων & Task
  document.getElementById("participantId").addEventListener("change", loadParticipantFields);
  document.getElementById("department").addEventListener("input", saveParticipantFields);
  document.getElementById("semester").addEventListener("input", saveParticipantFields);
  document.getElementById("experience").addEventListener("change", saveParticipantFields);
  document.getElementById("taskSelect").addEventListener("change", updateTaskInfo);

  // Χρονόμετρο
  document.getElementById("btnStart").addEventListener("click", startTimer);
  document.getElementById("btnPause").addEventListener("click", pauseTimer);
  document.getElementById("btnResetTimer").addEventListener("click", resetTimer);
  document.getElementById("btnMarkCaptcha").addEventListener("click", markCaptchaTime);
  document.getElementById("btnClearCaptcha").addEventListener("click", clearCaptchaTime);

  // Μετρητές (+1 και -1 undo)
  document.getElementById("btnAddClick").addEventListener("click", function () { changeCounter("clicks", 1); });
  document.getElementById("btnUndoClick").addEventListener("click", function () { changeCounter("clicks", -1); });

  document.getElementById("btnAddNavError").addEventListener("click", function () { changeCounter("navErrors", 1); });
  document.getElementById("btnUndoNavError").addEventListener("click", function () { changeCounter("navErrors", -1); });

  document.getElementById("btnAddCaptchaError").addEventListener("click", function () { changeCounter("captchaErrors", 1); });
  document.getElementById("btnUndoCaptchaError").addEventListener("click", function () { changeCounter("captchaErrors", -1); });

  document.getElementById("btnAddOtherError").addEventListener("click", function () { changeCounter("otherErrors", 1); });
  document.getElementById("btnUndoOtherError").addEventListener("click", function () { changeCounter("otherErrors", -1); });

  document.getElementById("btnAddHint").addEventListener("click", function () { changeCounter("hints", 1); });
  document.getElementById("btnUndoHint").addEventListener("click", function () { changeCounter("hints", -1); });

  // Αποθήκευση & Επαναφορά
  document.getElementById("btnSaveTrial").addEventListener("click", saveTrial);
  document.getElementById("btnResetCounters").addEventListener("click", function () {
    if (confirm("Επαναφορά χρονομέτρου και μετρητών της τρέχουσας προσπάθειας;")) {
      resetCurrentForm();
    }
  });

  // Think-Aloud
  document.getElementById("btnAddNote").addEventListener("click", addThinkAloudNote);

  // Με Enter μέσα στα πεδία Think-Aloud προσθέτουμε αμέσως τη σημείωση
  var taInputs = ["taQuote", "taScreen", "taObserverNote", "taIssueId"];
  for (var i = 0; i < taInputs.length; i++) {
    document.getElementById(taInputs[i]).addEventListener("keydown", function (e) {
      if (e.key === "Enter") {
        e.preventDefault();
        addThinkAloudNote();
      }
    });
  }

  document.getElementById("btnClearNotes").addEventListener("click", function () {
    if (thinkAloudNotes.length === 0) {
      return;
    }
    if (confirm("Θέλετε σίγουρα να διαγράψετε όλες τις σημειώσεις Think-Aloud;")) {
      thinkAloudNotes = [];
      saveToStorage();
      renderThinkAloudList();
    }
  });

  // Διαγραφή μεμονωμένης σημείωσης Think-Aloud
  document.getElementById("thinkAloudList").addEventListener("click", function (e) {
    var idx = e.target.getAttribute("data-note-index");
    if (idx !== null) {
      thinkAloudNotes.splice(parseInt(idx, 10), 1);
      saveToStorage();
      renderThinkAloudList();
    }
  });

  // Διαγραφή μεμονωμένης γραμμής από τον πίνακα προσπαθειών
  document.getElementById("trialsTableBody").addEventListener("click", function (e) {
    var idx = e.target.getAttribute("data-trial-index");
    if (idx !== null) {
      if (confirm("Διαγραφή αυτής της προσπάθειας;")) {
        trials.splice(parseInt(idx, 10), 1);
        saveToStorage();
        renderTrialsTable();
        renderSummary();
      }
    }
  });

  // Διαγραφή όλων των προσπαθειών
  document.getElementById("btnClearAllTrials").addEventListener("click", function () {
    if (trials.length === 0) {
      return;
    }
    if (confirm("Θέλετε σίγουρα να διαγράψετε ΟΛΕΣ τις καταγεγραμμένες προσπάθειες;")) {
      trials = [];
      saveToStorage();
      renderTrialsTable();
      renderSummary();
    }
  });

  // Εξαγωγή CSV
  document.getElementById("btnExportQuant").addEventListener("click", exportQuantitativeCsv);
  document.getElementById("btnExportThinkAloud").addEventListener("click", exportThinkAloudCsv);
}

// Εκκίνηση όταν φορτώσει η σελίδα
document.addEventListener("DOMContentLoaded", function () {
  loadFromStorage();
  setupEvents();
  loadParticipantFields();
  updateTaskInfo();
  renderCounters();
  updateTimerDisplay();
  updateCaptchaDisplay();
  renderThinkAloudList();
  renderTrialsTable();
  renderSummary();
});
