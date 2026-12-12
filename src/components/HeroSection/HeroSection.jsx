import { ArrowRight, Calculator, Sparkles, SlidersHorizontal } from 'lucide-react';
import { formatINR } from '../../utils/currencyFormatter';

export default function HeroSection({ businessProfile, results }) {
  return (
    <section className="relative overflow-hidden border-b border-[#F3E1E5] bg-[#FBF5F3] px-4 pb-10 pt-8 sm:px-8 sm:pb-12 sm:pt-12">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 mx-auto h-72 max-w-4xl rounded-full bg-[#FFE4EA]/55 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="mb-5 flex flex-wrap items-center gap-2 text-xs font-medium text-[#6B524F] sm:text-[13px]"
        >
          <a
            href="https://meeticulous.com/tools"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[#960D32]"
          >
            Free Tools
          </a>
          <span aria-hidden="true" className="text-[#A8898E]">
            →
          </span>
          <span className="font-semibold text-[#2B0A14]">No-Show Cost Calculator</span>
        </nav>

        <div className="grid items-center gap-8 lg:grid-cols-[1.25fr_0.75fr] lg:gap-10">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#F5C2CD] bg-[#FBE3E8] px-3.5 py-1.5 text-xs font-bold tracking-wide text-[#960D32]">
              <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{businessProfile.heroEyebrow}</span>
            </div>

            <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-[#2B0A14] sm:text-5xl sm:leading-[1.06]">
              {businessProfile.heroHeadline}
            </h1>

            <p className="mt-3.5 max-w-2xl text-sm leading-relaxed text-[#432A2E] sm:text-base">
              {businessProfile.heroSubheadline}
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href="#calculator"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#960D32] px-6 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#7A0A28] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#960D32] focus-visible:ring-offset-2"
              >
                <Calculator className="h-4 w-4" aria-hidden="true" />
                <span>Calculate Your No-Show Cost</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#personalize"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-[#E8CED4] bg-white px-5 text-sm font-semibold text-[#2B0A14] transition-colors hover:border-[#960D32]/40 hover:bg-[#FFF7F9] hover:text-[#960D32] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#960D32] focus-visible:ring-offset-2"
              >
                <SlidersHorizontal className="h-4 w-4 text-[#960D32]" aria-hidden="true" />
                <span>Switch Business Type</span>
              </a>
            </div>
          </div>

          {/* Live Snapshot Pill Card — immediately shows value before scrolling */}
          <aside
            aria-label="Live estimate summary"
            className="rounded-2xl border border-[#E8CED4] bg-white p-5 shadow-[0_12px_32px_-16px_rgba(43,10,20,0.16)] sm:p-6"
          >
            <div className="flex items-center justify-between gap-2 border-b border-[#F3E1E5] pb-3">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#6B524F]">
                Live Snapshot · {businessProfile.displayName}
              </span>
              <span className="shrink-0 whitespace-nowrap rounded-full bg-[#FBE3E8] px-2.5 py-0.5 text-[11px] font-semibold text-[#960D32]">
                No sign-up
              </span>
            </div>

            <div className="mt-4 space-y-3.5">
              <div>
                <p className="text-xs font-medium text-[#6B524F]">
                  {businessProfile.metricLabels.annualLoss.title}
                </p>
                <p className="mt-0.5 font-display text-3xl font-extrabold tracking-tight text-[#960D32] sm:text-4xl">
                  {formatINR(results.annualLoss)}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 rounded-xl bg-[#FBF5F3] p-3">
                <div>
                  <p className="text-[11px] font-medium text-[#6B524F]">Monthly loss</p>
                  <p className="mt-0.5 font-display text-lg font-bold text-[#2B0A14]">
                    {formatINR(results.monthlyLoss)}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] font-medium text-[#15803D]">
                    Est. annual recovery
                  </p>
                  <p className="mt-0.5 font-display text-lg font-bold text-[#15803D]">
                    {formatINR(results.annualRecovery)}
                  </p>
                </div>
              </div>

              <p className="text-[11px] leading-relaxed text-[#6B524F]">
                Showing live numbers for{' '}
                <strong className="font-semibold text-[#2B0A14]">
                  {results.monthlyBookings} bookings/mo
                </strong>{' '}
                at{' '}
                <strong className="font-semibold text-[#2B0A14]">
                  {formatINR(results.averageBookingValue)}
                </strong>{' '}
                and{' '}
                <strong className="font-semibold text-[#2B0A14]">
                  {results.currentNoShowRate}%
                </strong>{' '}
                no-show rate.{' '}
                <a
                  href="#no-show-report"
                  className="font-semibold text-[#960D32] underline decoration-[#960D32]/40 underline-offset-2 hover:text-[#7A0A28]"
                >
                  Full report &amp; CSV ready below ↓
                </a>
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
