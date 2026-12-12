import { useState } from 'react';
import {
  Check,
  CheckCircle2,
  Lightbulb,
  Loader2,
  Mail,
  Send,
} from 'lucide-react';
import { FEATURE_REQUEST_OPTIONS } from '../../data/featureRequests';
import { validateFeatureRequest } from '../../utils/validation';

export default function FeatureRequestForm() {
  const [category, setCategory] = useState('client-retention');
  const [customCategory, setCustomCategory] = useState('');
  const [description, setDescription] = useState('');
  const [email, setEmail] = useState('');
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // 'idle' | 'submitting' | 'success' | 'error'
  const [submittedSummary, setSubmittedSummary] = useState(null);

  const selectedOption =
    FEATURE_REQUEST_OPTIONS.find((opt) => opt.id === category) ||
    FEATURE_REQUEST_OPTIONS[0];

  const handleCategoryChange = (nextId) => {
    setCategory(nextId);
    setErrors((prev) => ({ ...prev, category: undefined, customCategory: undefined }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const check = validateFeatureRequest({
      category,
      customCategory,
      description,
      email,
    });

    if (!check.valid) {
      setErrors(check.errors);
      setStatus('error');
      return;
    }

    setErrors({});
    setStatus('submitting');

    // Simulated frontend-only submission delay (no backend endpoint in this assignment)
    window.setTimeout(() => {
      const label =
        category === 'other' && customCategory.trim()
          ? customCategory.trim()
          : selectedOption.label;

      setSubmittedSummary({
        label,
        description: description.trim(),
        email: email.trim(),
      });
      setStatus('success');
    }, 450);
  };

  const handleReset = () => {
    setDescription('');
    setCustomCategory('');
    setEmail('');
    setErrors({});
    setStatus('idle');
    setSubmittedSummary(null);
  };

  return (
    <section
      id="feature-request"
      aria-labelledby="feature-request-heading"
      className="scroll-mt-20 border-t border-[#F3E1E5] bg-white px-4 py-12 sm:px-8 sm:py-16"
    >
      <div className="mx-auto max-w-4xl">
        <div className="text-center">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-[#F5C2CD] bg-[#FBE3E8] px-3.5 py-1 text-xs font-bold text-[#960D32]">
            <Lightbulb className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Help Shape Future Free Tools</span>
          </div>

          <h2
            id="feature-request-heading"
            className="mt-3 font-display text-2xl font-extrabold tracking-tight text-[#2B0A14] sm:text-4xl"
          >
            What would you like us to calculate next?
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-[#6B524F] sm:text-base">
            Have an idea for a tool that could make managing your business easier? Tell us what you need.
          </p>
        </div>

        <div className="mt-8 rounded-3xl border border-[#E8CED4] bg-[#FBF5F3] p-5 sm:p-8">
          {status === 'success' && submittedSummary ? (
            <div className="animate-fade-slide text-center" role="status">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#DCFCE7] text-[#15803D]">
                <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
              </div>

              <h3 className="mt-4 font-display text-2xl font-extrabold text-[#2B0A14]">
                Thank you for sharing your idea!
              </h3>
              <p className="mx-auto mt-2 max-w-md text-sm text-[#432A2E]">
                Your feedback helps us shape better tools for appointment-based businesses.
              </p>

              <div className="mx-auto mt-5 max-w-lg rounded-2xl border border-[#E8CED4] bg-white p-4 text-left text-xs text-[#432A2E]">
                <p className="font-bold uppercase tracking-wider text-[#960D32]">
                  Preview of your request
                </p>
                <p className="mt-1.5 font-semibold text-[#2B0A14]">
                  Tool idea: {submittedSummary.label}
                </p>
                <p className="mt-1 text-[#6B524F]">{submittedSummary.description}</p>
                {submittedSummary.email && (
                  <p className="mt-1 text-[#6B524F]">Contact: {submittedSummary.email}</p>
                )}
              </div>

              <p className="mx-auto mt-4 max-w-md rounded-xl border border-[#F3E1E5] bg-white/80 px-3.5 py-2 text-[11px] leading-relaxed text-[#6B524F]">
                Demo mode notice: This interactive prototype validates and previews your request in the browser only — it is not permanently stored or sent to Meeticulous servers.
              </p>

              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex min-h-[42px] items-center justify-center rounded-full bg-[#960D32] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#7A0A28] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#960D32] focus-visible:ring-offset-2"
                >
                  Suggest another tool
                </button>
                <a
                  href={`mailto:team@meeticulous.com?subject=${encodeURIComponent(
                    `Tool suggestion: ${submittedSummary.label}`
                  )}&body=${encodeURIComponent(submittedSummary.description)}`}
                  className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-full border border-[#E8CED4] bg-white px-5 text-sm font-semibold text-[#2B0A14] transition-colors hover:border-[#960D32]/40 hover:text-[#960D32]"
                >
                  <Mail className="h-4 w-4 text-[#960D32]" aria-hidden="true" />
                  <span>Send via email</span>
                </a>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              <div>
                <span className="block text-sm font-bold text-[#2B0A14]">
                  1. Pick a calculator or tool category
                </span>
                <div
                  role="radiogroup"
                  aria-label="Suggested feature categories"
                  className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2"
                >
                  {FEATURE_REQUEST_OPTIONS.map((option) => {
                    const isSelected = category === option.id;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        role="radio"
                        aria-checked={isSelected}
                        onClick={() => handleCategoryChange(option.id)}
                        className={`flex items-start justify-between gap-2.5 rounded-xl border p-3 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#960D32] ${
                          isSelected
                            ? 'border-[#960D32] bg-white ring-1 ring-[#960D32]'
                            : 'border-[#E8CED4] bg-white/75 hover:border-[#960D32]/40 hover:bg-white'
                        }`}
                      >
                        <div>
                          <p className="text-xs font-bold text-[#2B0A14] sm:text-[13px]">
                            {option.label}
                          </p>
                          <p className="mt-0.5 text-[11px] text-[#6B524F]">{option.hint}</p>
                        </div>
                        <span
                          aria-hidden="true"
                          className={`mt-0.5 flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full border ${
                            isSelected
                              ? 'border-[#960D32] bg-[#960D32] text-white'
                              : 'border-[#D5B5BD] bg-white'
                          }`}
                        >
                          {isSelected && <Check className="h-2.5 w-2.5 stroke-[3]" />}
                        </span>
                      </button>
                    );
                  })}
                </div>
                {errors.category && (
                  <p role="alert" className="mt-2 text-xs font-medium text-[#DC2626]">
                    {errors.category}
                  </p>
                )}
              </div>

              {category === 'other' && (
                <div className="animate-fade-slide">
                  <label
                    htmlFor="feature-custom-name"
                    className="block text-sm font-bold text-[#2B0A14]"
                  >
                    Name your tool idea <span className="text-[#960D32]">*</span>
                  </label>
                  <input
                    id="feature-custom-name"
                    type="text"
                    value={customCategory}
                    onChange={(e) => {
                      setCustomCategory(e.target.value);
                      setErrors((prev) => ({ ...prev, customCategory: undefined }));
                    }}
                    placeholder="e.g., Membership renewal calculator"
                    className="mt-1.5 w-full rounded-xl border border-[#E8CED4] bg-white px-3.5 py-2.5 text-sm text-[#2B0A14] placeholder:text-[#A8898E] focus:border-[#960D32] focus:outline-none focus:ring-2 focus:ring-[#960D32]/20"
                  />
                  {errors.customCategory && (
                    <p role="alert" className="mt-1.5 text-xs font-medium text-[#DC2626]">
                      {errors.customCategory}
                    </p>
                  )}
                </div>
              )}

              <div>
                <div className="flex items-center justify-between gap-2">
                  <label
                    htmlFor="feature-description"
                    className="block text-sm font-bold text-[#2B0A14]"
                  >
                    2. Describe what it should help you calculate <span className="text-[#960D32]">*</span>
                  </label>
                  <span className="text-[11px] font-medium text-[#6B524F]">
                    {description.trim().length}/600
                  </span>
                </div>
                <textarea
                  id="feature-description"
                  rows={3}
                  maxLength={600}
                  value={description}
                  onChange={(e) => {
                    setDescription(e.target.value);
                    setErrors((prev) => ({ ...prev, description: undefined }));
                  }}
                  placeholder={`Tell us what inputs and outputs would help your business for a ${selectedOption.label.toLowerCase()}...`}
                  aria-invalid={Boolean(errors.description)}
                  className={`mt-1.5 w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-[#2B0A14] placeholder:text-[#A8898E] focus:outline-none focus:ring-2 ${
                    errors.description
                      ? 'border-[#DC2626] focus:ring-[#DC2626]/20'
                      : 'border-[#E8CED4] focus:border-[#960D32] focus:ring-[#960D32]/20'
                  }`}
                />
                {errors.description && (
                  <p role="alert" className="mt-1.5 text-xs font-medium text-[#DC2626]">
                    {errors.description}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="feature-email"
                  className="block text-sm font-bold text-[#2B0A14]"
                >
                  3. Email address{' '}
                  <span className="font-normal text-[#6B524F]">(optional)</span>
                </label>
                <input
                  id="feature-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setErrors((prev) => ({ ...prev, email: undefined }));
                  }}
                  placeholder="you@yourpractice.com"
                  aria-invalid={Boolean(errors.email)}
                  className={`mt-1.5 w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-[#2B0A14] placeholder:text-[#A8898E] focus:outline-none focus:ring-2 ${
                    errors.email
                      ? 'border-[#DC2626] focus:ring-[#DC2626]/20'
                      : 'border-[#E8CED4] focus:border-[#960D32] focus:ring-[#960D32]/20'
                  }`}
                />
                {errors.email && (
                  <p role="alert" className="mt-1.5 text-xs font-medium text-[#DC2626]">
                    {errors.email}
                  </p>
                )}
              </div>

              <div className="flex flex-col gap-3 border-t border-[#E8CED4] pt-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-[11px] leading-relaxed text-[#6B524F]">
                  Interactive demo preview — submissions are validated locally in your browser without a backend server.
                </p>

                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-full bg-[#960D32] px-6 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#7A0A28] disabled:cursor-not-allowed disabled:opacity-70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#960D32] focus-visible:ring-offset-2"
                >
                  {status === 'submitting' ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      <span>Submitting...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>Submit Idea</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
