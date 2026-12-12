import { BUSINESS_TYPES } from '../data/businessTypes.js';
import { CALCULATOR_LIMITS, sanitizeBoundedNumber } from './calculations.js';
import {
  formatCount,
  formatHours,
  formatINR,
  formatPercent,
} from './currencyFormatter.js';

const VALID_BUSINESS_IDS = new Set(BUSINESS_TYPES.map((b) => b.id));

/**
 * Parses shareable URL query parameters into validated initial calculator/business state.
 * Returns null if no calculator query params are present.
 */
export function parseShareUrl(searchString = '') {
  if (!searchString) return null;
  const params = new URLSearchParams(searchString);
  const biz = params.get('biz');
  const hasAnyParam = ['biz', 'b', 'v', 'r', 'd', 't'].some((k) => params.has(k));
  if (!hasAnyParam) return null;

  const businessTypeId = VALID_BUSINESS_IDS.has(biz) ? biz : null;
  const customBusinessName = (params.get('custom') || '').slice(0, 48);

  const inputs = {};
  if (params.has('b')) {
    inputs.monthlyBookings = sanitizeBoundedNumber(
      params.get('b'),
      CALCULATOR_LIMITS.monthlyBookings.min,
      CALCULATOR_LIMITS.monthlyBookings.max
    );
  }
  if (params.has('v')) {
    inputs.averageBookingValue = sanitizeBoundedNumber(
      params.get('v'),
      CALCULATOR_LIMITS.averageBookingValue.min,
      CALCULATOR_LIMITS.averageBookingValue.max
    );
  }
  if (params.has('r')) {
    inputs.currentNoShowRate = sanitizeBoundedNumber(
      params.get('r'),
      CALCULATOR_LIMITS.currentNoShowRate.min,
      CALCULATOR_LIMITS.currentNoShowRate.max
    );
  }
  if (params.has('d')) {
    inputs.appointmentDurationMinutes = sanitizeBoundedNumber(
      params.get('d'),
      CALCULATOR_LIMITS.appointmentDurationMinutes.min,
      CALCULATOR_LIMITS.appointmentDurationMinutes.max
    );
  }
  if (params.has('t')) {
    inputs.targetNoShowRate = sanitizeBoundedNumber(
      params.get('t'),
      CALCULATOR_LIMITS.targetNoShowRate.min,
      CALCULATOR_LIMITS.targetNoShowRate.max
    );
  }

  return {
    businessTypeId,
    customBusinessName,
    inputs: Object.keys(inputs).length > 0 ? inputs : null,
  };
}

/**
 * Builds a clean shareable URL encoding the user's current scenario.
 */
export function buildShareUrl({ businessTypeId, customBusinessName, inputs }) {
  const url = new URL(window.location.href);
  url.search = '';
  url.hash = 'calculator';

  url.searchParams.set('biz', businessTypeId);
  if (businessTypeId === 'other' && customBusinessName.trim()) {
    url.searchParams.set('custom', customBusinessName.trim());
  }
  url.searchParams.set('b', String(Number(inputs.monthlyBookings) || 0));
  url.searchParams.set('v', String(Number(inputs.averageBookingValue) || 0));
  url.searchParams.set('r', String(Number(inputs.currentNoShowRate) || 0));
  url.searchParams.set('d', String(Number(inputs.appointmentDurationMinutes) || 0));
  url.searchParams.set('t', String(Number(inputs.targetNoShowRate) || 0));

  return url.toString();
}

/**
 * Builds a formatted plain-text summary for copying to clipboard.
 */
export function buildTextSummary({ businessProfile, results }) {
  const labels = businessProfile.metricLabels;
  return [
    `Meeticulous No-Show Cost Report — ${businessProfile.displayName}`,
    `--------------------------------------------------`,
    `Monthly bookings: ${results.monthlyBookings}`,
    `Average booking value: ${formatINR(results.averageBookingValue)}`,
    `Current no-show rate: ${formatPercent(results.currentNoShowRate)}`,
    `Session duration: ${results.appointmentDurationMinutes} mins`,
    `Target no-show rate: ${formatPercent(results.effectiveTargetRate)}`,
    ``,
    `${labels.monthlyLoss.title}: ${formatINR(results.monthlyLoss)}`,
    `${labels.annualLoss.title}: ${formatINR(results.annualLoss)}`,
    `${labels.monthlyMissed.title}: ${formatCount(results.missedAppointmentsMonthly)} / month`,
    `${labels.wastedHours.title}: ${formatHours(results.unusedHoursMonthly)} / month (${formatHours(results.unusedHoursAnnual)} / year)`,
    `${labels.annualRecovery.title}: ${formatINR(results.annualRecovery)} / year`,
    `Sensitivity: Every 1% drop saves ${formatINR(results.perOnePercentAnnualSavings)} / year`,
    ``,
    `Assumptions: Constant booking volume and fee over 12 months; recovered slots are attended and paid.`,
  ].join('\n');
}

function escapeCsvCell(value) {
  const str = String(value ?? '');
  if (/[",\n\r]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

/**
 * Generates an RFC-4180 CSV report containing business profile, inputs,
 * calculated results, and transparency assumptions.
 */
export function buildCsvReport({ businessProfile, results, selectedMetrics }) {
  const labels = businessProfile.metricLabels;
  const rows = [
    ['Section', 'Metric / Field', 'Value', 'Included in Dashboard'],
    ['Profile', 'Business Type', businessProfile.displayName, 'Yes'],
    ['Inputs', businessProfile.inputCopy.bookingsLabel, results.monthlyBookings, 'Input'],
    ['Inputs', businessProfile.inputCopy.valueLabel, `INR ${Math.round(results.averageBookingValue)}`, 'Input'],
    ['Inputs', businessProfile.inputCopy.noShowLabel, `${results.currentNoShowRate}%`, 'Input'],
    ['Inputs', businessProfile.inputCopy.durationLabel, `${results.appointmentDurationMinutes} minutes`, 'Input'],
    ['Inputs', businessProfile.inputCopy.targetLabel, `${results.effectiveTargetRate}%`, 'Input'],
    ['Results', labels.monthlyLoss.title, `INR ${Math.round(results.monthlyLoss)}`, selectedMetrics.includes('monthlyLoss') ? 'Yes' : 'Hidden'],
    ['Results', labels.annualLoss.title, `INR ${Math.round(results.annualLoss)}`, selectedMetrics.includes('annualLoss') ? 'Yes' : 'Hidden'],
    ['Results', labels.monthlyMissed.title, `${formatCount(results.missedAppointmentsMonthly)} / month`, selectedMetrics.includes('monthlyMissed') ? 'Yes' : 'Hidden'],
    ['Results', labels.wastedHours.title, `${formatHours(results.unusedHoursMonthly)} / month (${formatHours(results.unusedHoursAnnual)} / year)`, selectedMetrics.includes('wastedHours') ? 'Yes' : 'Hidden'],
    ['Results', labels.annualRecovery.title, `INR ${Math.round(results.annualRecovery)}`, selectedMetrics.includes('annualRecovery') ? 'Yes' : 'Hidden'],
    ['Results', labels.rateAnalysis.title, `${formatPercent(results.attendedRatePct)} attended (${formatPercent(results.currentNoShowRate)} no-show)`, selectedMetrics.includes('rateAnalysis') ? 'Yes' : 'Hidden'],
    ['Sensitivity', 'Every 1% reduction in no-show rate', `INR ${Math.round(results.perOnePercentAnnualSavings)} / year (${formatCount(results.perOnePercentAnnualAppointments)} slots/yr)`, 'Reference'],
    ['Assumptions', 'Model note', 'Assumes constant monthly booking volume and average fee across 12 months and that recovered slots are attended and paid.', 'Reference'],
  ];

  return rows.map((row) => row.map(escapeCsvCell).join(',')).join('\r\n');
}

/**
 * Triggers a browser file download for the generated CSV report.
 */
export function downloadCsvReport({ businessProfile, results, selectedMetrics }) {
  const csvContent = buildCsvReport({ businessProfile, results, selectedMetrics });
  const blob = new Blob(['\uFEFF' + csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  const slug = businessProfile.id || 'business';
  link.href = url;
  link.setAttribute('download', `meeticulous-no-show-report-${slug}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
