import { useState } from 'react';
import {
  TrendingDown,
  AlertTriangle,
  Clock,
  ShieldCheck,
  CalendarX,
  PieChart,
  Info,
  ArrowDown,
  Check,
  Download,
  FileSpreadsheet,
} from 'lucide-react';
import ResultCard from '../ResultCard/ResultCard';
import RevenueComparisonChart from '../RevenueComparisonChart/RevenueComparisonChart';
import {
  formatINR,
  formatCount,
  formatHours,
  formatPercent,
} from '../../utils/currencyFormatter';
import { downloadCsvReport } from '../../utils/exportReport';

export default function ResultsDashboard({
  businessProfile,
  selectedMetrics,
  results,
}) {
  const [downloadedCsv, setDownloadedCsv] = useState(false);
  const labels = businessProfile.metricLabels;

  const handleQuickCsv = () => {
    downloadCsvReport({
      businessProfile,
      results,
      selectedMetrics,
    });
    setDownloadedCsv(true);
    window.setTimeout(() => setDownloadedCsv(false), 2200);
  };

  const cards = [
    {
      id: 'monthlyLoss',
      icon: TrendingDown,
      title: labels.monthlyLoss.title,
      subtitle: labels.monthlyLoss.subtitle,
      rawValue: results.monthlyLoss,
      formatter: formatINR,
      badgeText: `${formatCount(results.missedAppointmentsMonthly)} missed/mo`,
      tone: 'danger',
    },
    {
      id: 'annualLoss',
      icon: AlertTriangle,
      title: labels.annualLoss.title,
      subtitle: labels.annualLoss.subtitle,
      rawValue: results.annualLoss,
      formatter: formatINR,
      badgeText: `${formatCount(results.missedAppointmentsAnnual)} missed/yr`,
      tone: 'maroon',
    },
    {
      id: 'wastedHours',
      icon: Clock,
      title: labels.wastedHours.title,
      subtitle: `${labels.wastedHours.subtitle} (at ${results.appointmentDurationMinutes} mins/slot)`,
      rawValue: results.unusedHoursMonthly,
      formatter: formatHours,
      secondaryLine: `${formatHours(results.unusedHoursAnnual)} wasted per year`,
      badgeText: 'Time loss',
      tone: 'warning',
    },
    {
      id: 'annualRecovery',
      icon: ShieldCheck,
      title: labels.annualRecovery.title,
      subtitle: labels.annualRecovery.subtitle,
      rawValue: results.annualRecovery,
      formatter: formatINR,
      secondaryLine: `${formatINR(results.monthlyRecovery)}/mo saved · ${formatCount(
        results.recoveredAppointmentsMonthly
      )} slots/mo retained`,
      badgeText: `At ${formatPercent(results.effectiveTargetRate)} target`,
      tone: 'success',
    },
    {
      id: 'monthlyMissed',
      icon: CalendarX,
      title: labels.monthlyMissed.title,
      subtitle: labels.monthlyMissed.subtitle,
      rawValue: results.missedAppointmentsMonthly,
      formatter: (val) => `${formatCount(val)} slots`,
      secondaryLine: `${formatCount(results.missedAppointmentsAnnual)} missed slots per year`,
      badgeText: 'Monthly volume',
      tone: 'neutral',
    },
    {
      id: 'rateAnalysis',
      icon: PieChart,
      title: labels.rateAnalysis.title,
      subtitle: labels.rateAnalysis.subtitle,
      rawValue: results.attendedRatePct,
      formatter: formatPercent,
      secondaryLine: `${formatPercent(results.currentNoShowRate)} no-show · ${formatPercent(
        results.revenueAtRiskPct
      )} of booked revenue at risk`,
      badgeText: 'Attendance rate',
      tone: 'neutral',
    },
  ];

  const visibleCards = cards.filter((card) => selectedMetrics.includes(card.id));

  return (
    <div id="results-dashboard" className="scroll-mt-24 space-y-4">
      {/* Screen-reader live summary */}
      <div className="sr-only" aria-live="polite" aria-atomic="true">
        Updated results for {businessProfile.displayName}: Monthly loss{' '}
        {formatINR(results.monthlyLoss)}, annual loss {formatINR(results.annualLoss)},
        estimated annual recovery {formatINR(results.annualRecovery)}.
      </div>

      {/* Selected KPI Cards Grid */}
      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
        {visibleCards.map((card, idx) => (
          <ResultCard
            key={card.id}
            icon={card.icon}
            title={card.title}
            subtitle={card.subtitle}
            rawValue={card.rawValue}
            formatter={card.formatter}
            secondaryLine={card.secondaryLine}
            badgeText={card.badgeText}
            tone={card.tone}
            featured={visibleCards.length % 2 === 1 && idx === visibleCards.length - 1}
          />
        ))}
      </div>

      {/* Visual comparison of Current vs Target & Recovery */}
      <RevenueComparisonChart results={results} />

      {/* Personalized Report Invitation Banner */}
      <div className="rounded-2xl border border-[#960D32]/25 bg-gradient-to-r from-[#FFF5F7] via-white to-[#FBF5F3] p-4 sm:p-5">
        <div className="flex flex-col gap-3.5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#960D32] text-white">
              <FileSpreadsheet className="h-4.5 w-4.5" aria-hidden="true" />
            </span>
            <div>
              <p className="font-display text-sm font-extrabold text-[#2B0A14] sm:text-base">
                Your personalized {businessProfile.displayName} report is ready
              </p>
              <p className="mt-0.5 text-xs leading-relaxed text-[#6B524F]">
                Don&apos;t lose these numbers when you close the tab — visit your full report to review the line-by-line breakdown, print a PDF, or download a CSV baseline for your team.
              </p>
            </div>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-2">
            <a
              href="#no-show-report"
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full bg-[#960D32] px-4 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-[#7A0A28] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#960D32] focus-visible:ring-offset-1"
            >
              <span>Visit Full Report</span>
              <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={handleQuickCsv}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[#E8CED4] bg-white px-3.5 text-xs font-semibold text-[#2B0A14] transition-colors hover:border-[#960D32]/50 hover:text-[#960D32] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#960D32]"
            >
              {downloadedCsv ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#15803D]" aria-hidden="true" />
                  <span className="text-[#15803D]">Downloaded CSV</span>
                </>
              ) : (
                <>
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Download CSV</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Visible Calculation Assumptions */}
      <div className="rounded-2xl border border-[#E8CED4] bg-white/80 p-4 text-xs leading-relaxed text-[#6B524F]">
        <div className="flex items-start gap-2.5">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#960D32]" aria-hidden="true" />
          <div>
            <p className="font-semibold text-[#2B0A14]">Calculation assumptions &amp; transparency</p>
            <p className="mt-1">
              Estimates assume your monthly booking volume ({results.monthlyBookings}) and average booking value ({formatINR(results.averageBookingValue)}) stay constant across 12 months, and that slots recovered between{' '}
              {formatPercent(results.currentNoShowRate)} and{' '}
              {formatPercent(results.effectiveTargetRate)} are attended and paid for. Actual recovery varies by client commitment and reminder adoption.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
