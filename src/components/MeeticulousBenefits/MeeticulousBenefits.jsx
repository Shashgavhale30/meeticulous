import {
  ArrowRight,
  BellRing,
  CalendarCheck2,
  IndianRupee,
} from 'lucide-react';
import { SOLUTION_PILLARS } from '../../data/solutionFeatures';

const PILLAR_ICONS = {
  IndianRupee,
  BellRing,
  CalendarCheck2,
};

export default function MeeticulousBenefits() {
  return (
    <section
      id="how-meeticulous-helps"
      aria-labelledby="benefits-heading"
      className="border-t border-[#F3E1E5] bg-[#FBF5F3] px-4 py-12 sm:px-8 sm:py-16"
    >
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-wider text-[#960D32]">
            How to Reduce No-Shows
          </p>
          <h2
            id="benefits-heading"
            className="mt-1.5 font-display text-2xl font-extrabold tracking-tight text-[#2B0A14] sm:text-4xl"
          >
            Make every booking count.
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[#432A2E] sm:text-base">
            Take steps toward fewer missed appointments and a more predictable business. Meeticulous combines upfront booking payments and automated reminders in one calm booking link.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
          {SOLUTION_PILLARS.map((pillar) => {
            const Icon = PILLAR_ICONS[pillar.iconName] || CalendarCheck2;
            return (
              <article
                key={pillar.id}
                className="flex flex-col justify-between rounded-2xl border border-[#E8CED4] bg-white p-6 shadow-[0_6px_24px_-16px_rgba(43,10,20,0.16)] transition-colors hover:border-[#960D32]/40"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#FBE3E8] text-[#960D32]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="rounded-full bg-[#FBF5F3] px-3 py-1 text-[11px] font-semibold text-[#960D32]">
                      {pillar.stat}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-lg font-bold text-[#2B0A14]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#6B524F]">
                    {pillar.description}
                  </p>
                </div>

                <div className="mt-5 border-t border-[#F3E1E5] pt-4">
                  <a
                    href={pillar.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#960D32] transition-colors hover:text-[#7A0A28]"
                  >
                    <span>{pillar.linkLabel}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        {/* Primary conversion bar */}
        <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#960D32]/20 bg-white p-6 sm:flex-row sm:items-center sm:p-7">
          <div>
            <h3 className="font-display text-lg font-bold text-[#2B0A14] sm:text-xl">
              Stop losing revenue to unconfirmed slots
            </h3>
            <p className="mt-1 text-sm text-[#6B524F]">
              Free to start, with UPI checkout and automated WhatsApp + email reminders built in. Flat-fee Pro plan with 0% commission.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href="https://meeticulous.com/become-a-host"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#960D32] px-6 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#7A0A28] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#960D32] focus-visible:ring-offset-2"
            >
              <span>Create your booking page</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="https://meeticulous.com/pricing"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-[#E8CED4] bg-[#FBF5F3] px-5 text-sm font-semibold text-[#2B0A14] transition-colors hover:border-[#960D32]/40 hover:text-[#960D32] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#960D32] focus-visible:ring-offset-2"
            >
              See pricing
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
