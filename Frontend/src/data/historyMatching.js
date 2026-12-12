/**
 * Helpers for comparing a user submission against the hardcoded
 * demonstration history dataset.
 */

/**
 * Normalizes text so comparisons ignore case, punctuation, accents, and
 * repeated whitespace. "Farmers’ market" and "farmers market" match.
 */
export function normalizeMatchText(value) {
  if (typeof value !== 'string') return '';
  return value
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim();
}

const URL_PATTERN = /https?:\/\/[^\s<>"']+/gi;

/**
 * Pulls every http(s) URL out of a piece of text.
 */
export function extractUrls(value) {
  if (typeof value !== 'string') return [];
  return value.match(URL_PATTERN) || [];
}

/**
 * Reduces a URL to "host/path?query" without the protocol, "www.", or a
 * trailing slash so different spellings of the same link compare equally.
 */
export function normalizeComparableUrl(value) {
  if (typeof value !== 'string') return '';
  const trimmed = value.trim();
  if (!trimmed) return '';

  const candidate = /^[a-z][a-z0-9+.-]*:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;

  try {
    const url = new URL(candidate);
    if (!url.hostname.includes('.')) return '';
    const host = url.hostname.replace(/^www\./i, '').toLowerCase();
    const path = url.pathname.replace(/\/+$/, '');
    return `${host}${path}${url.search}`.toLowerCase();
  } catch {
    return '';
  }
}
