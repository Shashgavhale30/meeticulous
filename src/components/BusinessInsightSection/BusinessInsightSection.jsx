import { CheckCircle2, Clock, Sparkles } from 'lucide-react';
import { formatHours, formatINR } from '../../utils/currencyFormatter';

export default function BusinessInsightSection({ businessProfile, results }) {
  const { insightCallout, displayName } = businessProfile;

  return (
    <section
      aria-labelledby="business-insight-heading"
      className="border-t border-[#F3E1E5] bg-white px-4 py-10 sm:px-8 sm:py-12"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid items-center gap-6 rounded-3xl border border-[#E8CED4] bg-[#FBF5F3] p-6 sm:p-8 lg:grid-cols-[1.2fr_0.8fr] lg:gap-10">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-[#FBE3E8] px-3 py-1 text-xs font-bold text-[#960D32]">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Tailored Insight · {displayName}</span>
            </div>

            <h2
              id="business-insight-heading"
              className="mt-3 font-display text-2xl font-extrabold tracking-tight text-[#2B0A14] sm:text-3xl"
            >
              {insightCallout.title}
            </h2>

            <ul className="mt-4 space-y-3">
              {insightCallout.points.map((point) => (
                <li key={point} className="flex items-start gap-2.5 text-sm leading-relaxed text-[#432A2E]">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#960D32]"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-[#E8CED4] bg-white p-5 shadow-xs sm:p-6">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#6B524F]">
              <Clock className="h-4 w-4 text-[#960D32]" aria-hidden="true" />
              <span>Your Time &amp; Revenue Opportunity</span>
            </div>

            <p className="mt-3 font-display text-2xl font-extrabold text-[#2B0A14]">
              {formatHours(results.unusedHoursAnnual)} / year
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#6B524F]">
              of your scheduled calendar is currently absorbed by no-shows ({formatHours(results.unusedHoursMonthly)} every month).
            </p>

            <div className="mt-4 rounded-xl border border-[#BBF7D0] bg-[#F0FDF4] p-3.5">
              <p className="text-xs font-semibold text-[#166534]">
                At your {results.effectiveTargetRate}% target rate:
              </p>
              <p className="mt-0.5 font-display text-xl font-extrabold text-[#15803D]">
                {formatINR(results.annualRecovery)} projected back/year
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
