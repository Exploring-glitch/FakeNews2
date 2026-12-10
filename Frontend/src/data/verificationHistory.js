const daysAgo = (days, hour, minute) => {
  const date = new Date();
  date.setDate(date.getDate() - days);
  date.setHours(hour, minute, 0, 0);
  return date.toISOString();
};

export const historyRecords = [
  {
    id: 'hist-001',
    checkedAt: daysAgo(1, 9, 42),
    contentType: 'Text',
    preview: 'Breaking: Drinking coffee every hour reverses ageing, doctors say',
    result: 'Fake',
    confidence: 96,
    source: 'Forwarded WhatsApp message',
    originalContent:
      'Breaking: A new study claims drinking coffee every hour can reverse ageing. Doctors say the secret is a special bean extract available only through the link below. Share this with ten friends before it is taken down!',
  },
  {
    id: 'hist-002',
    checkedAt: daysAgo(2, 14, 18),
    contentType: 'URL',
    preview: 'bbc.com/news/health-community-vaccination-drive',
    result: 'Genuine',
    confidence: 91,
    source: 'bbc.com',
    originalContent:
      'Article URL: https://www.bbc.com/news/health-community-vaccination-drive — The report names local health officials, includes a publication date, and links to the original public health data.',
  },
  {
    id: 'hist-003',
    checkedAt: daysAgo(4, 18, 5),
    contentType: 'Image',
    preview: "Photo of flooded city street shared as 'today's storm'",
    result: 'Needs Verification',
    confidence: 68,
    source: 'Facebook post',
    originalContent:
      'A widely shared image appears to show a flooded city street. A reverse image search suggests the photo may have been taken during an earlier storm, but the exact location and date are still unconfirmed.',
  },
  {
    id: 'hist-004',
    checkedAt: daysAgo(6, 20, 37),
    contentType: 'Video',
    preview: 'Viral clip claims to show a celebrity endorsing a crypto token',
    result: 'Fake',
    confidence: 88,
    source: 'TikTok video',
    originalContent:
      'A 42-second video claims a well-known actor is endorsing a new cryptocurrency. The lip movements do not match the audio, and the original clip appears to have been edited with a different voice track.',
  },
  {
    id: 'hist-005',
    checkedAt: daysAgo(9, 11, 12),
    contentType: 'Audio',
    preview: 'Radio interview about the local library reopening',
    result: 'Genuine',
    confidence: 84,
    source: 'Community radio clip',
    originalContent:
      'Audio recording of a five-minute radio interview with the city librarian about the library reopening. The station, broadcast date, and interviewee could all be verified against the station schedule.',
  },
  {
    id: 'hist-006',
    checkedAt: daysAgo(12, 8, 55),
    contentType: 'Text',
    preview: "City council approves new weekend farmers' market",
    result: 'Genuine',
    confidence: 93,
    source: 'Local newspaper article',
    originalContent:
      'City council approves a new weekend farmers’ market starting next month. The claim matches the published council minutes and the meeting agenda, including the approved location and opening hours.',
  },
  {
    id: 'hist-007',
    checkedAt: daysAgo(16, 22, 10),
    contentType: 'URL',
    preview: 'health-secrets-now.example/miracle-cure',
    result: 'Fake',
    confidence: 79,
    source: 'Unknown health blog',
    originalContent:
      'Link promises a “miracle cure” that doctors are hiding from the public. The page has no author, no publication date, and the domain was registered only last week. The claim is not supported by any medical body.',
  },
  {
    id: 'hist-008',
    checkedAt: daysAgo(21, 7, 30),
    contentType: 'Image',
    preview: 'Screenshot of an official weather warning for the region',
    result: 'Genuine',
    confidence: 90,
    source: 'Weather service screenshot',
    originalContent:
      'Screenshot of a weather warning. The warning matches the national weather service’s published alert, including the issue time, affected areas, and the official warning colour code.',
  },
  {
    id: 'hist-009',
    checkedAt: daysAgo(27, 16, 44),
    contentType: 'Video',
    preview: 'Clip of a protest outside parliament — date unclear',
    result: 'Needs Verification',
    confidence: 62,
    source: 'X (Twitter) video',
    originalContent:
      'Video shows a crowd outside a parliament building, but the footage does not include a visible date or location marker. Older footage from a similar event is circulating, so the date remains unclear.',
  },
  {
    id: 'hist-010',
    checkedAt: daysAgo(33, 13, 21),
    contentType: 'Audio',
    preview: 'Leaked phone call claims to reveal a secret election plan',
    result: 'Fake',
    confidence: 86,
    source: 'Messaging app forward',
    originalContent:
      'An audio clip claims to be a leaked phone call about an election plan. The voices cannot be verified, the file has signs of splicing, and no credible outlet has reported the same conversation.',
  },
  {
    id: 'hist-011',
    checkedAt: daysAgo(41, 19, 8),
    contentType: 'Text',
    preview: 'New rule says all schools must start at 10 a.m.',
    result: 'Needs Verification',
    confidence: 74,
    source: 'Parent group post',
    originalContent:
      'Post claims all schools will start at 10 a.m. from next term. No official notice has been found, but a regional pilot programme is reportedly under discussion. The national rule is not confirmed.',
  },
  {
    id: 'hist-012',
    checkedAt: daysAgo(58, 10, 2),
    contentType: 'URL',
    preview: 'reuters.com/world/agency-confirms-report',
    result: 'Genuine',
    confidence: 89,
    source: 'reuters.com',
    originalContent:
      'Article URL: https://www.reuters.com/world/agency-confirms-report — The story includes named officials, a dateline, and corroborating reports from two other outlets with links to the original statements.',
  },
];

export const CONTENT_TYPES = ['Text', 'URL', 'Image', 'Video', 'Audio'];

export const RESULT_OPTIONS = ['Fake', 'Genuine', 'Needs Verification'];

export const DATE_RANGES = [
  { value: 'all', label: 'Any time', days: null },
  { value: '7', label: 'Last 7 days', days: 7 },
  { value: '30', label: 'Last 30 days', days: 30 },
  { value: '90', label: 'Last 90 days', days: 90 },
];

const dateFormatter = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  day: 'numeric',
  year: 'numeric',
});

const timeFormatter = new Intl.DateTimeFormat('en-US', {
  hour: 'numeric',
  minute: '2-digit',
});

export function formatHistoryDate(isoDate) {
  const date = new Date(isoDate);
  return `${dateFormatter.format(date)} · ${timeFormatter.format(date)}`;
}

export function isWithinDateRange(isoDate, rangeValue) {
  const range = DATE_RANGES.find((option) => option.value === rangeValue);
  if (!range || !range.days) return true;

  const checkedAt = new Date(isoDate).getTime();
  const cutoff = Date.now() - range.days * 24 * 60 * 60 * 1000;
  return checkedAt >= cutoff;
}
