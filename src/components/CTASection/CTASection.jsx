import { ArrowRight } from 'lucide-react';
import { formatINR } from '../../utils/currencyFormatter';

export default function CTASection({ businessProfile, results }) {
  return (
    <section
      aria-labelledby="final-cta-heading"
      className="border-t border-[#F3E1E5] bg-white px-4 py-12 sm:px-8 sm:py-16"
    >
      <div className="mx-auto max-w-5xl rounded-3xl border border-[#E8CED4] bg-gradient-to-br from-[#FFF5F7] via-[#FBF5F3] to-white p-6 text-center shadow-[0_14px_40px_-22px_rgba(150,13,50,0.22)] sm:p-10">
        <p className="text-xs font-bold uppercase tracking-wider text-[#960D32]">
          Ready when you are
        </p>
        <h2
          id="final-cta-heading"
          className="mt-2 font-display text-2xl font-extrabold tracking-tight text-[#2B0A14] sm:text-4xl"
        >
          Protect up to {formatINR(results.annualRecovery)} a year
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#432A2E] sm:text-base">
          Launch your Meeticulous booking page for {businessProfile.ctaPhrase} in minutes — with upfront UPI checkout, Google Calendar sync, and automated WhatsApp reminders.
        </p>
        <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href="https://meeticulous.com/become-a-host"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[#960D32] px-7 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#7A0A28] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#960D32] focus-visible:ring-offset-2 sm:w-auto"
          >
            <span>Get Started - Free</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href="https://meeticulous.com/features/notifications"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[46px] w-full items-center justify-center rounded-full border border-[#E8CED4] bg-white px-6 text-sm font-semibold text-[#2B0A14] transition-colors hover:border-[#960D32]/40 hover:text-[#960D32] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#960D32] focus-visible:ring-offset-2 sm:w-auto"
          >
            See how WhatsApp reminders work
          </a>
        </div>
      </div>
    </section>
  );
}
