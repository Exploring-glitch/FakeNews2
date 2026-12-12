import { historyRecords } from '../data/verificationHistory.js';
import { findHistoryRecordForSubmission } from '../data/historyMatching.js';

const STORAGE_KEY = 'knowit_latest_verification_result';

let inMemoryResult = null;

const INPUT_TYPE_MAP = {
  Text: 'Text',
  Link: 'URL',
  URL: 'URL',
  'Images/Screenshot': 'Image',
  Image: 'Image',
  Video: 'Video',
  Audio: 'Audio',
};

const VERDICT_MAP = {
  Verified: 'Verified',
  Genuine: 'Verified',
  False: 'False',
  Fake: 'False',
  Misleading: 'Misleading',
  Unverified: 'Unverified',
  'Needs Verification': 'Unverified',
};

export function normalizeInputType(inputType) {
  return INPUT_TYPE_MAP[inputType] || 'Text';
}

export function normalizeVerdict(verdict) {
  return VERDICT_MAP[verdict] || 'Unverified';
}

export function isValidHttpUrl(value) {
  if (typeof value !== 'string') return false;
  const trimmed = value.trim();
  if (!trimmed) return false;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

export function saveVerificationResult(result) {
  inMemoryResult = result;
  try {
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(result));
  } catch {
    // Ignore storage quota or private-mode errors; in-memory state still works.
  }
  return result;
}

export function getVerificationResult() {
  if (inMemoryResult) return inMemoryResult;
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || !parsed.verdict) return null;
    inMemoryResult = parsed;
    return parsed;
  } catch {
    return null;
  }
}

export function clearVerificationResult() {
  inMemoryResult = null;
  try {
    window.sessionStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage access errors.
  }
}

function buildSubmissionObservations(contentType, content, fileName) {
  const observations = [];

  if (contentType === 'Text') {
    if (content) {
      observations.push(`Received ${content.length} characters of text for manual review.`);
    }
    observations.push('Look for specific dates, named officials or institutions, and primary evidence behind the claim.');
  } else if (contentType === 'URL') {
    if (isValidHttpUrl(content)) {
      const host = new URL(content).hostname;
      observations.push(`Submitted link points to domain "${host}".`);
    } else if (content) {
      observations.push('The submitted entry does not include a full http:// or https:// web address.');
    }
    observations.push('Check the publisher’s credibility, author byline, publication date, and whether independent outlets report the same story.');
  } else {
    const label = contentType.toLowerCase();
    observations.push(
      fileName
        ? `Recorded ${label} filename "${fileName}" for reference.`
        : `Recorded ${label} details submitted in the fact-check form.`,
    );
    observations.push(
      `Inspect the original ${label} context, upload date, and editing clues before sharing it further.`,
    );
  }

  return observations;
}

function buildSubmissionLimitations(contentType) {
  const limitations = [
    'This static frontend demo is not connected to a backend verification service or live AI analysis.',
    'External fact-checking databases and real-time news archives were not queried.',
  ];

  if (contentType === 'Image' || contentType === 'Video' || contentType === 'Audio') {
    limitations.push(
      `${contentType} file analysis, reverse media search, and forensic metadata checks are not available in this browser-only preview.`,
    );
  }

  return limitations;
}

const HISTORY_RESULT_SUMMARY = {
  Verified: 'This submission matches a genuine record in KnowIT’s hardcoded history dataset.',
  False: 'This submission matches a fake record in KnowIT’s hardcoded history dataset.',
  Misleading: 'This submission matches a misleading record in KnowIT’s hardcoded history dataset.',
  Unverified: 'This submission matches a history record that still needs independent confirmation.',
};

/**
 * Reuses a hardcoded history record as the verification result so a matching
 * submission shows the same verdict, confidence, content, and source that the
 * history page already lists for that record.
 */
export function buildHistoryMatchedResult(record, submission = {}) {
  if (!record) return null;

  const verdict = normalizeVerdict(record.result);
  const confidence = typeof record.confidence === 'number' ? record.confidence : null;
  const resultLabel = record.result || 'Sample result';
  const confidenceLabel = confidence === null ? 'no confidence score' : `${confidence}% confidence`;

  return {
    id: `submission-${Date.now()}`,
    isDemo: true,
    sourceKind: 'history-match',
    matchedHistoryId: record.id,
    checkedAt: record.checkedAt,
    contentType: normalizeInputType(record.contentType),
    verdict,
    verdictSummary: `${HISTORY_RESULT_SUMMARY[verdict]} History result: ${resultLabel} (${confidenceLabel}).`,
    confidence,
    submitted: {
      content: record.originalContent || record.preview,
      fileName: submission.fileName || null,
      previewUrl: submission.previewUrl || null,
      mediaMimeType: submission.mediaMimeType || null,
      originLabel: record.source || null,
    },
    analysis: {
      explanation: record.originalContent || record.preview,
      observations: [
        `Matched hardcoded history record ${record.id}: ${record.preview}.`,
        `The recorded history result is ${resultLabel} with ${confidenceLabel}.`,
        record.source ? `Recorded sample origin: ${record.source}.` : 'Recorded from KnowIT’s sample verification history.',
      ],
      supportingPoints: [
        `Exact match found in KnowIT’s history dataset, so the same result is reused: ${resultLabel}.`,
      ],
      limitations: [
        'This result comes from KnowIT’s hardcoded demonstration history, not from a live verification service.',
        'External citation links are not included in the sample history dataset.',
      ],
    },
    sources: [],
    matchedSubmission: {
      content: typeof submission.content === 'string' ? submission.content : '',
      fileName: submission.fileName || null,
      previewUrl: submission.previewUrl || null,
      mediaMimeType: submission.mediaMimeType || null,
    },
  };
}

/**
 * Builds an honest frontend preview result for a user submission without
 * fabricating AI verification, confidence percentages, or fake source links.
 */
export function buildSubmissionResult({
  inputType,
  content = '',
  fileName = null,
  previewUrl = null,
  mediaMimeType = null,
}) {
  const contentType = normalizeInputType(inputType);
  const trimmedContent = typeof content === 'string' ? content.trim() : '';

  const matchedRecord = findHistoryRecordForSubmission(trimmedContent);
  if (matchedRecord) {
    return buildHistoryMatchedResult(matchedRecord, {
      content: trimmedContent,
      fileName,
      previewUrl,
      mediaMimeType,
    });
  }

  return {
    id: `submission-${Date.now()}`,
    isDemo: true,
    sourceKind: 'submission',
    checkedAt: new Date().toISOString(),
    contentType,
    verdict: 'Unverified',
    verdictSummary:
      'Your submission was captured in this frontend preview, but automated fact-checking is not connected yet.',
    confidence: null,
    submitted: {
      content: trimmedContent,
      fileName,
      previewUrl,
      mediaMimeType,
    },
    analysis: {
      explanation:
        'Because KnowIT currently runs as a frontend-only prototype without a verification backend, submitted claims remain Unverified until reviewed against reliable primary sources.',
      observations: buildSubmissionObservations(contentType, trimmedContent, fileName),
      supportingPoints: [],
      limitations: buildSubmissionLimitations(contentType),
    },
    sources: [],
  };
}

/**
 * Reuses an existing record from verificationHistory.js as a clearly labeled
 * demonstration result so users can preview different verdict states.
 */
export function buildDemoResultFromHistory(recordId) {
  const record = historyRecords.find((item) => item.id === recordId) || historyRecords[0];
  if (!record) return null;

  const verdict = normalizeVerdict(record.result);
  const summaryByVerdict = {
    Verified: 'This demonstration record matches confirmed sample reporting in KnowIT’s demo dataset.',
    False: 'This demonstration record illustrates a claim flagged as false in KnowIT’s sample dataset.',
    Misleading: 'This demonstration record illustrates a claim that mixes or reframes context in a misleading way.',
    Unverified: 'This demonstration record illustrates a claim that still needs independent confirmation.',
  };

  return {
    id: record.id,
    isDemo: true,
    sourceKind: 'sample-history',
    checkedAt: record.checkedAt,
    contentType: normalizeInputType(record.contentType),
    verdict,
    verdictSummary: summaryByVerdict[verdict],
    confidence: typeof record.confidence === 'number' ? record.confidence : null,
    submitted: {
      content: record.originalContent || record.preview,
      fileName: null,
      previewUrl: null,
      mediaMimeType: null,
      originLabel: record.source || null,
    },
    analysis: {
      explanation: record.originalContent || record.preview,
      observations: [
        `Sample check category: ${normalizeInputType(record.contentType)}.`,
        record.source ? `Recorded sample origin: ${record.source}.` : 'Recorded from KnowIT sample verification history.',
      ],
      supportingPoints: [
        `Sample dataset entry (${record.id}) reused from KnowIT’s local demonstration history.`,
      ],
      limitations: [
        'This is static demonstration data from the frontend sample history — not a live verification.',
        'External citation links are not included in the sample history dataset.',
      ],
    },
    sources: [],
  };
}

export function getSampleDemoOptions() {
  const targetIds = ['hist-002', 'hist-001', 'hist-003'];
  const options = targetIds
    .map((id) => historyRecords.find((record) => record.id === id))
    .filter(Boolean)
    .map((record) => ({
      id: record.id,
      verdict: normalizeVerdict(record.result),
      label: `${normalizeVerdict(record.result)} sample (${record.contentType})`,
    }));

  options.push({
    id: 'demo-misleading',
    verdict: 'Misleading',
    label: 'Misleading sample (Image)',
  });

  return options;
}

export function loadSampleDemoResult(sampleId) {
  if (sampleId === 'demo-misleading') {
    const baseRecord = historyRecords.find((record) => record.id === 'hist-003');
    return {
      id: 'demo-misleading',
      isDemo: true,
      sourceKind: 'sample-demo',
      checkedAt: new Date().toISOString(),
      contentType: 'Image',
      verdict: 'Misleading',
      verdictSummary:
        'Demonstration example: a real photo or statement presented with missing or altered context.',
      confidence: null,
      submitted: {
        content:
          baseRecord?.originalContent ||
          'A widely shared image appears to show a flooded city street shared as today’s storm without confirming when or where it was taken.',
        fileName: 'flooded-street-sample.png',
        previewUrl: null,
        mediaMimeType: null,
        originLabel: baseRecord?.source || 'Sample social media post',
      },
      analysis: {
        explanation:
          'Misleading posts often reuse genuine photos, clips, or partial facts under a different date, location, or headline to create a false impression.',
        observations: [
          'The visual scene may depict a real event, but the caption attaches an unconfirmed date or location.',
          'Recycled storm and protest imagery frequently resurfaces during unrelated breaking news.',
        ],
        supportingPoints: [
          'Demonstration example illustrating the Misleading verdict layout without fabricating external citations.',
        ],
        limitations: [
          'This is a static frontend demonstration example — no real image forensics or reverse search was executed.',
        ],
      },
      sources: [],
    };
  }

  return buildDemoResultFromHistory(sampleId);
}
