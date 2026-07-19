export class InterestStrategy {
  /**
   * Compute interest for a loan.
   * Subclasses return an object of shape:
   *   {
   *     duration: { years, months, days, totalWholeMonths, leftoverDays, totalDays30 },
   *     periods:  [{ type: 'full'|'leftover', index, months, days, opening, perMonth,
   *                  monthsInterest, daysInterest, interest, closing }, ...],
   *     principal, totalInterest, finalAmount
   *   }
   */
  calculate() {
    throw new Error("InterestStrategy.calculate() must be implemented by subclass");
  }
}