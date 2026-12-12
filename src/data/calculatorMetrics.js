/**
 * Selectable metrics for the customizable results dashboard.
 * Users can toggle any combination as long as at least one remains active.
 */

export const CALCULATOR_METRICS = [
  {
    id: 'monthlyLoss',
    shortLabel: 'Monthly revenue loss',
    description: 'Immediate monthly cashflow leaked from no-shows',
    tone: 'danger',
    iconName: 'TrendingDown',
  },
  {
    id: 'annualLoss',
    shortLabel: 'Annual revenue loss',
    description: '12-month revenue impact if current rate continues',
    tone: 'maroon',
    iconName: 'AlertTriangle',
  },
  {
    id: 'wastedHours',
    shortLabel: 'Wasted working hours',
    description: 'Unbilled calendar time lost every month and year',
    tone: 'warning',
    iconName: 'Clock',
  },
  {
    id: 'annualRecovery',
    shortLabel: 'Potential annual recovery',
    description: 'Estimated revenue saved at your target no-show rate',
    tone: 'success',
    iconName: 'ShieldCheck',
  },
  {
    id: 'monthlyMissed',
    shortLabel: 'Missed appointments / month',
    description: 'Exact number of empty slots in a typical month',
    tone: 'neutral',
    iconName: 'CalendarX',
  },
  {
    id: 'rateAnalysis',
    shortLabel: 'No-show rate analysis',
    description: 'Share of bookings fulfilled vs. missed',
    tone: 'neutral',
    iconName: 'PieChart',
  },
];

export const DEFAULT_SELECTED_METRICS = [
  'monthlyLoss',
  'annualLoss',
  'wastedHours',
  'annualRecovery',
  'monthlyMissed',
];
