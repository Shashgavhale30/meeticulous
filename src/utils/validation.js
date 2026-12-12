/**
 * Validation helpers for calculator inputs and the future-calculator feature request form.
 */

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Validates numeric string input against min/max bounds for inline user feedback.
 * @param {string|number} rawValue
 * @param {object} rules
 * @param {number} rules.min
 * @param {number} rules.max
 * @param {string} rules.label
 * @returns {string|null}
 */
export function validateCalculatorField(rawValue, { min, max, label }) {
  if (rawValue === '' || rawValue === null || rawValue === undefined) {
    return `Enter a value for ${label.toLowerCase()} (using 0 if none).`;
  }
  const num = Number(rawValue);
  if (!Number.isFinite(num)) {
    return `${label} must be a valid number.`;
  }
  if (num < min) {
    return `${label} cannot be less than ${min}.`;
  }
  if (num > max) {
    return `${label} is capped at ${max.toLocaleString('en-IN')} in this calculator.`;
  }
  return null;
}

/**
 * Validates the Feature Request submission fields.
 * @param {object} values
 * @param {string} values.category
 * @param {string} values.customCategory
 * @param {string} values.description
 * @param {string} values.email
 * @returns {{ valid: boolean, errors: Record<string, string> }}
 */
export function validateFeatureRequest({ category, customCategory, description, email }) {
  const errors = {};

  if (!category || !category.trim()) {
    errors.category = 'Please choose a tool or calculator category.';
  }

  if (category === 'other' && (!customCategory || customCategory.trim().length < 3)) {
    errors.customCategory = 'Please name the calculator or feature you have in mind.';
  }

  const trimmedDescription = (description || '').trim();
  if (!trimmedDescription) {
    errors.description = 'Please describe what you would like this tool to calculate or solve.';
  } else if (trimmedDescription.length < 12) {
    errors.description = 'Please share a bit more detail (at least 12 characters).';
  } else if (trimmedDescription.length > 600) {
    errors.description = 'Please keep your description under 600 characters.';
  }

  const trimmedEmail = (email || '').trim();
  if (trimmedEmail && !EMAIL_PATTERN.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address or leave this field blank.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}
