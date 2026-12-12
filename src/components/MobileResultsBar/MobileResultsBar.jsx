import { useEffect, useState } from 'react';
import { ArrowDown } from 'lucide-react';
import { formatINR } from '../../utils/currencyFormatter';

/**
 * Compact sticky mobile bar (< 1024px) that shows live Annual Loss and
 * Estimated Recovery while editing inputs above the results dashboard.
 * Automatically hides once the results dashboard enters the viewport.
 */
export default function MobileResultsBar({ results }) {
  const [inputsVisible, setInputsVisible] = useState(false);
  const [resultsVisible, setResultsVisible] = useState(false);

  useEffect(() => {
    const inputsEl = document.getElementById('calculator-inputs');
    const resultsEl = document.getElementById('results-dashboard');
    if (!inputsEl || !resultsEl || typeof IntersectionObserver === 'undefined') {
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.target.id === 'calculator-inputs') {
            setInputsVisible(entry.isIntersecting);
          } else if (entry.target.id === 'results-dashboard') {
            setResultsVisible(entry.isIntersecting);
          }
        }
      },
      { threshold: 0.12 }
    );

    observer.observe(inputsEl);
    observer.observe(resultsEl);
    return () => observer.disconnect();
  }, []);

  if (!inputsVisible || resultsVisible) {
    return null;
  }

  return (
    <div
      role="region"
      aria-label="Live mobile calculation summary"
      className="fixed inset-x-3 bottom-3 z-30 rounded-2xl border border-[#E8CED4] bg-white/95 px-4 py-2.5 shadow-[0_14px_34px_-10px_rgba(43,10,20,0.28)] backdrop-blur-md lg:hidden"
    >
      <div className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-4">
          <div className="min-w-0">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-[#6B524F]">
              Annual loss
            </p>
            <p className="truncate font-display text-base font-extrabold text-[#960D32]">
              {formatINR(results.annualLoss)}
            </p>
          </div>
          <div className="h-7 w-px bg-[#F3E1E5]" aria-hidden="true" />
          <div className="min-w-0">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-[#15803D]">
              Est. recovery
            </p>
            <p className="truncate font-display text-base font-extrabold text-[#15803D]">
              {formatINR(results.annualRecovery)}
            </p>
          </div>
        </div>

        <a
          href="#results-dashboard"
          className="inline-flex min-h-[36px] shrink-0 items-center gap-1 rounded-full bg-[#960D32] px-3.5 text-xs font-semibold text-white transition-colors hover:bg-[#7A0A28]"
        >
          <span>Results</span>
          <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
