// Δεδομένα εφαρμογής - 100% φανταστικά στοιχεία φοιτητή (χωρίς πραγματικά προσωπικά δεδομένα)

var STUDENT_INFO = {
  am: "1094512",
  firstName: "ΝΙΚΟΛΑΟΣ",
  lastName: "ΠΑΠΑΔΟΠΟΥΛΟΣ",
  fullNameHeader: "ΝΙΚΟΛΑΟΣ ΠΑΠΑΔΟΠΟΥΛΟΣ",
  summaryName: "ΝΙΚΟΛΑΟΣ, ΠΑΠΑΔΟΠΟΥΛΟΣ; 09(EU_CEID); ΓΕΩΡΓΙΟΣ; 14.05.2003; Άρρεν",
  statusLine: "Ενεργός Φοιτητής(EU_CEID); EU_CEID Π3 Εισακτέοι 2023",
  programCode: "EU_CEID Π3 Εισακτέοι 2023",
  department: "Τμήμα Μηχανικών Η/Υ και Πληροφορικής (CEID)",
  fatherName: "ΓΕΩΡΓΙΟΣ",
  birthDate: "14.05.2003",
  gender: "Άρρεν",
  semester: 7,
  academicYear: "2026-27",
  academicSession: "Χειμερινό Εξάμηνο",
  uniEmail: "up1094512@ac.upatras.gr",
  address: {
    street: "Κορίνθου 142",
    zip: "26223",
    city: "Πάτρα",
    country: "Ελλάδα",
    phone: "2610-000142",
    personalEmail: "nikos.papadopoulos.demo@example.gr"
  },
  tempAddress: {
    street: "Πανεπιστημιούπολη Ρίου, Κτίριο Β",
    zip: "26504",
    city: "Ρίο, Πάτρα",
    phone: "2610-000999"
  },
  mobile: "6900000142",
  fax: "-"
};

// Τα 17 στοιχεία του αριστερού μενού με την ακριβή σειρά του progress.upatras.gr
var MENU_ITEMS = [
  { id: "manual", title: "Εγχειρίδιο Χρήσης", inManual: true },
  { id: "structure", title: "Ακαδημαϊκή Δομή", inManual: true },
  { id: "studentCard", title: "Καρτέλα Φοιτητή", inManual: true },
  { id: "reregistration", title: "Επανεγγραφή σε Εξάμηνο", inManual: true },
  { id: "admissionList", title: "Λίστα Αιτήσεων Εισαγωγής", inManual: true },
  { id: "courseDeclaration", title: "Δήλωση Μαθημάτων", inManual: true },
  { id: "specialization", title: "Δήλωση Ειδίκευσης/Κατεύθυνσης", inManual: true },
  { id: "specialApproval", title: "Αίτηση Ειδικής Έγκρισης", inManual: true },
  { id: "degreeAudit", title: "Έλεγχος Απόκτησης Τίτλου Σπουδών", inManual: true },
  { id: "graduationApp", title: "Αίτηση Αποφοίτησης", inManual: true },
  { id: "showChecks", title: "Εμφάνιση Ελέγχων", inManual: true },
  { id: "academicWork", title: "Ακαδημαϊκό Έργο", inManual: true },
  { id: "timetable", title: "Ωρολόγιο Πρόγραμμα", inManual: false },
  { id: "certificates", title: "Αίτηση Πιστοποιητικών", inManual: true },
  { id: "activities", title: "Δραστηριότητες", inManual: true },
  { id: "scholarships", title: "Υποτροφίες", inManual: true },
  { id: "helpdesk", title: "Γραφείο Αρωγής", inManual: false }
];

// Τα 18 φανταστικά μαθήματα CEID για το Ακαδημαϊκό Έργο
// Σύνολα: Earned ΔΜ = 42,00 | Att. ΔΜ = 82,00 | Earned ECTS = 51,00 | Att. ECTS = 100,00 | Σταθμ. Μ.Ο. = 7,63
var STUDENT_COURSES = [
  {
    semester: "7",
    category: "ΥΠΚΕ",
    code: "CEID_25EX598",
    title: "ΑΛΛΗΛΕΠΙΔΡΑΣΗ ΑΝΘΡΩΠΟΥ-ΥΠΟΛΟΓΙΣΤΗ",
    grade: "",
    numericGrade: null,
    year: "2026-27",
    session: "Χειμερινό Εξάμηνο",
    apprStatus: "",
    bkgStatus: "Εγγεγραμμένος",
    earnedCredits: 0,
    attmCredits: 5,
    earnedGreek: 0,
    attGreek: 4,
    weighting: 1.5,
    instructor: "Α. Νικολόπουλος (Φαντ.)",
    attempts: [
      { period: "Εξέταση Χειμερινού 2026-27", date: "-", grade: "-", status: "Ενεργή Δήλωση" }
    ]
  },
  {
    semester: "7",
    category: "ΥΠΟ",
    code: "CEID_25Y401",
    title: "ΠΡΟΓΡΑΜΜΑΤΙΣΜΟΣ ΣΥΣΤΗΜΑΤΩΝ",
    grade: "",
    numericGrade: null,
    year: "2026-27",
    session: "Χειμερινό Εξάμηνο",
    apprStatus: "",
    bkgStatus: "Εγγεγραμμένος",
    earnedCredits: 0,
    attmCredits: 5,
    earnedGreek: 0,
    attGreek: 4,
    weighting: 1.5,
    instructor: "Κ. Γεωργίου (Φαντ.)",
    attempts: [
      { period: "Εξέταση Χειμερινού 2026-27", date: "-", grade: "-", status: "Ενεργή Δήλωση" }
    ]
  },
  {
    semester: "7",
    category: "ΥΠΚΕ",
    code: "CEID_NE4157",
    title: "ΔΙΚΤΥΑ ΔΗΜΟΣ ΧΡΗΣΗΣ & ΔΙΑΣΥΝΔΕΣΗ ΔΙΚΤΥΩΝ",
    grade: "",
    numericGrade: null,
    year: "2026-27",
    session: "Χειμερινό Εξάμηνο",
    apprStatus: "",
    bkgStatus: "Εγγεγραμμένος",
    earnedCredits: 0,
    attmCredits: 5,
    earnedGreek: 0,
    attGreek: 4,
    weighting: 1.5,
    instructor: "Ε. Κωνσταντίνου (Φαντ.)",
    attempts: [
      { period: "Εξέταση Χειμερινού 2026-27", date: "-", grade: "-", status: "Ενεργή Δήλωση" }
    ]
  },
  {
    semester: "7",
    category: "ΥΠΚΕ",
    code: "CEID_NE584",
    title: "e-ΕΠΙΧΕΙΡΕΙΝ",
    grade: "",
    numericGrade: null,
    year: "2026-27",
    session: "Χειμερινό Εξάμηνο",
    apprStatus: "",
    bkgStatus: "Εγγεγραμμένος",
    earnedCredits: 0,
    attmCredits: 5,
    earnedGreek: 0,
    attGreek: 4,
    weighting: 1.5,
    instructor: "Π. Δημητρίου (Φαντ.)",
    attempts: [
      { period: "Εξέταση Χειμερινού 2026-27", date: "-", grade: "-", status: "Ενεργή Δήλωση" }
    ]
  },
  {
    semester: "5",
    category: "ΥΠΟ",
    code: "CEID_24Y334",
    title: "ΒΑΣΕΙΣ ΔΕΔΟΜΕΝΩΝ",
    grade: "",
    numericGrade: null,
    year: "2026-27",
    session: "Χειμερινό Εξάμηνο",
    apprStatus: "",
    bkgStatus: "Εγγεγραμμένος",
    earnedCredits: 0,
    attmCredits: 6,
    earnedGreek: 0,
    attGreek: 5,
    weighting: 2.0,
    instructor: "Μ. Αντωνίου (Φαντ.)",
    attempts: [
      { period: "Εξέταση Χειμερινού 2026-27", date: "-", grade: "-", status: "Ενεργή Δήλωση" }
    ]
  },
  {
    semester: "5",
    category: "ΥΠΟ",
    code: "CEID_24Y351",
    title: "ΤΕΧΝΗΤΗ ΝΟΗΜΟΣΥΝΗ",
    grade: "",
    numericGrade: null,
    year: "2026-27",
    session: "Χειμερινό Εξάμηνο",
    apprStatus: "",
    bkgStatus: "Εγγεγραμμένος",
    earnedCredits: 0,
    attmCredits: 6,
    earnedGreek: 0,
    attGreek: 5,
    weighting: 2.0,
    instructor: "Ι. Νικολάου (Φαντ.)",
    attempts: [
      { period: "Εξέταση Χειμερινού 2026-27", date: "-", grade: "-", status: "Ενεργή Δήλωση" }
    ]
  },
  {
    semester: "6",
    category: "ΥΠΟ",
    code: "CEID_24Y332",
    title: "ΤΕΧΝΟΛΟΓΙΑ ΛΟΓΙΣΜΙΚΟΥ",
    grade: "8,5",
    numericGrade: 8.5,
    year: "2025-26",
    session: "Εαρινό Εξάμηνο",
    apprStatus: "Τελικό",
    bkgStatus: "Ολοκληρωμένο με Επιτυχία",
    earnedCredits: 6,
    attmCredits: 6,
    earnedGreek: 5,
    attGreek: 5,
    weighting: 2.0,
    instructor: "Α. Οικονόμου (Φαντ.)",
    attempts: [
      { period: "Εξέταση Εξαμήνου (Ιούνιος 2026)", date: "18.06.2026", grade: "8,5", status: "Επιτυχία" }
    ]
  },
  {
    semester: "6",
    category: "ΥΠΟ",
    code: "CEID_24Y338",
    title: "ΠΡΟΓΡ/ΣΜΟΣ & ΣΥΣΤ/ΤΑ ΣΤΟΝ ΠΑΓΚΟΣΜΙΟ ΙΣΤΟ",
    grade: "6,5",
    numericGrade: 6.5,
    year: "2025-26",
    session: "Εαρινό Εξάμηνο",
    apprStatus: "Τελικό (Επαναληπτικές)",
    bkgStatus: "Ολοκληρωμένο με Επιτυχία",
    earnedCredits: 6,
    attmCredits: 6,
    earnedGreek: 5,
    attGreek: 5,
    weighting: 2.0,
    instructor: "Σ. Παυλίδης (Φαντ.)",
    attempts: [
      { period: "Εξέταση Εξαμήνου (Ιούνιος 2026)", date: "22.06.2026", grade: "4,0", status: "Αποτυχία" },
      { period: "Επαναληπτική Σεπτεμβρίου 2026", date: "14.09.2026", grade: "6,5", status: "Επιτυχία" }
    ]
  },
  {
    semester: "6",
    category: "ΥΠΟ",
    code: "CEID_24Y340",
    title: "ΔΙΚΤΥΑ ΥΠΟΛΟΓΙΣΤΩΝ",
    grade: "NS",
    numericGrade: null,
    year: "2025-26",
    session: "Εαρινό Εξάμηνο",
    apprStatus: "Τελικό (Επαναληπτικές)",
    bkgStatus: "Ολοκληρώθηκε Ανεπιτυχώς",
    earnedCredits: 0,
    attmCredits: 6,
    earnedGreek: 0,
    attGreek: 5,
    weighting: 2.0,
    instructor: "Δ. Χρήστου (Φαντ.)",
    attempts: [
      { period: "Εξέταση Εξαμήνου (Ιούνιος 2026)", date: "15.06.2026", grade: "NS", status: "Μη Προσέλευση" },
      { period: "Επαναληπτική Σεπτεμβρίου 2026", date: "11.09.2026", grade: "NS", status: "Μη Προσέλευση" }
    ]
  },
  {
    semester: "4",
    category: "ΥΠΟ",
    code: "CEID_23Y206",
    title: "ΑΡΧΕΣ ΓΛΩΣΣΩΝ ΠΡΟΓΡΑΜΜΑΤΙΣΜΟΥ ΚΑΙ ΜΕΤΑΦΡ",
    grade: "3,5",
    numericGrade: 3.5,
    year: "2025-26",
    session: "Εαρινό Εξάμηνο",
    apprStatus: "Τελικό (Επαναληπτικές)",
    bkgStatus: "Ολοκληρώθηκε Ανεπιτυχώς",
    earnedCredits: 0,
    attmCredits: 6,
    earnedGreek: 0,
    attGreek: 5,
    weighting: 2.0,
    instructor: "Θ. Βασιλείου (Φαντ.)",
    attempts: [
      { period: "Εξέταση Εξαμήνου (Ιούνιος 2026)", date: "25.06.2026", grade: "2,0", status: "Αποτυχία" },
      { period: "Επαναληπτική Σεπτεμβρίου 2026", date: "17.09.2026", grade: "3,5", status: "Αποτυχία" }
    ]
  },
  {
    semester: "4",
    category: "ΥΠΟ",
    code: "CEID_23Y208",
    title: "ΑΝΑΛΟΓΙΚΑ ΚΑΙ ΨΗΦΙΑΚΑ ΗΛΕΚΤΡΟΝΙΚΑ",
    grade: "7,0",
    numericGrade: 7.0,
    year: "2025-26",
    session: "Εαρινό Εξάμηνο",
    apprStatus: "Τελικό",
    bkgStatus: "Ολοκληρωμένο με Επιτυχία",
    earnedCredits: 4,
    attmCredits: 4,
    earnedGreek: 3,
    attGreek: 3,
    weighting: 1.0,
    instructor: "Λ. Σταύρου (Φαντ.)",
    attempts: [
      { period: "Εξέταση Εξαμήνου (Ιούνιος 2026)", date: "12.06.2026", grade: "7,0", status: "Επιτυχία" }
    ]
  },
  {
    semester: "5",
    category: "ΥΠΟ",
    code: "CEID_24Y330",
    title: "ΛΕΙΤΟΥΡΓΙΚΑ ΣΥΣΤΗΜΑΤΑ",
    grade: "7,5",
    numericGrade: 7.5,
    year: "2025-26",
    session: "Χειμερινό Εξάμηνο",
    apprStatus: "Τελικό",
    bkgStatus: "Ολοκληρωμένο με Επιτυχία",
    earnedCredits: 6,
    attmCredits: 6,
    earnedGreek: 5,
    attGreek: 5,
    weighting: 2.0,
    instructor: "Γ. Μιχαηλίδης (Φαντ.)",
    attempts: [
      { period: "Εξέταση Εξαμήνου (Φεβρουάριος 2026)", date: "04.02.2026", grade: "7,5", status: "Επιτυχία" }
    ]
  },
  {
    semester: "5",
    category: "ΥΠΟ",
    code: "CEID_24Y381",
    title: "ΨΗΦΙΑΚΗ ΕΠΕΞΕΡΓΑΣΙΑ ΣΗΜΑΤΩΝ",
    grade: "2,5",
    numericGrade: 2.5,
    year: "2025-26",
    session: "Χειμερινό Εξάμηνο",
    apprStatus: "Τελικό (Επαναληπτικές)",
    bkgStatus: "Ολοκληρώθηκε Ανεπιτυχώς",
    earnedCredits: 0,
    attmCredits: 5,
    earnedGreek: 0,
    attGreek: 4,
    weighting: 1.5,
    instructor: "Β. Καραγιάννης (Φαντ.)",
    attempts: [
      { period: "Εξέταση Εξαμήνου (Φεβρουάριος 2026)", date: "10.02.2026", grade: "2,5", status: "Αποτυχία" },
      { period: "Επαναληπτική Σεπτεμβρίου 2026", date: "09.09.2026", grade: "NS", status: "Μη Προσέλευση" }
    ]
  },
  {
    semester: "4",
    category: "ΥΠΟ",
    code: "CEID_23Y207",
    title: "ΘΕΩΡΙΑ ΣΗΜΑΤΩΝ ΚΑΙ ΣΥΣΤΗΜΑΤΩΝ",
    grade: "6,0",
    numericGrade: 6.0,
    year: "2024-25",
    session: "Εαρινό Εξάμηνο",
    apprStatus: "Τελικό (Επαναληπτικές)",
    bkgStatus: "Ολοκληρωμένο με Επιτυχία",
    earnedCredits: 6,
    attmCredits: 6,
    earnedGreek: 5,
    attGreek: 5,
    weighting: 2.0,
    instructor: "Β. Καραγιάννης (Φαντ.)",
    attempts: [
      { period: "Εξέταση Εξαμήνου (Ιούνιος 2025)", date: "19.06.2025", grade: "4,5", status: "Αποτυχία" },
      { period: "Επαναληπτική Σεπτεμβρίου 2025", date: "15.09.2025", grade: "6,0", status: "Επιτυχία" }
    ]
  },
  {
    semester: "3",
    category: "ΥΠΟ",
    code: "CEID_23Y203",
    title: "ΑΡΧΙΤΕΚΤΟΝΙΚΗ ΥΠΟΛΟΓΙΣΤΩΝ",
    grade: "8,0",
    numericGrade: 8.0,
    year: "2024-25",
    session: "Χειμερινό Εξάμηνο",
    apprStatus: "Τελικό",
    bkgStatus: "Ολοκληρωμένο με Επιτυχία",
    earnedCredits: 4,
    attmCredits: 4,
    earnedGreek: 3,
    attGreek: 3,
    weighting: 1.0,
    instructor: "Χ. Αλεξίου (Φαντ.)",
    attempts: [
      { period: "Εξέταση Εξαμήνου (Φεβρουάριος 2025)", date: "06.02.2025", grade: "8,0", status: "Επιτυχία" }
    ]
  },
  {
    semester: "2",
    category: "ΥΠΟ",
    code: "CEID_22Y112",
    title: "ΔΟΜΕΣ ΔΕΔΟΜΕΝΩΝ",
    grade: "9,0",
    numericGrade: 9.0,
    year: "2023-24",
    session: "Εαρινό Εξάμηνο",
    apprStatus: "Τελικό",
    bkgStatus: "Ολοκληρωμένο με Επιτυχία",
    earnedCredits: 6,
    attmCredits: 6,
    earnedGreek: 5,
    attGreek: 5,
    weighting: 2.0,
    instructor: "Δ. Κωστόπουλος (Φαντ.)",
    attempts: [
      { period: "Εξέταση Εξαμήνου (Ιούνιος 2024)", date: "20.06.2024", grade: "9,0", status: "Επιτυχία" }
    ]
  },
  {
    semester: "1",
    category: "ΥΠΟ",
    code: "CEID_22Y102",
    title: "ΓΡΑΜΜΙΚΗ ΑΛΓΕΒΡΑ",
    grade: "7,5",
    numericGrade: 7.5,
    year: "2023-24",
    session: "Χειμερινό Εξάμηνο",
    apprStatus: "Τελικό",
    bkgStatus: "Ολοκληρωμένο με Επιτυχία",
    earnedCredits: 7,
    attmCredits: 7,
    earnedGreek: 6,
    attGreek: 6,
    weighting: 2.0,
    instructor: "Ε. Πετρίδου (Φαντ.)",
    attempts: [
      { period: "Εξέταση Εξαμήνου (Φεβρουάριος 2024)", date: "08.02.2024", grade: "7,5", status: "Επιτυχία" }
    ]
  },
  {
    semester: "1",
    category: "ΥΠΟ",
    code: "CEID_22Y101",
    title: "ΕΙΣΑΓΩΓΗ ΣΤΟΝ ΠΡΟΓΡΑΜΜΑΤΙΣΜΟ",
    grade: "8,5",
    numericGrade: 8.5,
    year: "2023-24",
    session: "Χειμερινό Εξάμηνο",
    apprStatus: "Τελικό",
    bkgStatus: "Ολοκληρωμένο με Επιτυχία",
    earnedCredits: 6,
    attmCredits: 6,
    earnedGreek: 5,
    attGreek: 5,
    weighting: 2.0,
    instructor: "Δ. Κωστόπουλος (Φαντ.)",
    attempts: [
      { period: "Εξέταση Εξαμήνου (Φεβρουάριος 2024)", date: "01.02.2024", grade: "8,5", status: "Επιτυχία" }
    ]
  }
];

// Ειδικότητα φοιτητή & προσφερόμενες ειδικεύσεις CEID
var STUDENT_SPECIALIZATION = {
  code: "CEID_K1",
  title: "Τεχνολογία Λογισμικού και Πληροφοριακά Συστήματα",
  year: "2025-26",
  session: "Χειμερινό Εξάμηνο",
  status: "Ενεργή"
};

var AVAILABLE_SPECIALIZATIONS = [
  { code: "CEID_K1", title: "Τεχνολογία Λογισμικού και Πληροφοριακά Συστήματα" },
  { code: "CEID_K2", title: "Υλικό και Αρχιτεκτονική Υπολογιστών" },
  { code: "CEID_K3", title: "Δίκτυα Επικοινωνιών και Υπολογιστών" },
  { code: "CEID_K4", title: "Εφαρμογές και Θεμελιώσεις Επιστήμης Υπολογιστών" }
];

// Περιεχόμενα εγχειριδίου χρήσης (progress_intro.pdf - 10 σελίδες)
var MANUAL_TOC = [
  { num: "1.", title: "Υπηρεσίες Φοιτητή", page: 3, level: 0 },
  { num: "1.1", title: "Ακαδημαϊκή Δομή", page: 3, level: 1 },
  { num: "1.2", title: "Καρτέλα Φοιτητή", page: 3, level: 1 },
  { num: "➤", title: "Σταθερή Διεύθυνση", page: 3, level: 2 },
  { num: "➤", title: "Επισκόπηση Διεύθυνσης", page: 3, level: 2 },
  { num: "➤", title: "Στοιχεία Ανεξάρτητα από Διεύθυνση", page: 4, level: 2 },
  { num: "1.3", title: "Έλεγχος Κανόνων Εισαγωγής", page: 4, level: 1 },
  { num: "1.4", title: "Λίστα Αιτήσεων Εισαγωγής", page: 4, level: 1 },
  { num: "1.5", title: "Επανεγγραφή Φοιτητή σε Εξάμηνο", page: 4, level: 1 },
  { num: "1.6", title: "Δήλωση Ειδίκευσης/Κατεύθυνσης", page: 5, level: 1 },
  { num: "➤", title: "Επιλογή Ειδίκευσης/Κατεύθυνσης", page: 5, level: 2 },
  { num: "➤", title: "Έλεγχος και Δήλωση Ειδίκευσης/Κατεύθυνσης", page: 5, level: 2 },
  { num: "1.7", title: "Αίτηση Ειδικής Έγκρισης", page: 6, level: 1 },
  { num: "1.8", title: "Δήλωση Μαθημάτων", page: 6, level: 1 },
  { num: "➤", title: "Εισαγωγή", page: 6, level: 2 },
  { num: "➤", title: "Επιλογή Μαθημάτων", page: 6, level: 2 },
  { num: "➤", title: "Έλεγχος Κανόνων Δήλωσης", page: 7, level: 2 },
  { num: "➤", title: "Ολοκλήρωση Δήλωσης", page: 7, level: 2 },
  { num: "1.9", title: "Ακαδημαϊκό Έργο", page: 7, level: 1 },
  { num: "➤", title: "Ακαδημαϊκές Πληροφορίες", page: 8, level: 2 },
  { num: "➤", title: "Ειδικότητες", page: 8, level: 2 },
  { num: "➤", title: "Δείκτες Απόδοσης", page: 8, level: 2 },
  { num: "1.10", title: "Έλεγχος Απόκτησης Τίτλου Σπουδών", page: 8, level: 1 },
  { num: "1.11", title: "Αίτηση Αποφοίτησης", page: 8, level: 1 },
  { num: "1.11.1", title: "Απόσυρση Αίτησης Αποφοίτησης", page: 9, level: 2 },
  { num: "1.12", title: "Εμφάνιση Ελέγχου Αποφοίτησης", page: 9, level: 1 },
  { num: "1.13", title: "Αίτηση Πιστοποιητικών", page: 9, level: 1 },
  { num: "1.13.1", title: "Δημιουργία Αίτησης", page: 9, level: 2 },
  { num: "1.13.2", title: "Λίστα Αιτήσεων", page: 10, level: 2 },
  { num: "1.14", title: "Υποτροφίες", page: 10, level: 1 },
  { num: "1.15", title: "Δραστηριότητες", page: 10, level: 1 }
];

var MANUAL_SUMMARIES = [
  { page: 3, heading: "1.1 Ακαδημαϊκή Δομή & 1.2 Καρτέλα Φοιτητή", text: "Μέσω της Ακαδημαϊκής Δομής μπορείτε να περιηγηθείτε δενδρικά στις Σχολές, τα Τμήματα, τα Προγράμματα Σπουδών και τα μαθήματα. Στην Καρτέλα Φοιτητή προβάλλονται τα προσωπικά σας στοιχεία, η Σταθερή Διεύθυνση, η Επισκόπηση Διεύθυνσης και τα Στοιχεία Ανεξάρτητα από Διεύθυνση (με το πανεπιστημιακό e-mail σε μορφή μόνο ανάγνωσης)." },
  { page: 4, heading: "1.3 Έλεγχος Κανόνων Εισαγωγής, 1.4 Λίστα Αιτήσεων & 1.5 Επανεγγραφή", text: "Από την Εμφάνιση Ελέγχων ελέγχετε τα δικαιολογητικά εισαγωγής (πράσινη/κόκκινη ένδειξη). Στη Λίστα Αιτήσεων Εισαγωγής φαίνεται η κατάσταση κάθε αίτησης (Δημιουργημένη, Εγκεκριμένη, Απορρίφθηκε, Αποσύρθηκε), ενώ από την Επανεγγραφή σε Εξάμηνο ανανεώνετε την εγγραφή σας ανά εξάμηνο." },
  { page: 5, heading: "1.6 Δήλωση Ειδίκευσης/Κατεύθυνσης", text: "Επιλέξτε το Πρόγραμμα Σπουδών, προσθέστε την επιθυμητή ειδίκευση/κατεύθυνση από τη λίστα, εκτελέστε 'Έλεγχος' και ολοκληρώστε με 'Υποβολή'." },
  { page: 6, heading: "1.7 Αίτηση Ειδικής Έγκρισης & 1.8 Δήλωση Μαθημάτων", text: "Η Αίτηση Ειδικής Έγκρισης επιτρέπει δήλωση μαθήματος από άλλο πρόγραμμα σπουδών. Στη Δήλωση Μαθημάτων επιλέγετε 'Αποδοχή και Επόμενο Βήμα', τσεκάρετε τα μαθήματα, εκτελείτε 'Έλεγχος' (και 'Κανόνες Δήλωσης' αν χρειαστεί) και ολοκληρώνετε με 'Αποθήκευση'." },
  { page: 8, heading: "1.9 Ακαδημαϊκό Έργο & 1.10 Έλεγχος Απόκτησης Τίτλου Σπουδών", text: "Στο Ακαδημαϊκό Έργο εμφανίζονται οι Ακαδημαϊκές Πληροφορίες (μαθήματα, βαθμοί, NS, ECTS, ΔΜ, συντελεστής βαρύτητας - με κλικ στον κωδικό φαίνονται οι προσπάθειες), οι Ειδικότητες και οι Δείκτες Απόδοσης (Βαθμός Πτυχίου). Ο Έλεγχος Απόκτησης Τίτλου Σπουδών παρουσιάζει με πράσινη/κόκκινη ένδειξη τις προϋποθέσεις πτυχίου." },
  { page: 9, heading: "1.11 Αίτηση Αποφοίτησης, 1.12 Έλεγχος Αποφοίτησης & 1.13 Πιστοποιητικά", text: "Η Αίτηση Αποφοίτησης υποβάλλεται εφόσον έχει συμπληρωθεί το απαιτούμενο εξάμηνο. Μέσω της Αίτησης Πιστοποιητικών δημιουργείτε νέες αιτήσεις (με δυνατότητα συνδυασμού αναλυτικής) και παρακολουθείτε την κατάστασή τους (Αναμονή, Ολοκληρωμένο, Παραδόθηκε, Δεν εμφανίστηκε)." },
  { page: 10, heading: "1.14 Υποτροφίες & 1.15 Δραστηριότητες", text: "Στις Υποτροφίες προβάλλονται οι υποτροφίες για τις οποίες είστε δικαιούχος ή υπότροφος, ενώ στις Δραστηριότητες εμφανίζονται τα δηλωμένα εργαστήρια και ασκήσεις με φίλτρα ανά στήλη." }
];

// Δεδομένα για τον Έλεγχο Απόκτησης Τίτλου Σπουδών (#9)
var DEGREE_REQUIREMENTS = [
  {
    id: "req1",
    name: "Υποχρεωτικά Μαθήματα 1ου Έτους (Βασικός Κορμός)",
    met: true,
    summary: "Ολοκληρώθηκαν 2 / 2 βασικά εισαγωγικά μαθήματα δείγματος (13,00 ECTS)",
    courses: [
      { code: "CEID_22Y101", title: "ΕΙΣΑΓΩΓΗ ΣΤΟΝ ΠΡΟΓΡΑΜΜΑΤΙΣΜΟ", attempts: 1, ects: "6,00", dm: "5,00", date: "01.02.2024", grade: "8,5", rec: "Όχι" },
      { code: "CEID_22Y102", title: "ΓΡΑΜΜΙΚΗ ΑΛΓΕΒΡΑ", attempts: 1, ects: "7,00", dm: "6,00", date: "08.02.2024", grade: "7,5", rec: "Όχι" }
    ]
  },
  {
    id: "req2",
    name: "Επιλογή Ειδίκευσης / Κατεύθυνσης",
    met: true,
    summary: "Ενεργή Κατεύθυνση: CEID_K1 (Τεχνολογία Λογισμικού και Πληροφοριακά Συστήματα)",
    courses: [
      { code: "CEID_K1", title: "Δήλωση Κατεύθυνσης Κ1 - Εγκεκριμένη", attempts: 1, ects: "-", dm: "-", date: "20.10.2025", grade: "Επιτυχής", rec: "-" }
    ]
  },
  {
    id: "req3",
    name: "Σύνολο Υποχρεωτικών Μαθημάτων Κορμού (ΥΠΟ)",
    met: false,
    summary: "Πληρούνται 9 από τα 34 απαιτούμενα υποχρεωτικά μαθήματα (εκκρεμούν 25)",
    courses: [
      { code: "CEID_24Y332", title: "ΤΕΧΝΟΛΟΓΙΑ ΛΟΓΙΣΜΙΚΟΥ", attempts: 1, ects: "6,00", dm: "5,00", date: "18.06.2026", grade: "8,5", rec: "Όχι" },
      { code: "CEID_24Y330", title: "ΛΕΙΤΟΥΡΓΙΚΑ ΣΥΣΤΗΜΑΤΑ", attempts: 1, ects: "6,00", dm: "5,00", date: "04.02.2026", grade: "7,5", rec: "Όχι" },
      { code: "CEID_24Y340", title: "ΔΙΚΤΥΑ ΥΠΟΛΟΓΙΣΤΩΝ", attempts: 2, ects: "0,00", dm: "0,00", date: "11.09.2026", grade: "NS", rec: "Όχι" },
      { code: "CEID_23Y206", title: "ΑΡΧΕΣ ΓΛΩΣΣΩΝ ΠΡΟΓΡΑΜΜΑΤΙΣΜΟΥ ΚΑΙ ΜΕΤΑΦΡ", attempts: 2, ects: "0,00", dm: "0,00", date: "17.09.2026", grade: "3,5", rec: "Όχι" }
    ]
  },
  {
    id: "req4",
    name: "Υποχρεωτικά Κατ' Επιλογήν Μαθήματα Κατεύθυνσης (ΥΠΚΕ)",
    met: false,
    summary: "Απαιτούνται 6 μαθήματα ΥΠΚΕ (ολοκληρώθηκαν 0, εγγεγραμμένα 3)",
    courses: [
      { code: "CEID_25EX598", title: "ΑΛΛΗΛΕΠΙΔΡΑΣΗ ΑΝΘΡΩΠΟΥ-ΥΠΟΛΟΓΙΣΤΗ", attempts: 0, ects: "0,00", dm: "0,00", date: "-", grade: "Εγγεγρ.", rec: "Όχι" },
      { code: "CEID_NE4157", title: "ΔΙΚΤΥΑ ΔΗΜΟΣ ΧΡΗΣΗΣ & ΔΙΑΣΥΝΔΕΣΗ ΔΙΚΤΥΩΝ", attempts: 0, ects: "0,00", dm: "0,00", date: "-", grade: "Εγγεγρ.", rec: "Όχι" },
      { code: "CEID_NE584", title: "e-ΕΠΙΧΕΙΡΕΙΝ", attempts: 0, ects: "0,00", dm: "0,00", date: "-", grade: "Εγγεγρ.", rec: "Όχι" }
    ]
  },
  {
    id: "req5",
    name: "Ελάχιστο Σύνολο Πιστωτικών Μονάδων (>= 300,00 ECTS)",
    met: false,
    summary: "Συλλεχθείσες Πιστωτικές Μονάδες: 51,00 / 300,00 ECTS (υπολείπονται 249,00)",
    courses: [
      { code: "CEID_22Y112", title: "ΔΟΜΕΣ ΔΕΔΟΜΕΝΩΝ", attempts: 1, ects: "6,00", dm: "5,00", date: "20.06.2024", grade: "9,0", rec: "Όχι" },
      { code: "CEID_23Y203", title: "ΑΡΧΙΤΕΚΤΟΝΙΚΗ ΥΠΟΛΟΓΙΣΤΩΝ", attempts: 1, ects: "4,00", dm: "3,00", date: "06.02.2025", grade: "8,0", rec: "Όχι" },
      { code: "CEID_23Y207", title: "ΘΕΩΡΙΑ ΣΗΜΑΤΩΝ ΚΑΙ ΣΥΣΤΗΜΑΤΩΝ", attempts: 2, ects: "6,00", dm: "5,00", date: "15.09.2025", grade: "6,0", rec: "Όχι" },
      { code: "CEID_23Y208", title: "ΑΝΑΛΟΓΙΚΑ ΚΑΙ ΨΗΦΙΑΚΑ ΗΛΕΚΤΡΟΝΙΚΑ", attempts: 1, ects: "4,00", dm: "3,00", date: "12.06.2026", grade: "7,0", rec: "Όχι" },
      { code: "CEID_24Y338", title: "ΠΡΟΓΡ/ΣΜΟΣ & ΣΥΣΤ/ΤΑ ΣΤΟΝ ΠΑΓΚΟΣΜΙΟ ΙΣΤΟ", attempts: 2, ects: "6,00", dm: "5,00", date: "14.09.2026", grade: "6,5", rec: "Όχι" }
    ]
  },
  {
    id: "req6",
    name: "Διπλωματική Εργασία (30,00 ECTS)",
    met: false,
    summary: "Δεν έχει αναληφθεί ακόμη Διπλωματική Εργασία (απαιτείται 9ο-10ο εξάμηνο)",
    courses: []
  }
];

// Έλεγχοι κανόνων εισαγωγής (#11 Εμφάνιση Ελέγχων)
var ADMISSION_CHECKS = [
  { rule: "Απολυτήριο Λυκείου (Επικυρωμένο αντίγραφο)", met: true, date: "14.09.2023", note: "Κατατέθηκε στη Γραμματεία" },
  { rule: "Φωτοτυπία Αστυνομικής Ταυτότητας", met: true, date: "14.09.2023", note: "Επιβεβαιώθηκε" },
  { rule: "Πιστοποιητικό Γέννησης / Οικογενειακής Κατάστασης", met: true, date: "14.09.2023", note: "Επιβεβαιώθηκε" },
  { rule: "Βεβαίωση ΑΜΚΑ & ΑΦΜ", met: true, date: "18.09.2023", note: "Επιβεβαιώθηκε" },
  { rule: "Επικαιροποιημένη Φωτογραφία Ταυτότητας (Ψηφιακή)", met: false, date: "-", note: "Εκκρεμεί έλεγχος από τη Γραμματεία" }
];

// Λίστα αιτήσεων εισαγωγής/επανεγγραφής (#5)
var ADMISSION_APPS = [
  { id: "REQ-2026-07", year: "2026-27", session: "Χειμερινό Εξάμηνο", type: "Επανεγγραφή σε Εξάμηνο", date: "05.10.2026", status: "Εγκεκριμένη" },
  { id: "REQ-2026-06", year: "2025-26", session: "Εαρινό Εξάμηνο", type: "Επανεγγραφή σε Εξάμηνο", date: "18.02.2026", status: "Εγκεκριμένη" },
  { id: "REQ-2025-05", year: "2025-26", session: "Χειμερινό Εξάμηνο", type: "Επανεγγραφή σε Εξάμηνο", date: "03.10.2025", status: "Εγκεκριμένη" },
  { id: "REQ-2025-04", year: "2024-25", session: "Εαρινό Εξάμηνο", type: "Επανεγγραφή σε Εξάμηνο", date: "20.02.2025", status: "Εγκεκριμένη" },
  { id: "REQ-2023-01", year: "2023-24", session: "Χειμερινό Εξάμηνο", type: "Αίτηση Εισαγωγής", date: "14.09.2023", status: "Εγκεκριμένη" }
];

// Μαθήματα διαθέσιμα προς δήλωση (#6 Δήλωση Μαθημάτων)
var DECLARATION_CATALOG = [
  { code: "CEID_25EX598", title: "ΑΛΛΗΛΕΠΙΔΡΑΣΗ ΑΝΘΡΩΠΟΥ-ΥΠΟΛΟΓΙΣΤΗ", sem: 7, cat: "ΥΠΚΕ", ects: 5, dm: 4, selected: true, passed: false, mandatory: false },
  { code: "CEID_25Y401", title: "ΠΡΟΓΡΑΜΜΑΤΙΣΜΟΣ ΣΥΣΤΗΜΑΤΩΝ", sem: 7, cat: "ΥΠΟ", ects: 5, dm: 4, selected: true, passed: false, mandatory: true },
  { code: "CEID_NE4157", title: "ΔΙΚΤΥΑ ΔΗΜΟΣ ΧΡΗΣΗΣ & ΔΙΑΣΥΝΔΕΣΗ ΔΙΚΤΥΩΝ", sem: 7, cat: "ΥΠΚΕ", ects: 5, dm: 4, selected: true, passed: false, mandatory: false },
  { code: "CEID_NE584", title: "e-ΕΠΙΧΕΙΡΕΙΝ", sem: 7, cat: "ΥΠΚΕ", ects: 5, dm: 4, selected: true, passed: false, mandatory: false },
  { code: "CEID_NE577", title: "ΑΡΧΙΤ. ΔΙΚΤΥΩΝ ΕΠΟΜ. ΓΕΝΙΑΣ, ΤΕΧΝ & ΕΦΑΡΜ", sem: 7, cat: "ΥΠΚΕ", ects: 5, dm: 4, selected: false, passed: false, mandatory: false },
  { code: "CEID_24Y334", title: "ΒΑΣΕΙΣ ΔΕΔΟΜΕΝΩΝ", sem: 5, cat: "ΥΠΟ", ects: 6, dm: 5, selected: true, passed: false, mandatory: true },
  { code: "CEID_24Y351", title: "ΤΕΧΝΗΤΗ ΝΟΗΜΟΣΥΝΗ", sem: 5, cat: "ΥΠΟ", ects: 6, dm: 5, selected: true, passed: false, mandatory: true },
  { code: "CEID_24Y381", title: "ΨΗΦΙΑΚΗ ΕΠΕΞΕΡΓΑΣΙΑ ΣΗΜΑΤΩΝ", sem: 5, cat: "ΥΠΟ", ects: 5, dm: 4, selected: false, passed: false, mandatory: true },
  { code: "CEID_24Y330", title: "ΛΕΙΤΟΥΡΓΙΚΑ ΣΥΣΤΗΜΑΤΑ", sem: 5, cat: "ΥΠΟ", ects: 6, dm: 5, selected: false, passed: true, mandatory: true }
];

// Αιτήσεις Πιστοποιητικών (#14) - περιλαμβάνει και τις 4 καταστάσεις του εγχειριδίου
var CERTIFICATES_LIST = [
  { id: "CERT-2026-114", type: "Αναλυτική Βαθμολογία", reason: "Εργασία / Πρακτική", analytical: "Μόνο προβιβάσιμοι", date: "20.11.2026", status: "Αναμονή" },
  { id: "CERT-2026-089", type: "Βεβαίωση Σπουδών", reason: "Φοιτητικό Πάσο", analytical: "Όχι", date: "14.10.2026", status: "Ολοκληρωμένο" },
  { id: "CERT-2025-210", type: "Πιστοποιητικό Στρατολογικής Χρήσης", reason: "Στρατολογία", analytical: "Όχι", date: "08.11.2025", status: "Παραδόθηκε" },
  { id: "CERT-2024-077", type: "Βεβαίωση Σπουδών", reason: "Εφορία", analytical: "Όχι", date: "12.03.2024", status: "Δεν εμφανίστηκε" }
];

// Αιτήσεις Ειδικής Έγκρισης (#8)
var SPECIAL_REQUESTS = [
  { id: "SP-2026-02", dept: "Τμήμα Μαθηματικών", course: "MATH_312 - Θεωρία Παιγνίων", sem: "7ο", date: "18.10.2026", status: "Εγκεκριμένη", comments: "Συναφές με την κατεύθυνση Κ1" }
];

// Ωρολόγιο Πρόγραμμα (#13 - εκτός εγχειριδίου PDF)
var TIMETABLE_DATA = [
  { day: "Δευτέρα", time: "10:00 - 12:00", code: "CEID_25EX598", title: "Αλληλεπίδραση Ανθρώπου-Υπολογιστή", room: "Αμφιθέατρο Β1", type: "Διάλεξη" },
  { day: "Δευτέρα", time: "13:00 - 15:00", code: "CEID_24Y334", title: "Βάσεις Δεδομένων", room: "Αίθουσα Γ", type: "Διάλεξη" },
  { day: "Τρίτη", time: "09:00 - 11:00", code: "CEID_25Y401", title: "Προγραμματισμός Συστημάτων", room: "Αμφιθέατρο Β1", type: "Διάλεξη" },
  { day: "Τετάρτη", time: "11:00 - 13:00", code: "CEID_24Y351", title: "Τεχνητή Νοημοσύνη", room: "Αίθουσα Α", type: "Διάλεξη" },
  { day: "Τετάρτη", time: "15:00 - 17:00", code: "CEID_25EX598", title: "Αλληλεπίδραση Ανθρώπου-Υπολογιστή", room: "Εργαστήριο Γ2", type: "Εργαστήριο" },
  { day: "Πέμπτη", time: "10:00 - 12:00", code: "CEID_NE4157", title: "Δίκτυα Δημόσιας Χρήσης", room: "Αίθουσα Β2", type: "Διάλεξη" },
  { day: "Παρασκευή", time: "12:00 - 14:00", code: "CEID_NE584", title: "e-Επιχειρείν", room: "Αίθουσα Δ", type: "Διάλεξη" }
];

// Δραστηριότητες (#15)
var ACTIVITIES_DATA = [
  { code: "ACT-HCI-01", desc: "Εργαστήριο ΑΑΥ (Ομάδα Α)", regDate: "16.10.2026", course: "CEID_25EX598", year: "2026-27", period: "Χειμερινό", room: "Εργ. Γ2", instructor: "Α. Νικολόπουλος (Φαντ.)", schedule: "Τετάρτη 15:00-17:00", days: "4" },
  { code: "ACT-DB-02", desc: "Εργαστήριο SQL & Σχεδιασμού ΒΔ", regDate: "16.10.2026", course: "CEID_24Y334", year: "2026-27", period: "Χειμερινό", room: "Εργ. Α1", instructor: "Μ. Αντωνίου (Φαντ.)", schedule: "Τρίτη 14:00-16:00", days: "5" },
  { code: "ACT-SYS-03", desc: "Εργαστήριο Προγραμματισμού Συστημάτων", regDate: "17.10.2026", course: "CEID_25Y401", year: "2026-27", period: "Χειμερινό", room: "Εργ. Β3", instructor: "Κ. Γεωργίου (Φαντ.)", schedule: "Πέμπτη 16:00-18:00", days: "3" }
];

// Υποτροφίες (#16)
var SCHOLARSHIPS_DATA = [
  {
    year: "2024-25",
    provider: "Ίδρυμα Κρατικών Υποτροφιών (ΙΚΥ)",
    type: "Υποτροφία Επίδοσης / Αριστείας",
    status: "Δικαιούχος",
    rank: "12η θέση",
    grade: "8,35",
    award: "Έπαινος & Βραβείο",
    details: "Αφορά την επίδοση του 1ου-2ου έτους σπουδών στο ΠΠΣ CEID. Δεν απαιτείται επιπλέον ενέργεια από τον φοιτητή."
  }
];

// Αιτήματα Γραφείου Αρωγής (#17 - εκτός εγχειριδίου PDF)
var HELPDESK_TICKETS = [
  { id: "HD-2026-412", date: "19.10.2026", category: "Δήλωση Μαθημάτων", subject: "Ερώτηση για προαπαιτούμενο ΥΠΚΕ", status: "Απαντήθηκε" }
];

// Δένδρο Ακαδημαϊκής Δομής (#2)
var ACADEMIC_TREE = [
  {
    id: "upatras",
    label: "Πανεπιστήμιο Πατρών (UPATRAS)",
    info: "Ίδρυμα Ανώτατης Εκπαίδευσης — Πανεπιστημιούπολη Ρίου, Πάτρα",
    children: [
      {
        id: "polytech",
        label: "Πολυτεχνική Σχολή",
        info: "Περιλαμβάνει 6 Τμήματα Μηχανικών",
        children: [
          {
            id: "ceid",
            label: "Τμήμα Μηχανικών Η/Υ και Πληροφορικής (EU_CEID)",
            info: "Περίοδος Δηλώσεων Χειμ. 2026-27: 15.10.2026 – 15.11.2026 | Εξεταστική: 25.01.2027 – 19.02.2027",
            children: [
              {
                id: "pps2023",
                label: "Πρόγραμμα Σπουδών: EU_CEID Π3 Εισακτέοι 2023",
                info: "Πενταετές Πρόγραμμα (10 Εξάμηνα, 300 ECTS)",
                children: [
                  { id: "grp1", label: "Ομάδα: Υποχρεωτικά Μαθήματα Κορμού (1ο–6ο Εξάμηνο)", info: "CEID_22Y101, CEID_22Y102, CEID_22Y112, CEID_23Y203, CEID_24Y330, CEID_24Y332, CEID_24Y334, CEID_24Y351..." },
                  { id: "grp2", label: "Ομάδα: Κατεύθυνση Κ1 - Τεχνολογία Λογισμικού (7ο–9ο Εξ.)", info: "CEID_25EX598 (ΑΑΥ), CEID_25Y401 (Προγρ. Συστημάτων), CEID_NE584 (e-Επιχειρείν)..." },
                  { id: "grp3", label: "Ομάδα: Κατεύθυνση Κ3 - Δίκτυα Επικοινωνιών (7ο–9ο Εξ.)", info: "CEID_NE4157 (Δίκτυα Δημόσιας Χρήσης), CEID_NE577 (Αρχιτ. Δικτύων Επομ. Γενιάς)..." }
                ]
              }
            ]
          },
          {
            id: "ece",
            label: "Τμήμα Ηλεκτρολόγων Μηχανικών και Τεχνολογίας Υπολογιστών (EU_ECE)",
            info: "Διαθέσιμο για αιτήσεις ειδικής έγκρισης μαθημάτων εκτός τμήματος"
          }
        ]
      }
    ]
  }
];
