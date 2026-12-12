import {
  Dumbbell,
  Stethoscope,
  Scissors,
  Briefcase,
  Palette,
  Sparkles,
  Check,
} from 'lucide-react';
import { BUSINESS_TYPES } from '../../data/businessTypes';

const ICON_MAP = {
  Dumbbell,
  Stethoscope,
  Scissors,
  Briefcase,
  Palette,
  Sparkles,
};

export default function BusinessTypeSelector({
  selectedId,
  customBusinessName,
  onSelectBusiness,
  onCustomNameChange,
}) {
  return (
    <section
      id="personalize"
      aria-labelledby="personalize-heading"
      className="scroll-mt-20 border-b border-[#F3E1E5] bg-white px-4 py-10 sm:px-8 sm:py-12"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#960D32]">
              Step 1 · Personalization
            </p>
            <h2
              id="personalize-heading"
              className="mt-1 font-display text-2xl font-extrabold tracking-tight text-[#2B0A14] sm:text-3xl"
            >
              Let&apos;s personalize your experience.
            </h2>
            <p className="mt-1.5 max-w-2xl text-sm text-[#6B524F] sm:text-base">
              Choose your business type to see the insights, terminology, and benchmarks that matter most to you.
            </p>
          </div>
          <p className="text-xs font-medium text-[#6B524F]">
            You can switch business type anytime without losing your setup.
          </p>
        </div>

        <div
          role="radiogroup"
          aria-label="Select your business type"
          className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {BUSINESS_TYPES.map((item) => {
            const Icon = ICON_MAP[item.iconName] || Sparkles;
            const isSelected = selectedId === item.id;

            return (
              <button
                key={item.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => onSelectBusiness(item.id)}
                className={`group relative flex flex-col items-start rounded-2xl border p-4 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#960D32] focus-visible:ring-offset-2 sm:p-5 ${
                  isSelected
                    ? 'border-[#960D32] bg-[#FFF8F9] shadow-[0_8px_24px_-12px_rgba(150,13,50,0.28)] ring-1 ring-[#960D32]'
                    : 'border-[#E8CED4] bg-[#FBF5F3]/50 hover:border-[#960D32]/50 hover:bg-white'
                }`}
              >
                <div className="flex w-full items-start justify-between gap-3">
                  <span
                    className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors ${
                      isSelected
                        ? 'bg-[#960D32] text-white'
                        : 'bg-[#FBE3E8] text-[#960D32] group-hover:bg-[#960D32] group-hover:text-white'
                    }`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>

                  <div className="flex items-center gap-2">
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                        isSelected
                          ? 'bg-[#960D32] text-white'
                          : 'bg-[#F5ECEA] text-[#6B524F]'
                      }`}
                    >
                      {isSelected ? 'Selected' : item.badge}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`flex h-5 w-5 items-center justify-center rounded-full border transition-colors ${
                        isSelected
                          ? 'border-[#960D32] bg-[#960D32] text-white'
                          : 'border-[#D5B5BD] bg-white'
                      }`}
                    >
                      {isSelected && <Check className="h-3 w-3 stroke-[3]" />}
                    </span>
                  </div>
                </div>

                <h3 className="mt-3.5 font-display text-base font-bold text-[#2B0A14] sm:text-lg">
                  {item.name}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#6B524F] sm:text-[13px]">
                  {item.shortDescription}
                </p>
              </button>
            );
          })}
        </div>

        {/* Custom Business Type Input when "Other" is selected */}
        {selectedId === 'other' && (
          <div className="animate-fade-slide mt-4 rounded-2xl border border-[#E8CED4] bg-[#FBF5F3] p-4 sm:p-5">
            <label
              htmlFor="custom-business-type"
              className="block text-sm font-semibold text-[#2B0A14]"
            >
              What type of appointment business do you run?
            </label>
            <p className="mt-0.5 text-xs text-[#6B524F]">
              Optional — we&apos;ll tailor the page headline and dashboard header to your practice.
            </p>
            <input
              id="custom-business-type"
              type="text"
              maxLength={48}
              value={customBusinessName}
              onChange={(e) => onCustomNameChange(e.target.value)}
              placeholder="e.g., Nutrition practice, Photo studio, Music academy"
              className="mt-2.5 w-full max-w-md rounded-xl border border-[#E8CED4] bg-white px-3.5 py-2.5 text-sm font-medium text-[#2B0A14] placeholder:text-[#A8898E] focus:border-[#960D32] focus:outline-none focus:ring-2 focus:ring-[#960D32]/25"
            />
          </div>
        )}
      </div>
    </section>
  );
}
