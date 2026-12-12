import { Check, RotateCcw, Sliders } from 'lucide-react';
import { CALCULATOR_METRICS } from '../../data/calculatorMetrics';

export default function MetricSelector({
  selectedMetrics,
  onToggleMetric,
  onRestoreDefaults,
  onSelectAll,
  minMetricNotice,
  onDismissNotice,
}) {
  return (
    <div className="rounded-2xl border border-[#E8CED4] bg-white p-4 sm:p-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <Sliders className="h-4 w-4 text-[#960D32]" aria-hidden="true" />
            <h3 className="font-display text-lg font-bold text-[#2B0A14]">
              Your business. Your insights.
            </h3>
          </div>
          <p className="mt-0.5 text-xs text-[#6B524F]">
            Choose the metrics that matter most to you ({selectedMetrics.length} of{' '}
            {CALCULATOR_METRICS.length} shown).
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onSelectAll}
            className="inline-flex min-h-[34px] items-center rounded-full border border-[#E8CED4] bg-[#FBF5F3] px-3 text-xs font-semibold text-[#432A2E] transition-colors hover:border-[#960D32]/40 hover:text-[#960D32] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#960D32]"
          >
            Select all
          </button>
          <button
            type="button"
            onClick={onRestoreDefaults}
            className="inline-flex min-h-[34px] items-center gap-1.5 rounded-full border border-[#E8CED4] bg-white px-3 text-xs font-semibold text-[#960D32] transition-colors hover:bg-[#FBE3E8]/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#960D32]"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Restore defaults</span>
          </button>
        </div>
      </div>

      <div
        role="group"
        aria-label="Customize displayed metrics"
        className="mt-3.5 flex flex-wrap gap-2"
      >
        {CALCULATOR_METRICS.map((metric) => {
          const isActive = selectedMetrics.includes(metric.id);
          return (
            <button
              key={metric.id}
              type="button"
              role="checkbox"
              aria-checked={isActive}
              onClick={() => onToggleMetric(metric.id)}
              title={metric.description}
              className={`inline-flex min-h-[38px] items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#960D32] focus-visible:ring-offset-1 ${
                isActive
                  ? 'border-[#960D32] bg-[#960D32] text-white shadow-xs'
                  : 'border-[#E8CED4] bg-[#FBF5F3] text-[#432A2E] hover:border-[#960D32]/45 hover:bg-white hover:text-[#960D32]'
              }`}
            >
              <span
                aria-hidden="true"
                className={`flex h-4 w-4 items-center justify-center rounded-full border ${
                  isActive
                    ? 'border-white/40 bg-white text-[#960D32]'
                    : 'border-[#C9A6AE] bg-white'
                }`}
              >
                {isActive && <Check className="h-2.5 w-2.5 stroke-[3]" />}
              </span>
              <span>{metric.shortLabel}</span>
            </button>
          );
        })}
      </div>

      {minMetricNotice && (
        <div
          role="status"
          className="mt-3 flex items-center justify-between gap-2 rounded-xl border border-[#F5C2CD] bg-[#FBE3E8]/70 px-3 py-2 text-xs font-medium text-[#7A0A28]"
        >
          <span>At least one metric must remain selected so your dashboard stays visible.</span>
          <button
            type="button"
            onClick={onDismissNotice}
            className="shrink-0 font-bold underline hover:no-underline"
          >
            Got it
          </button>
        </div>
      )}
    </div>
  );
}
