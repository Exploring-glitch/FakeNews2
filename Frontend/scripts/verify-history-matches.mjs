import assert from 'node:assert/strict';
import { historyRecords } from '../src/data/verificationHistory.js';
import { findHistoryRecordForSubmission } from '../src/data/historyMatching.js';
import { buildSubmissionResult } from '../src/router/verificationResultStore.js';

const verdictByHistoryResult = {
  Fake: 'False',
  Genuine: 'Verified',
  'Needs Verification': 'Unverified',
};

const inputTypeByContentType = {
  Text: 'Text',
  URL: 'Link',
  Image: 'Images/Screenshot',
  Video: 'Video',
  Audio: 'Audio',
};

let checks = 0;

function check(condition, message) {
  assert.ok(condition, message);
  checks += 1;
}

for (const record of historyRecords) {
  const samples = [record.preview, record.originalContent].filter(Boolean);

  for (const sample of samples) {
    const match = findHistoryRecordForSubmission(sample);
    check(match?.id === record.id, `Expected "${sample}" to match ${record.id}.`);

    const result = buildSubmissionResult({
      inputType: inputTypeByContentType[record.contentType] || record.contentType,
      content: sample,
    });

    check(result.matchedHistoryId === record.id, `Expected submission result to reuse ${record.id}.`);
    check(
      result.verdict === verdictByHistoryResult[record.result],
      `Expected ${record.result} to map to ${verdictByHistoryResult[record.result]}.`,
    );
    check(result.confidence === record.confidence, `Expected confidence ${record.confidence}.`);
    check(
      result.contentType === (record.contentType === 'URL' ? 'URL' : record.contentType),
      `Expected content type ${record.contentType}.`,
    );
    check(
      result.submitted.content === (record.originalContent || record.preview),
      `Expected submitted content from ${record.id}.`,
    );
    check(result.submitted.originLabel === record.source, `Expected source ${record.source}.`);
  }
}

const urlAliases = [
  ['https://www.bbc.com/news/health-community-vaccination-drive/', 'hist-002'],
  ['http://reuters.com/world/agency-confirms-report', 'hist-012'],
  ['health-secrets-now.example/miracle-cure', 'hist-007'],
];

for (const [alias, expectedId] of urlAliases) {
  check(
    findHistoryRecordForSubmission(alias)?.id === expectedId,
    `Expected URL alias "${alias}" to match ${expectedId}.`,
  );
}

const unmatched = buildSubmissionResult({
  inputType: 'Text',
  content: 'A completely unrelated claim about moon cheese exports.',
});

check(unmatched.matchedHistoryId === undefined, 'Unrelated submissions should not reuse a history record.');
check(unmatched.verdict === 'Unverified', 'Unrelated submissions should stay Unverified.');

const unrelatedArticleWithCitation = buildSubmissionResult({
  inputType: 'Text',
  content:
    'My unrelated cooking article happens to cite https://www.bbc.com/news/health-community-vaccination-drive as one example.',
});

check(
  unrelatedArticleWithCitation.matchedHistoryId === undefined,
  'Long text that merely contains a history URL should not reuse that record.',
);

console.log(`Verified ${historyRecords.length} history records with ${checks} assertions.`);
