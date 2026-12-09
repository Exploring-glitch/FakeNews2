export const authCardSx = {
  width: '100%',
  maxWidth: 520,
  mx: 'auto',
  p: { xs: 2.5, sm: 3.5, md: 4 },
  borderRadius: { xs: '22px', md: '30px' },
  bgcolor: '#ffffff',
  border: '1px solid #f0e6f2',
  boxShadow: '0 24px 60px rgba(170, 145, 200, 0.16)',
  boxSizing: 'border-box',
};

export const authFieldSx = {
  '& .MuiOutlinedInput-root': {
    bgcolor: '#fbfaff',
    borderRadius: '14px',
    '& fieldset': { borderColor: '#eadff0' },
    '&:hover fieldset': { borderColor: '#d8c8e8' },
    '&.Mui-focused fieldset': { borderColor: '#9aa9ee', borderWidth: 2 },
  },
  '& .MuiFormHelperText-root': { ml: 0.5, fontWeight: 600 },
};

export const authPrimaryButtonSx = {
  py: 1.35,
  borderRadius: 999,
  fontWeight: 800,
  boxShadow: '0 12px 24px rgba(150, 135, 220, 0.28)',
  background: 'linear-gradient(90deg, #7b8fe6, #ff9ec2)',
  '&:hover': {
    background: 'linear-gradient(90deg, #6b80dd, #ff8bb6)',
    boxShadow: '0 14px 28px rgba(150, 135, 220, 0.34)',
  },
  '&.Mui-disabled': {
    background: '#e8e3f0',
    color: '#b1a8c0',
  },
};

export const authSocialButtonSx = {
  py: 1.1,
  borderRadius: 999,
  borderColor: '#eadff0',
  color: '#5f5a86',
  bgcolor: '#ffffff',
  fontWeight: 700,
  '&:hover': { borderColor: '#d8c8e8', bgcolor: '#fbfaff' },
};

export const authInlineLinkSx = {
  fontWeight: 800,
  color: '#6f7fe0',
  textDecoration: 'none',
  cursor: 'pointer',
  '&:hover': { textDecoration: 'underline' },
};
