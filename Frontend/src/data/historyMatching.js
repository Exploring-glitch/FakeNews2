/**
 * Helpers for comparing a user submission against the hardcoded
 * demonstration history dataset.
 */

import { historyRecords } from './verificationHistory.js';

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

function buildRecordMatchKeys(record) {
  const keys = new Set();

  const addText = (value) => {
    const normalized = normalizeMatchText(value);
    if (normalized) keys.add(normalized);
  };

  const addUrl = (value) => {
    const normalized = normalizeComparableUrl(value);
    if (normalized) keys.add(normalized);
  };

  addText(record.preview);
  addText(record.originalContent);
  addUrl(record.preview);
  extractUrls(record.originalContent).forEach(addUrl);

  return keys;
}

/**
 * Finds the hardcoded history record whose preview, full content, or URL
 * matches the submitted value exactly (ignoring case, punctuation, URL
 * protocol, "www.", and trailing slashes).
 */
export function findHistoryRecordForSubmission(content) {
  if (typeof content !== 'string') return null;
  const trimmed = content.trim();
  if (!trimmed) return null;

  const submissionKeys = new Set();

  const normalizedText = normalizeMatchText(trimmed);
  if (normalizedText) submissionKeys.add(normalizedText);

  const normalizedUrl = normalizeComparableUrl(trimmed);
  if (normalizedUrl) submissionKeys.add(normalizedUrl);

  extractUrls(trimmed)
    .map((url) => normalizeComparableUrl(url))
    .filter(Boolean)
    .forEach((url) => submissionKeys.add(url));

  if (submissionKeys.size === 0) return null;

  return (
    historyRecords.find((record) => {
      const recordKeys = buildRecordMatchKeys(record);
      return [...submissionKeys].some((key) => recordKeys.has(key));
    }) || null
  );
}
