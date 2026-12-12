/**
 * Pure financial and time-loss calculation engine for the Meeticulous No-Show Cost Calculator.
 * Preserves the verified Meeticulous formula (monthlyNoShows, monthlyLost, annualLost,
 * recoverableAnnual) and extends it with wasted working hours and adjustable target rate.
 */

export const CALCULATOR_LIMITS = {
  monthlyBookings: { min: 0, max: 5000, step: 1 },
  averageBookingValue: { min: 0, max: 100000, step: 50 },
  currentNoShowRate: { min: 0, max: 100, step: 0.5 },
  appointmentDurationMinutes: { min: 0, max: 480, step: 5 },
  targetNoShowRate: { min: 0, max: 100, step: 0.5 },
};

/**
 * Coerces arbitrary numeric or string input into a safe, bounded finite number.
 * @param {number|string} value
 * @param {number} min
 * @param {number} max
 * @returns {number}
 */
export function sanitizeBoundedNumber(value, min = 0, max = Number.POSITIVE_INFINITY) {
  if (value === '' || value === null || value === undefined) return 0;
  const parsed = Number(value);
  if (!Number.isFinite(parsed)) return 0;
  return Math.min(max, Math.max(min, parsed));
}

/**
 * Computes all no-show cost and recovery metrics from calculator inputs.
 * @param {object} inputs
 * @param {number|string} inputs.monthlyBookings
 * @param {number|string} inputs.averageBookingValue
 * @param {number|string} inputs.currentNoShowRate
 * @param {number|string} inputs.appointmentDurationMinutes
 * @param {number|string} inputs.targetNoShowRate
 */
export function calculateNoShowMetrics(inputs = {}) {
  const monthlyBookings = sanitizeBoundedNumber(
    inputs.monthlyBookings,
    CALCULATOR_LIMITS.monthlyBookings.min,
    CALCULATOR_LIMITS.monthlyBookings.max
  );
  const averageBookingValue = sanitizeBoundedNumber(
    inputs.averageBookingValue,
    CALCULATOR_LIMITS.averageBookingValue.min,
    CALCULATOR_LIMITS.averageBookingValue.max
  );
  const currentNoShowRate = sanitizeBoundedNumber(
    inputs.currentNoShowRate,
    CALCULATOR_LIMITS.currentNoShowRate.min,
    CALCULATOR_LIMITS.currentNoShowRate.max
  );
  const appointmentDurationMinutes = sanitizeBoundedNumber(
    inputs.appointmentDurationMinutes,
    CALCULATOR_LIMITS.appointmentDurationMinutes.min,
    CALCULATOR_LIMITS.appointmentDurationMinutes.max
  );
  const rawTargetRate = sanitizeBoundedNumber(
    inputs.targetNoShowRate,
    CALCULATOR_LIMITS.targetNoShowRate.min,
    CALCULATOR_LIMITS.targetNoShowRate.max
  );

  const targetExceedsCurrent = rawTargetRate > currentNoShowRate;
  const effectiveTargetRate = Math.min(currentNoShowRate, rawTargetRate);
  const rateImprovementPct = Math.max(0, currentNoShowRate - effectiveTargetRate);

  const missedAppointmentsMonthly = monthlyBookings * (currentNoShowRate / 100);
  const missedAppointmentsAnnual = missedAppointmentsMonthly * 12;

  const monthlyLoss = missedAppointmentsMonthly * averageBookingValue;
  const annualLoss = monthlyLoss * 12;

  const durationHours = appointmentDurationMinutes / 60;
  const unusedHoursMonthly = missedAppointmentsMonthly * durationHours;
  const unusedHoursAnnual = unusedHoursMonthly * 12;

  const recoveredAppointmentsMonthly = monthlyBookings * (rateImprovementPct / 100);
  const monthlyRecovery = recoveredAppointmentsMonthly * averageBookingValue;
  const annualRecovery = monthlyRecovery * 12;

  const residualAnnualLoss = Math.max(0, annualLoss - annualRecovery);
  const recoverySharePct = annualLoss > 0 ? (annualRecovery / annualLoss) * 100 : 0;

  const attendedRatePct = Math.max(0, 100 - currentNoShowRate);
  const projectedAttendedRatePct = Math.max(0, 100 - effectiveTargetRate);
  const totalScheduledMonthlyRevenue = monthlyBookings * averageBookingValue;
  const totalScheduledAnnualRevenue = totalScheduledMonthlyRevenue * 12;
  const revenueAtRiskPct =
    totalScheduledAnnualRevenue > 0 ? (annualLoss / totalScheduledAnnualRevenue) * 100 : 0;

  const perOnePercentAnnualSavings = monthlyBookings * 0.01 * averageBookingValue * 12;
  const perOnePercentAnnualAppointments = monthlyBookings * 0.01 * 12;

  return {
    monthlyBookings,
    averageBookingValue,
    currentNoShowRate,
    appointmentDurationMinutes,
    rawTargetRate,
    effectiveTargetRate,
    targetExceedsCurrent,
    rateImprovementPct,
    missedAppointmentsMonthly,
    missedAppointmentsAnnual,
    monthlyLoss,
    annualLoss,
    unusedHoursMonthly,
    unusedHoursAnnual,
    recoveredAppointmentsMonthly,
    monthlyRecovery,
    annualRecovery,
    residualAnnualLoss,
    recoverySharePct,
    attendedRatePct,
    projectedAttendedRatePct,
    totalScheduledAnnualRevenue,
    revenueAtRiskPct,
    perOnePercentAnnualSavings,
    perOnePercentAnnualAppointments,
  };
}
