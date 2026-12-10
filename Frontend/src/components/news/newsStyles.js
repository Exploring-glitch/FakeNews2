const categoryStyles = {
  India: { bg: '#e8fbf3', color: '#4f8a76', border: '#c9eddd' },
  World: { bg: '#eaf8ff', color: '#4f7ea6', border: '#cbe9f8' },
  Technology: { bg: '#eef0ff', color: '#5f6bb0', border: '#dce1fb' },
  Politics: { bg: '#fff7e2', color: '#a8894f', border: '#ffe4b5' },
  'Fact Check': { bg: '#ffe7f1', color: '#b84d72', border: '#ffc9d9' },
  'Social Media & Misinformation': { bg: '#f3ebff', color: '#7a5a9a', border: '#e4d4f5' },
};

export function getCategoryStyle(category) {
  return categoryStyles[category] || { bg: '#fbfaff', color: '#5f5a86', border: '#ece8f7' };
}

export const newsFieldSx = {
  '& .MuiOutlinedInput-root': {
    bgcolor: '#fbfaff',
    borderRadius: '14px',
    '& fieldset': { borderColor: '#eadff0' },
    '&:hover fieldset': { borderColor: '#d8c8e8' },
    '&.Mui-focused fieldset': { borderColor: '#9aa9ee', borderWidth: 2 },
  },
  '& .MuiInputLabel-root': { color: '#8a81a8' },
};

export const headlineButtonSx = {
  display: 'block',
  width: '100%',
  border: 0,
  p: 0,
  m: 0,
  bgcolor: 'transparent',
  color: '#4a4268',
  font: 'inherit',
  fontWeight: 900,
  textAlign: 'left',
  textDecoration: 'none',
  cursor: 'pointer',
  '&:hover': { color: '#6f7fe0' },
};
