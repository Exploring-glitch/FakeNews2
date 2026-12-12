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
