export function parseDateInput(value) {
  const [y, m, d] = value.split("-").map(Number);
  return { year: y, month: m, day: d };
}

export function computeDuration(startStr, endStr) {
  const start = parseDateInput(startStr);
  const end = parseDateInput(endStr);

  let days = end.day - start.day;
  let months = end.month - start.month;
  let years = end.year - start.year;

  if (days < 0) {
    days += 30;
    months -= 1;
  }
  if (months < 0) {
    months += 12;
    years -= 1;
  }

  const totalWholeMonths = years * 12 + months;
  const leftoverDays = days;
  const totalDays30 = years * 360 + months * 30 + days;

  return { years, months, days, totalWholeMonths, leftoverDays, totalDays30 };
}

export function isEndBeforeStart(startStr, endStr) {
  const s = parseDateInput(startStr);
  const e = parseDateInput(endStr);
  if (e.year !== s.year) return e.year < s.year;
  if (e.month !== s.month) return e.month < s.month;
  return e.day < s.day;
}