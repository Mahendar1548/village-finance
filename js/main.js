import { applyLanguage, t } from "./i18n.js";
import { isEndBeforeStart } from "./duration.js";
import { ThirtyDayMonthStrategy } from "./strategies/thirtyDay.js";
import { formatIndianRupeeWords } from "./numberToWords.js";

const state = {
  lang: localStorage.getItem("vf-lang") || "en",
  lastResult: null,
};

const strategy = new ThirtyDayMonthStrategy();

const money = (n) =>
  "₹" +
  n.toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

function setLang(lang) {
  state.lang = lang;
  localStorage.setItem("vf-lang", lang);
  applyLanguage(lang);
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    const active = btn.dataset.lang === lang;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-selected", active ? "true" : "false");
  });
  updatePrincipalWords();
  if (state.lastResult) renderResult(state.lastResult);
}

function updatePrincipalWords() {
  const input = document.getElementById("principal");
  const out = document.getElementById("principalWords");
  const val = parseFloat(input.value);
  out.textContent = Number.isFinite(val) ? formatIndianRupeeWords(val, state.lang) : "";
}

function bindLanguageToggle() {
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => setLang(btn.dataset.lang));
  });
}

function readForm() {
  const principal = parseFloat(document.getElementById("principal").value);
  const rate = parseFloat(document.getElementById("rate").value);
  const startDate = document.getElementById("startDate").value;
  const endDate = document.getElementById("endDate").value;
  const compoundMonths = parseInt(
    document.getElementById("compoundMonths").value,
    10,
  );
  return { principal, rate, startDate, endDate, compoundMonths };
}

function validate(input) {
  const err = document.getElementById("form-error");
  err.textContent = "";
  const { principal, rate, startDate, endDate, compoundMonths } = input;
  if (!startDate || !endDate || Number.isNaN(principal) || Number.isNaN(rate) || Number.isNaN(compoundMonths)) {
    err.textContent = t(state.lang, "errRequired");
    return false;
  }
  if (principal <= 0 || rate <= 0 || compoundMonths <= 0) {
    err.textContent = t(state.lang, "errNumbers");
    return false;
  }
  if (isEndBeforeStart(startDate, endDate)) {
    err.textContent = t(state.lang, "errEndBeforeStart");
    return false;
  }
  return true;
}

function renderResult(result) {
  const { duration, periods, principal, totalInterest, finalAmount } = result;
  const lang = state.lang;

  document.getElementById("durationText").textContent = t(lang, "durationYMD", {
    years: duration.years,
    months: duration.months,
    days: duration.days,
  });

  const list = document.getElementById("periodsList");
  list.innerHTML = "";

  periods.forEach((p) => {
    const el = document.createElement("div");
    el.className = "period" + (p.type === "leftover" ? " leftover" : "");

    const title =
      p.type === "leftover"
        ? t(lang, "periodTitleLeftover")
        : t(lang, "periodTitleFull", { index: p.index });

    const span =
      p.type === "leftover"
        ? p.months > 0 && p.days > 0
          ? t(lang, "periodSpanMonthsDays", { months: p.months, days: p.days })
          : p.months > 0
            ? t(lang, "periodSpanMonths", { months: p.months })
            : t(lang, "periodSpanDays", { days: p.days })
        : t(lang, "periodSpanMonths", { months: p.months });

    const rows = [];
    rows.push(row(t(lang, "rowOpening"), money(p.opening)));
    rows.push(
      row(t(lang, "rowPerMonth"), money(p.perMonth)),
    );
    if (p.type === "full") {
      rows.push(
        row(
          t(lang, "rowInterestMonths", { months: p.months }),
          money(p.monthsInterest),
        ),
      );
    } else {
      if (p.months > 0) {
        rows.push(
          row(
            t(lang, "rowInterestMonths", { months: p.months }),
            money(p.monthsInterest),
          ),
        );
      }
      if (p.days > 0) {
        rows.push(
          row(
            t(lang, "rowInterestDays", { days: p.days }),
            money(p.daysInterest),
          ),
        );
      }
    }
    rows.push(
      row(t(lang, "rowInterestTotal"), money(p.interest), "total"),
    );
    rows.push(row(t(lang, "rowClosing"), money(p.closing)));

    el.innerHTML = `
      <div class="period-head">
        <div class="period-title">${title}</div>
        <div class="period-span">${span}</div>
      </div>
      <div class="period-lines">${rows.join("")}</div>
    `;
    list.appendChild(el);
  });

  document.getElementById("finalPrincipal").textContent = money(principal);
  document.getElementById("finalInterest").textContent = money(totalInterest);
  document.getElementById("finalAmount").textContent = money(finalAmount);

  document.getElementById("results").classList.remove("hidden");
  document.getElementById("results").scrollIntoView({ behavior: "smooth", block: "start" });
}

function row(label, value, cls = "") {
  return `<div class="row ${cls}"><span>${label}</span><span>${value}</span></div>`;
}

function bindForm() {
  const form = document.getElementById("calc-form");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const input = readForm();
    if (!validate(input)) return;
    const result = strategy.calculate(input);
    state.lastResult = result;
    renderResult(result);
  });
  form.addEventListener("reset", () => {
    document.getElementById("form-error").textContent = "";
    document.getElementById("results").classList.add("hidden");
    state.lastResult = null;
    setTimeout(updatePrincipalWords, 0);
  });
  document.getElementById("principal").addEventListener("input", updatePrincipalWords);
}

bindLanguageToggle();
bindForm();
setLang(state.lang);