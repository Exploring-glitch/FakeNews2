export const contentTypeStyles = {
  Text: { bgcolor: '#e7ebff', color: '#5f6fb8' },
  URL: { bgcolor: '#eaf8ff', color: '#5f7ea6' },
  Image: { bgcolor: '#e8fbf3', color: '#4f8a76' },
  Video: { bgcolor: '#ffe7f1', color: '#c06a8c' },
  Audio: { bgcolor: '#fff7e2', color: '#a8894f' },
};

export function getContentTypeStyle(contentType) {
  return contentTypeStyles[contentType] || contentTypeStyles.Text;
}
