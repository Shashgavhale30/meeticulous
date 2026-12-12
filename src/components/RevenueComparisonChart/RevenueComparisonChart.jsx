import { formatCount, formatINR, formatPercent } from '../../utils/currencyFormatter';

/**
 * Simple, clear horizontal comparison of current vs. target no-show impact
 * and estimated annual revenue recovery.
 */
export default function RevenueComparisonChart({ results }) {
  const {
    currentNoShowRate,
    effectiveTargetRate,
    targetExceedsCurrent,
    annualLoss,
    annualRecovery,
    residualAnnualLoss,
    recoverySharePct,
    perOnePercentAnnualSavings,
    perOnePercentAnnualAppointments,
  } = results;

  const maxAnnual = Math.max(annualLoss, 1);
  const recoveryBarPct = Math.min(100, Math.max(0, (annualRecovery / maxAnnual) * 100));
  const residualBarPct = Math.min(100, Math.max(0, (residualAnnualLoss / maxAnnual) * 100));

  return (
    <section
      aria-label="Current vs target no-show impact comparison"
      className="rounded-2xl border border-[#E8CED4] bg-white p-4.5 sm:p-5"
    >
      <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h4 className="font-display text-base font-bold text-[#2B0A14]">
            Current vs. Target No-Show Impact
          </h4>
          <p className="text-xs text-[#6B524F]">
            Reducing your rate from {formatPercent(currentNoShowRate)} to{' '}
            {formatPercent(effectiveTargetRate)}
          </p>
        </div>
        <span className="inline-flex w-fit items-center rounded-full bg-[#DCFCE7] px-3 py-1 text-xs font-bold text-[#15803D]">
          {formatPercent(recoverySharePct)} of annual loss recoverable
        </span>
      </div>

      {/* Rate comparison track */}
      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-[#F3E1E5] bg-[#FBF5F3] p-3">
          <div className="flex items-center justify-between text-xs font-semibold text-[#432A2E]">
            <span>Current no-show rate</span>
            <span className="font-display text-sm font-bold text-[#960D32]">
              {formatPercent(currentNoShowRate)}
            </span>
          </div>
          <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-[#F3E1E5]">
            <div
              className="h-full rounded-full bg-[#960D32] transition-all duration-300"
              style={{ width: `${Math.min(100, currentNoShowRate)}%` }}
            />
          </div>
        </div>

        <div className="rounded-xl border border-[#BBF7D0] bg-[#F0FDF4]/70 p-3">
          <div className="flex items-center justify-between text-xs font-semibold text-[#166534]">
            <span>Target no-show rate</span>
            <span className="font-display text-sm font-bold text-[#15803D]">
              {formatPercent(effectiveTargetRate)}
            </span>
          </div>
          <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-[#DCFCE7]">
            <div
              className="h-full rounded-full bg-[#15803D] transition-all duration-300"
              style={{ width: `${Math.min(100, effectiveTargetRate)}%` }}
            />
          </div>
        </div>
      </div>

      {/* Annual rupee breakdown */}
      <div className="mt-4 space-y-2.5">
        <div>
          <div className="flex items-center justify-between text-xs font-semibold">
            <span className="text-[#432A2E]">Current annual loss</span>
            <span className="font-display font-bold text-[#960D32]">
              {formatINR(annualLoss)}
            </span>
          </div>
          <div className="mt-1.5 h-3 w-full overflow-hidden rounded-full bg-[#F3E1E5]">
            <div
              className="h-full rounded-full bg-[#960D32] transition-all duration-300"
              style={{ width: annualLoss > 0 ? '100%' : '0%' }}
            />
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between text-xs font-semibold">
            <span className="text-[#166534]">Estimated annual recovery</span>
            <span className="font-display font-bold text-[#15803D]">
              +{formatINR(annualRecovery)}
            </span>
          </div>
          <div className="mt-1.5 h-3 w-full overflow-hidden rounded-full bg-[#DCFCE7]">
            <div
              className="h-full rounded-full bg-[#15803D] transition-all duration-300"
              style={{ width: `${recoveryBarPct}%` }}
            />
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between text-xs font-semibold">
            <span className="text-[#6B524F]">Remaining annual loss at target rate</span>
            <span className="font-display font-bold text-[#432A2E]">
              {formatINR(residualAnnualLoss)}
            </span>
          </div>
          <div className="mt-1.5 h-3 w-full overflow-hidden rounded-full bg-[#F5ECEA]">
            <div
              className="h-full rounded-full bg-[#A8898E] transition-all duration-300"
              style={{ width: `${residualBarPct}%` }}
            />
          </div>
        </div>
      </div>

      {targetExceedsCurrent && (
        <p className="mt-3 rounded-xl border border-[#FDE68A] bg-[#FEF3C7]/70 px-3 py-2 text-xs font-medium text-[#92400E]">
          Your target no-show rate is higher than your current rate, so estimated recovery is clamped to ₹0. Lower the target rate below {formatPercent(currentNoShowRate)} to model savings.
        </p>
      )}

      {/* 1% sensitivity micro-insight */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#F3E1E5] bg-[#FBF5F3] px-3.5 py-2.5 text-xs text-[#432A2E]">
        <span>
          Every <strong className="font-bold text-[#960D32]">1% drop</strong> in your no-show rate protects
        </span>
        <span className="font-display font-bold text-[#2B0A14]">
          {formatINR(perOnePercentAnnualSavings)}/yr · {formatCount(perOnePercentAnnualAppointments)} slots/yr
        </span>
      </div>
    </section>
  );
}
