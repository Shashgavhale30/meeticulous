import { useEffect, useRef, useState } from 'react';

/**
 * Smoothly interpolates numeric KPI values while respecting prefers-reduced-motion.
 */
function useAnimatedNumber(targetValue, duration = 220) {
  const [displayValue, setDisplayValue] = useState(targetValue);
  const previousRef = useRef(targetValue);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion || !Number.isFinite(targetValue)) {
      previousRef.current = targetValue;
      setDisplayValue(targetValue);
      return undefined;
    }

    const startValue = previousRef.current;
    if (startValue === targetValue) return undefined;

    let rafId = 0;
    const startTime = performance.now();

    const step = (now) => {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const next = startValue + (targetValue - startValue) * eased;
      setDisplayValue(next);
      if (t < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        previousRef.current = targetValue;
        setDisplayValue(targetValue);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [targetValue, duration]);

  return displayValue;
}

const TONE_STYLES = {
  maroon: {
    card: 'border-[#960D32]/30 bg-gradient-to-br from-[#FFF5F7] to-white',
    iconBox: 'bg-[#960D32] text-white',
    value: 'text-[#960D32]',
    badge: 'bg-[#FBE3E8] text-[#960D32]',
  },
  danger: {
    card: 'border-[#FECACA] bg-white',
    iconBox: 'bg-[#FEE2E2] text-[#DC2626]',
    value: 'text-[#B91C1C]',
    badge: 'bg-[#FEE2E2] text-[#B91C1C]',
  },
  warning: {
    card: 'border-[#FDE68A] bg-white',
    iconBox: 'bg-[#FEF3C7] text-[#B45309]',
    value: 'text-[#92400E]',
    badge: 'bg-[#FEF3C7] text-[#92400E]',
  },
  success: {
    card: 'border-[#BBF7D0] bg-gradient-to-br from-[#F0FDF4] to-white',
    iconBox: 'bg-[#15803D] text-white',
    value: 'text-[#15803D]',
    badge: 'bg-[#DCFCE7] text-[#15803D]',
  },
  neutral: {
    card: 'border-[#E8CED4] bg-white',
    iconBox: 'bg-[#F5ECEA] text-[#432A2E]',
    value: 'text-[#2B0A14]',
    badge: 'bg-[#F5ECEA] text-[#432A2E]',
  },
};

export default function ResultCard({
  icon: Icon,
  title,
  subtitle,
  rawValue,
  formatter,
  secondaryLine,
  badgeText,
  tone = 'neutral',
  featured = false,
}) {
  const animated = useAnimatedNumber(rawValue);
  const styles = TONE_STYLES[tone] || TONE_STYLES.neutral;

  return (
    <article
      className={`animate-fade-slide flex flex-col justify-between rounded-2xl border p-4.5 shadow-[0_6px_20px_-14px_rgba(43,10,20,0.16)] sm:p-5 ${
        styles.card
      } ${featured ? 'sm:col-span-2' : ''}`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2.5">
          {Icon && (
            <span
              className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${styles.iconBox}`}
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
            </span>
          )}
          <h4 className="text-xs font-bold uppercase tracking-wide text-[#432A2E]">
            {title}
          </h4>
        </div>

        {badgeText && (
          <span className={`shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${styles.badge}`}>
            {badgeText}
          </span>
        )}
      </div>

      <div className="mt-3">
        <p className={`font-display text-2xl font-extrabold tracking-tight sm:text-3xl ${styles.value}`}>
          {formatter(animated)}
        </p>
        {subtitle && (
          <p className="mt-1 text-xs leading-relaxed text-[#6B524F]">{subtitle}</p>
        )}
        {secondaryLine && (
          <p className="mt-2 border-t border-[#F3E1E5] pt-2 text-xs font-semibold text-[#432A2E]">
            {secondaryLine}
          </p>
        )}
      </div>
    </article>
  );
}
