import { useState, useId } from 'react';
import { HelpCircle } from 'lucide-react';

/**
 * Reusable synchronized slider + numeric input control with inline validation
 * and an accessible tooltip.
 */
export default function CalculatorInput({
  id,
  label,
  hint,
  tooltip,
  value,
  onChange,
  min,
  max,
  step = 1,
  prefix,
  suffix,
  error,
  presets,
  sliderMax,
}) {
  const [showTooltip, setShowTooltip] = useState(false);
  const generatedId = useId();
  const inputId = id || generatedId;
  const errorId = `${inputId}-error`;
  const tooltipId = `${inputId}-tooltip`;

  const effectiveSliderMax = sliderMax ?? max;
  const numericValue = Number(value);
  const clampedForSlider = Number.isFinite(numericValue)
    ? Math.min(effectiveSliderMax, Math.max(min, numericValue))
    : min;
  const progressPct =
    effectiveSliderMax > min
      ? ((clampedForSlider - min) / (effectiveSliderMax - min)) * 100
      : 0;

  return (
    <div className="rounded-2xl border border-[#F3E1E5] bg-white p-4 transition-colors focus-within:border-[#960D32]/50 sm:p-4.5">
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5">
            <label
              htmlFor={inputId}
              className="text-sm font-bold text-[#2B0A14]"
            >
              {label}
            </label>
            {tooltip && (
              <div className="relative">
                <button
                  type="button"
                  aria-label={`More info about ${label}`}
                  aria-expanded={showTooltip}
                  aria-describedby={showTooltip ? tooltipId : undefined}
                  onClick={() => setShowTooltip((prev) => !prev)}
                  onMouseEnter={() => setShowTooltip(true)}
                  onMouseLeave={() => setShowTooltip(false)}
                  onFocus={() => setShowTooltip(true)}
                  onBlur={() => setShowTooltip(false)}
                  className="inline-flex h-6 w-6 items-center justify-center rounded-full text-[#6B524F] transition-colors hover:bg-[#FBE3E8] hover:text-[#960D32] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#960D32]"
                >
                  <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
                {showTooltip && (
                  <div
                    id={tooltipId}
                    role="tooltip"
                    className="absolute bottom-full left-1/2 z-30 mb-2 w-56 -translate-x-1/2 rounded-xl border border-[#E8CED4] bg-[#2B0A14] p-2.5 text-[11px] font-normal leading-relaxed text-white shadow-lg sm:w-64"
                  >
                    {tooltip}
                  </div>
                )}
              </div>
            )}
          </div>
          {hint && (
            <p className="mt-0.5 text-xs leading-snug text-[#6B524F]">{hint}</p>
          )}
        </div>

        {/* Editable numeric box */}
        <div
          className={`flex w-[124px] shrink-0 items-center gap-1 rounded-xl border px-3 py-2 transition-colors sm:w-[134px] ${
            error
              ? 'border-[#DC2626] bg-[#FEF2F2]'
              : 'border-[#E8CED4] bg-[#FBF5F3]/70 focus-within:border-[#960D32] focus-within:bg-white focus-within:ring-2 focus-within:ring-[#960D32]/20'
          }`}
        >
          {prefix && (
            <span className="text-sm font-semibold text-[#6B524F]" aria-hidden="true">
              {prefix}
            </span>
          )}
          <input
            id={inputId}
            type="number"
            inputMode="decimal"
            min={min}
            max={max}
            step={step}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? errorId : undefined}
            className="w-full min-w-0 border-0 bg-transparent p-0 text-right font-display text-base font-bold text-[#2B0A14] outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
          />
          {suffix && (
            <span className="shrink-0 text-xs font-semibold text-[#6B524F]" aria-hidden="true">
              {suffix}
            </span>
          )}
        </div>
      </div>

      {/* Synchronized Range Slider */}
      <div className="mt-3.5">
        <input
          type="range"
          min={min}
          max={effectiveSliderMax}
          step={step}
          value={clampedForSlider}
          onChange={(e) => onChange(e.target.value)}
          aria-label={`${label} slider`}
          className="mt-slider"
          style={{
            background: `linear-gradient(to right, #960D32 0%, #960D32 ${progressPct}%, #F3E1E5 ${progressPct}%, #F3E1E5 100%)`,
          }}
        />
        <div className="mt-1.5 flex items-center justify-between text-[11px] font-medium text-[#6B524F]">
          <span>
            {prefix || ''}
            {min}
            {suffix ? ` ${suffix}` : ''}
          </span>
          <span>
            {prefix || ''}
            {effectiveSliderMax.toLocaleString('en-IN')}
            {suffix ? ` ${suffix}` : ''}
            {max > effectiveSliderMax ? '+' : ''}
          </span>
        </div>
      </div>

      {/* Optional quick presets (e.g., session durations) */}
      {presets && presets.length > 0 && (
        <div className="mt-2.5 flex flex-wrap gap-1.5">
          {presets.map((preset) => {
            const active = Number(value) === preset.value;
            return (
              <button
                key={preset.value}
                type="button"
                onClick={() => onChange(String(preset.value))}
                className={`rounded-full border px-2.5 py-1 text-[11px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#960D32] ${
                  active
                    ? 'border-[#960D32] bg-[#960D32] text-white'
                    : 'border-[#E8CED4] bg-[#FBF5F3] text-[#432A2E] hover:border-[#960D32]/50 hover:text-[#960D32]'
                }`}
              >
                {preset.label}
              </button>
            );
          })}
        </div>
      )}

      {error && (
        <p id={errorId} role="alert" className="mt-2 text-xs font-medium text-[#DC2626]">
          {error}
        </p>
      )}
    </div>
  );
}
