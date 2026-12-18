const CHARS_PER_MINUTE = 1000; // about 200 words per minute
const TEXT_KEYS = new Set(['text', 'items', 'code', 'caption', 'cite']);

function countChars(value, isText = false) {
  if (typeof value === 'string') return isText ? value.trim().length : 0;
  if (Array.isArray(value)) {
    return value.reduce((sum, v) => sum + countChars(v, isText), 0);
  }
  if (value && typeof value === 'object') {
    return Object.entries(value).reduce(
      (sum, [key, v]) => sum + countChars(v, isText || TEXT_KEYS.has(key)),
      0,
    );
  }
  return 0;
}

export function getReadTime(content) {
  return Math.max(1, Math.ceil(countChars(content) / CHARS_PER_MINUTE));
}
