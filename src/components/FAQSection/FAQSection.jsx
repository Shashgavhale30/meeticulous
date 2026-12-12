import { useState } from 'react';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { FAQS } from '../../data/faqs';
import { RELATED_TOOLS } from '../../data/solutionFeatures';

export default function FAQSection() {
  const [openId, setOpenId] = useState(FAQS[0].id);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="scroll-mt-20 border-t border-[#F3E1E5] bg-[#FBF5F3] px-4 py-12 sm:px-8 sm:py-16"
    >
      <div className="mx-auto max-w-4xl">
        <h2
          id="faq-heading"
          className="font-display text-2xl font-extrabold tracking-tight text-[#2B0A14] sm:text-3xl"
        >
          Frequently asked questions
        </h2>
        <p className="mt-1.5 text-sm text-[#6B524F]">
          How the numbers are modeled and what helps bring no-shows down in practice.
        </p>

        <div className="mt-6 space-y-2.5">
          {FAQS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className="overflow-hidden rounded-2xl border border-[#E8CED4] bg-white"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  className="flex min-h-[54px] w-full items-center justify-between gap-4 px-5 py-3.5 text-left font-display text-sm font-bold text-[#2B0A14] transition-colors hover:bg-[#FFF9FA] sm:text-base"
                >
                  <span>{item.question}</span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-[#960D32] transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div className="border-t border-[#F3E1E5] px-5 py-4 text-sm leading-relaxed text-[#432A2E]">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Related Free Meeticulous Tools */}
        <div className="mt-10">
          <h3 className="font-display text-base font-bold text-[#2B0A14]">
            More free tools &amp; guides from Meeticulous
          </h3>
          <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {RELATED_TOOLS.map((tool) => (
              <a
                key={tool.title}
                href={tool.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col justify-between rounded-2xl border border-[#E8CED4] bg-white p-4 transition-colors hover:border-[#960D32]/50"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-sm font-bold text-[#2B0A14] group-hover:text-[#960D32]">
                      {tool.title}
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 text-[#6B524F] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#960D32]"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[#6B524F]">
                    {tool.description}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
