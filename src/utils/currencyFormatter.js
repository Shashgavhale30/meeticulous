/**
 * Indian Rupee (INR) and metric value formatters matching Meeticulous conventions.
 */

const inrWholeFormatter = new Intl.NumberFormat('en-IN', {
  maximumFractionDigits: 0,
});

const inrDecimalFormatter = new Intl.NumberFormat('en-IN', {
  maximumFractionDigits: 1,
});

/**
 * Formats a numeric value as Indian Rupees (e.g., ₹1,03,680).
 * @param {number} amount
 * @returns {string}
 */
export function formatINR(amount) {
  const safeAmount = Number.isFinite(amount) && amount > 0 ? amount : 0;
  return `₹${inrWholeFormatter.format(Math.round(safeAmount))}`;
}

/**
 * Formats a number using Indian grouping with up to 1 decimal place.
 * @param {number} value
 * @returns {string}
 */
export function formatCount(value) {
  const safeValue = Number.isFinite(value) && value > 0 ? value : 0;
  return inrDecimalFormatter.format(safeValue);
}

/**
 * Formats duration in hours cleanly (e.g., "7.2 hrs" or "0 hrs").
 * @param {number} hours
 * @returns {string}
 */
export function formatHours(hours) {
  const safeHours = Number.isFinite(hours) && hours > 0 ? hours : 0;
  return `${inrDecimalFormatter.format(safeHours)} hrs`;
}

/**
 * Formats a percentage cleanly (e.g., "18%" or "13.5%").
 * @param {number} pct
 * @returns {string}
 */
export function formatPercent(pct) {
  const safePct = Number.isFinite(pct) ? Math.min(100, Math.max(0, pct)) : 0;
  return `${inrDecimalFormatter.format(safePct)}%`;
}
