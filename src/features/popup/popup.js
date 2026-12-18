const SIZES = ['SMALL', 'MEDIUM', 'LARGE'];
const MAX_DELAY = 24 * 60 * 60;

const isSafeUrl = (url) => !url || /^(https?:\/\/|\/(?![/\\]))/i.test(url);
const isText = (v) => typeof v === 'string' && v.trim() !== '';
const isOptionalUrl = (v) => v === null || (typeof v === 'string' && isSafeUrl(v));
const isWhole = (v) => Number.isInteger(v) && v >= 0;

const RULES = {
  title: isText,
  description: isText,
  imageUrl: isOptionalUrl,
  redirectUrl: isOptionalUrl,
  size: (v) => SIZES.includes(v),
  hasForm: (v) => typeof v === 'boolean',
  isActive: (v) => typeof v === 'boolean',
  sortOrder: (v) => isWhole(v) && v <= 1000,
  delaySeconds: (v) => isWhole(v) && v <= MAX_DELAY,
};

export function parsePopup(input, { partial = false } = {}) {
  const data = {};
  for (const [field, isValid] of Object.entries(RULES)) {
    const value = input?.[field];
    if (value === undefined) continue;
    if (!isValid(value)) return { error: `Invalid ${field}` };
    data[field] = value;
  }

  if (!partial && !(data.title && data.description)) {
    return { error: 'title and description are required' };
  }
  if (!Object.keys(data).length) return { error: 'Nothing to save' };
  return { data };
}
