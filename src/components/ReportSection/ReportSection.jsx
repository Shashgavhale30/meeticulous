import { useState } from 'react';
import {
  Check,
  Copy,
  Download,
  FileSpreadsheet,
  Link2,
  Printer,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import {
  formatCount,
  formatHours,
  formatINR,
  formatPercent,
} from '../../utils/currencyFormatter';
import {
  buildShareUrl,
  buildTextSummary,
  downloadCsvReport,
} from '../../utils/exportReport';

async function copyToClipboard(text) {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text);
    return;
  }
  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.opacity = '0';
  document.body.appendChild(textarea);
  textarea.select();
  document.execCommand('copy');
  document.body.removeChild(textarea);
}

function getRateSignal(rate) {
  if (rate <= 0) {
    return {
      label: 'Zero No-Shows Entered',
      badgeClass: 'bg-[#DCFCE7] text-[#15803D] border-[#BBF7D0]',
      note: 'You currently have 0% no-shows entered. Keep preventive reminders active as volume grows.',
    };
  }
  if (rate < 10) {
    return {
      label: 'Low Leakage · Room to Optimize',
      badgeClass: 'bg-[#FEF3C7] text-[#92400E] border-[#FDE68A]',
      note: 'Your no-show rate is below the typical 10–30% service range, yet small reductions still compound meaningfully over 12 months.',
    };
  }
  if (rate < 20) {
    return {
      label: 'Moderate Revenue Leakage',
      badgeClass: 'bg-[#FBE3E8] text-[#960D32] border-[#F5C2CD]',
      note: 'A meaningful share of your calendar is going unpaid. Automated reminders and upfront booking payments target this gap directly.',
    };
  }
  return {
    label: 'High Revenue Leakage Alert',
    badgeClass: 'bg-[#FEE2E2] text-[#B91C1C] border-[#FECACA]',
    note: 'At 20%+ no-shows, unconfirmed slots are heavily reducing your monthly income and capacity.',
  };
}

export default function ReportSection({
  businessProfile,
  businessTypeId,
  customBusinessName,
  inputs,
  selectedMetrics,
  results,
}) {
  const [feedback, setFeedback] = useState(null); // 'csv' | 'summary' | 'link' | null
  const labels = businessProfile.metricLabels;
  const signal = getRateSignal(results.currentNoShowRate);

  const generatedDate = new Intl.DateTimeFormat('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(new Date());

  const triggerFeedback = (key) => {
    setFeedback(key);
    window.setTimeout(() => {
      setFeedback((curr) => (curr === key ? null : curr));
    }, 2200);
  };

  const handleDownloadCsv = () => {
    downloadCsvReport({
      businessProfile,
      results,
      selectedMetrics,
    });
    triggerFeedback('csv');
  };

  const handleCopySummary = async () => {
    try {
      await copyToClipboard(buildTextSummary({ businessProfile, results }));
      triggerFeedback('summary');
    } catch {
      // Ignore clipboard restrictions
    }
  };

  const handleCopyLink = async () => {
    try {
      const shareUrl = buildShareUrl({
        businessTypeId,
        customBusinessName,
        inputs,
      });
      window.history.replaceState(null, '', shareUrl);
      await copyToClipboard(shareUrl);
      triggerFeedback('link');
    } catch {
      // Ignore clipboard restrictions
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const reportRows = [
    {
      label: businessProfile.inputCopy.bookingsLabel,
      value: `${results.monthlyBookings} / month`,
      detail: `${results.monthlyBookings * 12} scheduled per year`,
    },
    {
      label: businessProfile.inputCopy.valueLabel,
      value: formatINR(results.averageBookingValue),
      detail: 'Average value per attended appointment',
    },
    {
      label: labels.monthlyMissed.title,
      value: `${formatCount(results.missedAppointmentsMonthly)} / month`,
      detail: `${formatCount(results.missedAppointmentsAnnual)} missed per year (${formatPercent(
        results.currentNoShowRate
      )})`,
    },
    {
      label: labels.monthlyLoss.title,
      value: formatINR(results.monthlyLoss),
      detail: 'Monthly unbilled loss from missed slots',
    },
    {
      label: labels.annualLoss.title,
      value: formatINR(results.annualLoss),
      detail: `${formatPercent(results.revenueAtRiskPct)} of scheduled annual revenue`,
      highlight: 'loss',
    },
    {
      label: labels.wastedHours.title,
      value: `${formatHours(results.unusedHoursMonthly)} / month`,
      detail: `${formatHours(results.unusedHoursAnnual)} / year at ${
        results.appointmentDurationMinutes
      } min average duration`,
    },
    {
      label: labels.annualRecovery.title,
      value: formatINR(results.annualRecovery),
      detail: `At ${formatPercent(results.effectiveTargetRate)} target rate (${formatCount(
        results.recoveredAppointmentsMonthly
      )} slots/mo retained)`,
      highlight: 'recovery',
    },
    {
      label: '1% rate-improvement sensitivity',
      value: `${formatINR(results.perOnePercentAnnualSavings)} / year`,
      detail: `${formatCount(results.perOnePercentAnnualAppointments)} appointments protected per 1% drop`,
    },
  ];

  return (
    <section
      id="no-show-report"
      aria-labelledby="report-section-heading"
      className="scroll-mt-20 border-t border-[#F3E1E5] bg-white px-4 py-12 sm:px-8 sm:py-16"
    >
      <div className="mx-auto max-w-6xl">
        {/* Why Visit This Report Section */}
        <div className="no-print flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-[#F5C2CD] bg-[#FBE3E8] px-3.5 py-1 text-xs font-bold text-[#960D32]">
              <FileSpreadsheet className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Personalized Impact Report</span>
            </div>
            <h2
              id="report-section-heading"
              className="mt-2.5 font-display text-2xl font-extrabold tracking-tight text-[#2B0A14] sm:text-4xl"
            >
              Your {businessProfile.displayName} No-Show Report
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#432A2E] sm:text-base">
              Quick estimates are easy to forget once you close a tab. Keep this structured baseline to compare month-over-month progress, align with your partners or staff, and track how much revenue you reclaim as your no-show rate drops.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handleDownloadCsv}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#960D32] px-5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#7A0A28] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#960D32] focus-visible:ring-offset-2"
            >
              {feedback === 'csv' ? (
                <>
                  <Check className="h-4 w-4" aria-hidden="true" />
                  <span>Downloaded CSV</span>
                </>
              ) : (
                <>
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download CSV Report</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-[#E8CED4] bg-[#FBF5F3] px-4 text-sm font-semibold text-[#2B0A14] transition-colors hover:border-[#960D32]/50 hover:text-[#960D32] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#960D32]"
            >
              <Printer className="h-4 w-4 text-[#960D32]" aria-hidden="true" />
              <span>Print / Save PDF</span>
            </button>
          </div>
        </div>

        {/* Structured Diagnostic Report Document */}
        <article
          aria-label="Personalized no-show financial report"
          className="mt-7 overflow-hidden rounded-3xl border border-[#E8CED4] bg-[#FBF5F3] shadow-[0_14px_40px_-24px_rgba(43,10,20,0.22)]"
        >
          {/* Report Top Banner */}
          <div className="flex flex-col gap-3 border-b border-[#E8CED4] bg-white px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#960D32] text-white">
                <Sparkles className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#6B524F]">
                  Meeticulous Diagnostic · {generatedDate}
                </p>
                <h3 className="font-display text-lg font-extrabold text-[#2B0A14] sm:text-xl">
                  Baseline Assessment for {businessProfile.displayName}
                </h3>
              </div>
            </div>

            <span
              className={`inline-flex w-fit items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold ${signal.badgeClass}`}
            >
              <TrendingUp className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{signal.label}</span>
            </span>
          </div>

          <div className="p-5 sm:p-8">
            {/* Signal context */}
            <p className="rounded-2xl border border-[#E8CED4] bg-white px-4 py-3 text-xs leading-relaxed text-[#432A2E] sm:text-sm">
              {signal.note}
            </p>

            {/* 3-Card Executive Summary */}
            <div className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-3">
              <div className="rounded-2xl border border-[#F5C2CD] bg-white p-4">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#6B524F]">
                  Annual Revenue at Risk
                </p>
                <p className="mt-1 font-display text-2xl font-extrabold text-[#960D32] sm:text-3xl">
                  {formatINR(results.annualLoss)}
                </p>
                <p className="mt-1 text-xs text-[#6B524F]">
                  {formatCount(results.missedAppointmentsAnnual)} missed slots / year
                </p>
              </div>

              <div className="rounded-2xl border border-[#FDE68A] bg-white p-4">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#6B524F]">
                  Unused Calendar Time
                </p>
                <p className="mt-1 font-display text-2xl font-extrabold text-[#92400E] sm:text-3xl">
                  {formatHours(results.unusedHoursAnnual)}
                </p>
                <p className="mt-1 text-xs text-[#6B524F]">
                  {formatHours(results.unusedHoursMonthly)} left unbilled every month
                </p>
              </div>

              <div className="rounded-2xl border border-[#BBF7D0] bg-[#F0FDF4] p-4">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#166534]">
                  Projected Annual Recovery
                </p>
                <p className="mt-1 font-display text-2xl font-extrabold text-[#15803D] sm:text-3xl">
                  +{formatINR(results.annualRecovery)}
                </p>
                <p className="mt-1 text-xs text-[#166534]">
                  If rate improves from {formatPercent(results.currentNoShowRate)} to{' '}
                  {formatPercent(results.effectiveTargetRate)}
                </p>
              </div>
            </div>

            {/* Line-item Breakdown Table */}
            <div className="mt-6 overflow-hidden rounded-2xl border border-[#E8CED4] bg-white">
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="border-b border-[#F3E1E5] bg-[#FBF5F3] text-[11px] font-bold uppercase tracking-wider text-[#6B524F]">
                    <th scope="col" className="px-4 py-3 sm:px-5">
                      Metric / Parameter
                    </th>
                    <th scope="col" className="px-4 py-3 text-right sm:px-5">
                      Your Figure
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F3E1E5] text-sm">
                  {reportRows.map((row) => (
                    <tr key={row.label} className="align-top">
                      <td className="px-4 py-3 sm:px-5">
                        <p className="font-semibold text-[#2B0A14]">{row.label}</p>
                        <p className="mt-0.5 text-xs text-[#6B524F]">{row.detail}</p>
                      </td>
                      <td
                        className={`whitespace-nowrap px-4 py-3 text-right font-display text-sm font-extrabold sm:px-5 sm:text-base ${
                          row.highlight === 'loss'
                            ? 'text-[#960D32]'
                            : row.highlight === 'recovery'
                            ? 'text-[#15803D]'
                            : 'text-[#2B0A14]'
                        }`}
                      >
                        {row.value}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Report Footer Actions + Transparency */}
            <div className="mt-5 flex flex-col gap-4 border-t border-[#E8CED4] pt-5 sm:flex-row sm:items-center sm:justify-between">
              <p className="max-w-xl text-[11px] leading-relaxed text-[#6B524F]">
                Report basis: Assumes constant monthly volume ({results.monthlyBookings}) and average booking value ({formatINR(results.averageBookingValue)}) across 12 months. Exported CSV files are generated locally in your browser.
              </p>

              <div className="no-print flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleCopySummary}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[#E8CED4] bg-white px-4 text-xs font-semibold text-[#2B0A14] transition-colors hover:border-[#960D32]/50 hover:text-[#960D32] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#960D32]"
                >
                  {feedback === 'summary' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#15803D]" aria-hidden="true" />
                      <span className="text-[#15803D]">Summary copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy summary</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[#E8CED4] bg-white px-4 text-xs font-semibold text-[#2B0A14] transition-colors hover:border-[#960D32]/50 hover:text-[#960D32] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#960D32]"
                >
                  {feedback === 'link' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#15803D]" aria-hidden="true" />
                      <span className="text-[#15803D]">Link copied</span>
                    </>
                  ) : (
                    <>
                      <Link2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy share link</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
