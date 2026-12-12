import { useState } from 'react';
import {
  ArrowUpRight,
  ArrowUp,
  ChevronDown,
  Heart,
  Sparkles,
  CalendarDays,
} from 'lucide-react';
import { FOOTER_COLUMNS, MARQUEE_ITEMS } from '../../data/navigation';

function MarqueeDivider({ index }) {
  if (index % 3 === 0) {
    return <Sparkles className="h-4 w-4 text-[#2B0A14]" aria-hidden="true" />;
  }
  if (index % 3 === 1) {
    return <CalendarDays className="h-4 w-4 text-[#2B0A14]" aria-hidden="true" />;
  }
  return <Heart className="h-4 w-4 fill-[#7A0A28] text-[#7A0A28]" aria-hidden="true" />;
}

export default function Footer() {
  const [openSection, setOpenSection] = useState(null);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative overflow-hidden bg-[#7A0A28] px-5 pb-6 pt-7 text-white sm:px-8 sm:pt-9 lg:pt-10">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='40' height='40' viewBox='0 0 40 40'%3E%3Cpath d='M40 0V40H0' fill='none' stroke='%23FFFFFF' stroke-opacity='0.05' stroke-width='1'/%3E%3C/svg%3E\")",
          backgroundSize: '40px 40px',
          backgroundPosition: 'center top',
        }}
      />

      <a
        href="https://meeticulous.com/become-a-host"
        target="_blank"
        rel="noopener noreferrer"
        className="group relative z-[1] -mx-5 -mt-7 block bg-[#960D32] px-5 text-[#FBF5F3] transition-colors hover:bg-[#850B2C] sm:-mx-8 sm:-mt-9 sm:px-8 lg:-mt-10"
      >
        <span className="mx-auto flex max-w-6xl items-center justify-center gap-4 py-8 sm:gap-6 sm:py-11 lg:gap-9 lg:py-14">
          <span className="font-display text-[clamp(2rem,6.5vw,6rem)] font-extrabold leading-[0.95] tracking-[-0.04em]">
            Get started for free
          </span>
          <span
            aria-hidden="true"
            className="flex h-[clamp(2.75rem,6vw,5.5rem)] w-[clamp(2.75rem,6vw,5.5rem)] shrink-0 items-center justify-center rounded-full border-[3px] border-current transition-all duration-300 group-hover:rotate-45 group-hover:border-white group-hover:bg-white group-hover:text-[#960D32] lg:border-[5px]"
          >
            <ArrowUpRight className="h-1/2 w-1/2" aria-hidden="true" />
          </span>
        </span>
      </a>

      <div className="relative z-[2] -mx-5 mb-10 sm:-mx-8 sm:mb-12">
        <div
          className="ft-marquee -mt-3 overflow-hidden bg-[#FF9FB0] py-2.5"
          style={{
            width: 'calc(100% + 120px)',
            marginLeft: '-60px',
            transform: 'rotate(-1.2deg)',
          }}
        >
          <div className="ft-marquee-track">
            {[0, 1].map((dup) => (
              <ul key={dup} className="flex shrink-0 items-center gap-5 px-2.5">
                {MARQUEE_ITEMS.map((item, idx) => (
                  <li key={`${dup}-${item}`} className="flex items-center gap-5">
                    <span className="whitespace-nowrap font-display text-xs font-extrabold uppercase tracking-wider text-[#2B0A14] sm:text-[13px]">
                      {item}
                    </span>
                    <MarqueeDivider index={idx} />
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </div>

      <div className="relative z-[1] mx-auto max-w-6xl">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-[1.5fr_repeat(4,1fr)]">
          <div className="space-y-4">
            <a
              href="https://meeticulous.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Meeticulous — home"
              className="inline-block"
            >
              <img
                src="/brand/mt-wordmark-inverse.svg"
                alt="Meeticulous"
                className="h-6 w-auto"
              />
            </a>
            <p className="max-w-xs text-sm leading-relaxed text-white/80">
              The calm way to sell your time. Online scheduling, UPI payments, and automatic WhatsApp reminders built for coaches, clinics, consultants, and service professionals.
            </p>
            <div className="flex items-center gap-2.5 pt-1">
              <a
                href="https://wa.me/15559708785?text=Namaste%2C%20I%20want%20to%20talk%20about%20Meeticulous"
                aria-label="WhatsApp Meeticulous"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 text-white/75 transition-colors hover:border-[#25D366] hover:text-[#25D366]"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.149-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.885-9.885 9.885M20.52 3.449C18.24 1.245 15.24 0 12.045 0 5.463 0 .104 5.334.101 11.892c0 2.096.549 4.142 1.595 5.945L0 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.582 0 11.940-5.334 11.943-11.893a11.821 11.821 0 00-3.416-8.452z" />
                </svg>
              </a>
              <a
                href="mailto:team@meeticulous.com"
                aria-label="Email team@meeticulous.com"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 text-white/75 transition-colors hover:border-[#FF9FB0] hover:text-[#FF9FB0]"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
                  <path d="M1.5 8.67v8.58a3 3 0 003 3h15a3 3 0 003-3V8.67l-8.928 5.493a3 3 0 01-3.144 0L1.5 8.67Zm21-1.94V6.75a3 3 0 00-3-3h-15a3 3 0 00-3 3v-.02l9.714 5.977a1.5 1.5 0 001.572 0L22.5 6.73Z" />
                </svg>
              </a>
            </div>
          </div>

          {FOOTER_COLUMNS.map((col) => {
            const isOpen = openSection === col.title;
            return (
              <nav
                key={col.title}
                aria-label={col.title}
                className="border-t border-white/10 py-2.5 sm:border-0 sm:py-0"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenSection(isOpen ? null : col.title)}
                  className="flex min-h-[36px] w-full items-center justify-between text-left text-sm font-semibold text-white/75 sm:pointer-events-none sm:cursor-default"
                >
                  {col.title}
                  <ChevronDown
                    className={`h-4 w-4 transition-transform sm:hidden ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                <ul className={`mt-2.5 space-y-2 ${isOpen ? 'block' : 'hidden sm:block'}`}>
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-white/85 transition-colors hover:text-[#FF9FB0]"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            );
          })}
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-white/15 pt-5 text-xs text-white/75 sm:flex-row sm:items-center sm:justify-between">
          <span>© 2026 Meeticulous. All rights reserved.</span>
          <span>Operated and Hand crafted by the humans of Rajmudra Media LLP</span>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex min-h-[36px] w-fit items-center gap-1.5 font-medium text-white/80 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF9FB0]"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
