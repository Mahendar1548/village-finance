export const dictionaries = {
  en: {
    pageTitle: "Village Finance — Interest Calculator",
    brandTitle: "Village Finance",
    brandSubtitle: "Interest Calculator",
    formHeading: "Enter loan details",
    labelPrincipal: "Principal amount (₹)",
    labelRate: "Interest rate (₹ per 100 per month)",
    labelStartDate: "Loan given date",
    labelEndDate: "Return date",
    labelCompound: "Compounding period (months)",
    btnCalculate: "Calculate",
    btnReset: "Reset",
    resultsHeading: "Calculation breakdown",
    labelDuration: "Duration",
    labelTotalMonths: "Total (in 30-day months)",
    periodsHeading: "Per compounding period",
    labelPrincipalOut: "Principal",
    labelTotalInterest: "Total interest",
    labelFinalAmount: "Final amount",
    footerNote: "Made with ❤ by MB",
    periodTitleFull: "Period {index}",
    periodTitleLeftover: "Leftover period",
    periodSpanMonths: "{months} months",
    periodSpanMonthsDays: "{months} months, {days} days",
    periodSpanDays: "{days} days",
    rowOpening: "Opening principal",
    rowPerMonth: "Interest per month",
    rowInterestMonths: "Interest for {months} months",
    rowInterestDays: "Interest for {days} days",
    rowInterestTotal: "Interest for this period",
    rowClosing: "Closing principal",
    durationYMD: "{years} years, {months} months, {days} days",
    errRequired: "Please fill in all fields.",
    errEndBeforeStart: "Return date must be on or after loan given date.",
    errNumbers: "Amount, rate and compounding period must be positive numbers.",
    errZeroDuration: "Return date must be after loan given date.",
    years: "years",
    months: "months",
    days: "days",
  },
  te: {
    pageTitle: "గ్రామ ఫైనాన్స్ — వడ్డీ కాలిక్యులేటర్",
    brandTitle: "గ్రామ ఫైనాన్స్",
    brandSubtitle: "వడ్డీ కాలిక్యులేటర్",
    formHeading: "అప్పు వివరాలు నమోదు చేయండి",
    labelPrincipal: "అసలు మొత్తం (₹)",
    labelRate: "వడ్డీ రేటు (100కు నెలకు ₹)",
    labelStartDate: "అప్పు ఇచ్చిన తేదీ",
    labelEndDate: "తిరిగి చెల్లించే తేదీ",
    labelCompound: "వడ్డీ చక్రం కాలం (నెలలు)",
    btnCalculate: "లెక్కించండి",
    btnReset: "రీసెట్",
    resultsHeading: "లెక్క వివరాలు",
    labelDuration: "వ్యవధి",
    labelTotalMonths: "మొత్తం (30-రోజుల నెలల్లో)",
    periodsHeading: "ఒక్కో చక్ర కాలం",
    labelPrincipalOut: "అసలు",
    labelTotalInterest: "మొత్తం వడ్డీ",
    labelFinalAmount: "తుది మొత్తం",
    footerNote: "Made with ❤ by MB",
    periodTitleFull: "కాలం {index}",
    periodTitleLeftover: "మిగిలిన కాలం",
    periodSpanMonths: "{months} నెలలు",
    periodSpanMonthsDays: "{months} నెలల, {days} రోజులు",
    periodSpanDays: "{days} రోజులు",
    rowOpening: "ప్రారంభ అసలు",
    rowPerMonth: "నెలకు వడ్డీ",
    rowInterestMonths: "{months} నెలలకు వడ్డీ",
    rowInterestDays: "{days} రోజులకు వడ్డీ",
    rowInterestTotal: "ఈ కాలానికి మొత్తం వడ్డీ",
    rowClosing: "ముగింపు అసలు",
    durationYMD: "{years} సంవత్సరాల, {months} నెలల, {days} రోజులు",
    errRequired: "దయచేసి అన్ని వివరాలు నింపండి.",
    errEndBeforeStart: "తిరిగి చెల్లించే తేదీ అప్పు ఇచ్చిన తేదీ తర్వాత ఉండాలి.",
    errNumbers: "మొత్తం, రేటు, చక్ర కాలం అనుకూల సంఖ్యలు అయి ఉండాలి.",
    errZeroDuration: "తిరిగి చెల్లించే తేదీ అప్పు ఇచ్చిన తేదీ కంటే తర్వాత ఉండాలి.",
    years: "సంవత్సరాలు",
    months: "నెలలు",
    days: "రోజులు",
  },
};

export function t(lang, key, params = {}) {
  const dict = dictionaries[lang] || dictionaries.en;
  const raw = dict[key] ?? dictionaries.en[key] ?? key;
  return raw.replace(/\{(\w+)\}/g, (_, k) => (k in params ? params[k] : `{${k}}`));
}

export function applyLanguage(lang) {
  document.body.setAttribute("data-lang", lang);
  document.documentElement.setAttribute("lang", lang);
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    el.textContent = t(lang, key);
  });
  const titleEl = document.querySelector("title[data-i18n]");
  if (titleEl) titleEl.textContent = t(lang, "pageTitle");
}