import { InterestStrategy } from "./strategy.js";
import { computeDuration } from "../duration.js";

export class ThirtyDayMonthStrategy extends InterestStrategy {
  calculate({ principal, rate, compoundMonths, startDate, endDate }) {
    const duration = computeDuration(startDate, endDate);
    const { totalWholeMonths, leftoverDays } = duration;

    const fullPeriods = Math.floor(totalWholeMonths / compoundMonths);
    const leftoverMonths = totalWholeMonths - fullPeriods * compoundMonths;

    const periods = [];
    let current = principal;

    for (let i = 0; i < fullPeriods; i++) {
      const perMonth = (current * rate) / 100;
      const interest = perMonth * compoundMonths;
      const closing = current + interest;
      periods.push({
        type: "full",
        index: i + 1,
        months: compoundMonths,
        days: 0,
        opening: current,
        perMonth,
        monthsInterest: interest,
        daysInterest: 0,
        interest,
        closing,
      });
      current = closing;
    }

    if (leftoverMonths > 0 || leftoverDays > 0) {
      const perMonth = (current * rate) / 100;
      const monthsInterest = perMonth * leftoverMonths;
      const daysInterest = (perMonth / 30) * leftoverDays;
      const interest = monthsInterest + daysInterest;
      const closing = current + interest;
      periods.push({
        type: "leftover",
        index: fullPeriods + 1,
        months: leftoverMonths,
        days: leftoverDays,
        opening: current,
        perMonth,
        monthsInterest,
        daysInterest,
        interest,
        closing,
      });
      current = closing;
    }

    return {
      duration,
      periods,
      principal,
      totalInterest: current - principal,
      finalAmount: current,
    };
  }
}