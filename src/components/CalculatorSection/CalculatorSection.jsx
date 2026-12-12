import { RotateCcw, Sparkles } from 'lucide-react';
import CalculatorInput from '../CalculatorInput/CalculatorInput';
import MetricSelector from '../MetricSelector/MetricSelector';
import ResultsDashboard from '../ResultsDashboard/ResultsDashboard';
import { CALCULATOR_LIMITS } from '../../utils/calculations';

const DURATION_PRESETS = [
  { label: '30m', value: 30 },
  { label: '45m', value: 45 },
  { label: '60m', value: 60 },
  { label: '90m', value: 90 },
];

export default function CalculatorSection({
  businessProfile,
  inputs,
  results,
  validationErrors,
  hasCustomizedInputs,
  onUpdateField,
  onApplyDefaults,
  selectedMetrics,
  onToggleMetric,
  onRestoreDefaultMetrics,
  onSelectAllMetrics,
  minMetricNotice,
  onDismissNotice,
}) {
  const copy = businessProfile.inputCopy;

  return (
    <section
      id="calculator"
      aria-labelledby="calculator-heading"
      className="scroll-mt-20 bg-[#FBF5F3] px-4 py-10 sm:px-8 sm:py-14"
    >
      <div className="mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#960D32]">
              Step 2 &amp; 3 · Calculate &amp; Customize
            </p>
            <h2
              id="calculator-heading"
              className="mt-1 font-display text-2xl font-extrabold tracking-tight text-[#2B0A14] sm:text-3xl"
            >
              See your {businessProfile.contextPhrase} no-show impact
            </h2>
            <p className="mt-1.5 max-w-2xl text-sm text-[#6B524F]">
              Move any slider or type exact numbers — your personalized results update instantaneously.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {hasCustomizedInputs && (
              <button
                type="button"
                onClick={() => onApplyDefaults(businessProfile.defaults, true)}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[#E8CED4] bg-white px-4 text-xs font-semibold text-[#960D32] shadow-xs transition-colors hover:bg-[#FBE3E8]/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#960D32]"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Load {businessProfile.name} benchmark</span>
              </button>
            )}
          </div>
        </div>

        {/* Responsive Split-Screen Layout */}
        <div className="mt-7 grid items-start gap-6 lg:grid-cols-[0.92fr_1.08fr] lg:gap-8">
          {/* Left Column: Synchronized Inputs */}
          <div
            id="calculator-inputs"
            className="space-y-3.5 rounded-3xl border border-[#E8CED4] bg-[#F5ECEA]/70 p-4 sm:p-5 lg:sticky lg:top-20"
          >
            <div className="flex items-center justify-between px-1">
              <h3 className="font-display text-base font-bold text-[#2B0A14]">
                Your booking numbers
              </h3>
              <span className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold text-[#960D32]">
                <Sparkles className="h-3 w-3" aria-hidden="true" />
                <span>{businessProfile.displayName}</span>
              </span>
            </div>

            <CalculatorInput
              id="calc-monthly-bookings"
              label={copy.bookingsLabel}
              hint={copy.bookingsHint}
              tooltip="Count all confirmed appointments, sessions, or consultations on your calendar in an average month."
              value={inputs.monthlyBookings}
              onChange={(val) => onUpdateField('monthlyBookings', val)}
              min={CALCULATOR_LIMITS.monthlyBookings.min}
              max={CALCULATOR_LIMITS.monthlyBookings.max}
              sliderMax={400}
              step={CALCULATOR_LIMITS.monthlyBookings.step}
              error={validationErrors.monthlyBookings}
            />

            <CalculatorInput
              id="calc-avg-value"
              label={copy.valueLabel}
              hint={copy.valueHint}
              tooltip="Enter the average amount (in ₹) a single completed appointment brings in."
              value={inputs.averageBookingValue}
              onChange={(val) => onUpdateField('averageBookingValue', val)}
              min={CALCULATOR_LIMITS.averageBookingValue.min}
              max={CALCULATOR_LIMITS.averageBookingValue.max}
              sliderMax={10000}
              step={CALCULATOR_LIMITS.averageBookingValue.step}
              prefix="₹"
              error={validationErrors.averageBookingValue}
            />

            <CalculatorInput
              id="calc-noshow-rate"
              label={copy.noShowLabel}
              hint={copy.noShowHint}
              tooltip="Many appointment businesses without upfront payment or reminders experience 10–30% no-shows."
              value={inputs.currentNoShowRate}
              onChange={(val) => onUpdateField('currentNoShowRate', val)}
              min={CALCULATOR_LIMITS.currentNoShowRate.min}
              max={CALCULATOR_LIMITS.currentNoShowRate.max}
              step={CALCULATOR_LIMITS.currentNoShowRate.step}
              suffix="%"
              error={validationErrors.currentNoShowRate}
            />

            <CalculatorInput
              id="calc-duration"
              label={copy.durationLabel}
              hint={copy.durationHint}
              tooltip="Optional: enter 0 if you only want financial metrics. Used to calculate unused working hours."
              value={inputs.appointmentDurationMinutes}
              onChange={(val) => onUpdateField('appointmentDurationMinutes', val)}
              min={CALCULATOR_LIMITS.appointmentDurationMinutes.min}
              max={CALCULATOR_LIMITS.appointmentDurationMinutes.max}
              sliderMax={180}
              step={CALCULATOR_LIMITS.appointmentDurationMinutes.step}
              suffix="min"
              presets={DURATION_PRESETS}
              error={validationErrors.appointmentDurationMinutes}
            />

            <CalculatorInput
              id="calc-target-rate"
              label={copy.targetLabel}
              hint={copy.targetHint}
              tooltip="Prepaid bookings with automated WhatsApp reminders often bring no-shows down near 3–5%."
              value={inputs.targetNoShowRate}
              onChange={(val) => onUpdateField('targetNoShowRate', val)}
              min={CALCULATOR_LIMITS.targetNoShowRate.min}
              max={CALCULATOR_LIMITS.targetNoShowRate.max}
              step={CALCULATOR_LIMITS.targetNoShowRate.step}
              suffix="%"
              error={validationErrors.targetNoShowRate}
            />
          </div>

          {/* Right Column: Metric Selector + Live Results Dashboard */}
          <div className="space-y-4">
            <MetricSelector
              selectedMetrics={selectedMetrics}
              onToggleMetric={onToggleMetric}
              onRestoreDefaults={onRestoreDefaultMetrics}
              onSelectAll={onSelectAllMetrics}
              minMetricNotice={minMetricNotice}
              onDismissNotice={onDismissNotice}
            />

            <ResultsDashboard
              businessProfile={businessProfile}
              selectedMetrics={selectedMetrics}
              results={results}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
