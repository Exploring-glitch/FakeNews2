export const resultStyles = {
  Fake: {
    label: 'Fake',
    bgcolor: '#ffe3ec',
    color: '#b84d72',
    borderColor: '#ffc9d9',
  },
  Genuine: {
    label: 'Genuine',
    bgcolor: '#e8fbf3',
    color: '#4f8a76',
    borderColor: '#c9eddd',
  },
  'Needs Verification': {
    label: 'Needs Verification',
    bgcolor: '#fff7e2',
    color: '#a8894f',
    borderColor: '#ffe4b5',
  },
};

export function getResultStyle(result) {
  return resultStyles[result] || resultStyles['Needs Verification'];
}
