export const authCardSx = {
  position: 'relative',
  overflow: 'hidden',
  width: '100%',
  maxWidth: 500,
  mx: 'auto',
  p: { xs: 2.5, sm: 3.5, md: 4 },
  borderRadius: { xs: '20px', sm: '24px', md: '28px' },
  bgcolor: '#ffffff',
  border: '1px solid #f0e6f2',
  boxShadow: '0 16px 40px rgba(180, 150, 200, 0.12)',
  boxSizing: 'border-box',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 5,
    background: 'linear-gradient(90deg, #7b8fe6, #ff9ec2)',
  },
};

export const authFieldSx = {
  '& .MuiOutlinedInput-root': {
    bgcolor: '#fbfaff',
    borderRadius: '14px',
    transition: 'background-color 0.15s ease, box-shadow 0.15s ease',
    '& fieldset': { borderColor: '#eadff0', transition: 'border-color 0.15s ease' },
    '&:hover fieldset': { borderColor: '#d4c3e8' },
    '&.Mui-focused': {
      bgcolor: '#ffffff',
      boxShadow: '0 0 0 3px rgba(123, 143, 230, 0.14)',
    },
    '&.Mui-focused fieldset': { borderColor: '#7b8fe6', borderWidth: '1.5px' },
    '&.Mui-error.Mui-focused': {
      boxShadow: '0 0 0 3px rgba(211, 47, 47, 0.12)',
    },
  },
  '& .MuiOutlinedInput-input': {
    py: 1.5,
    fontSize: '0.96rem',
    color: '#4a4268',
  },
  '& .MuiInputLabel-root': {
    color: '#7a7394',
    fontWeight: 600,
    fontSize: '0.94rem',
    '&.Mui-focused': { color: '#6f7fe0', fontWeight: 700 },
  },
  '& .MuiFormHelperText-root': {
    mt: 0.45,
    ml: 0.5,
    fontSize: '0.76rem',
    fontWeight: 600,
  },
};

export const authPrimaryButtonSx = {
  minHeight: 46,
  py: 1.25,
  borderRadius: 999,
  fontSize: '0.96rem',
  fontWeight: 800,
  letterSpacing: '0.01em',
  boxShadow: '0 10px 22px rgba(123, 143, 230, 0.28)',
  background: 'linear-gradient(90deg, #7b8fe6, #ff9ec2)',
  transition: 'transform 0.12s ease, box-shadow 0.15s ease, background 0.15s ease',
  '&:hover': {
    background: 'linear-gradient(90deg, #6b80dd, #ff8bb6)',
    boxShadow: '0 12px 26px rgba(123, 143, 230, 0.34)',
  },
  '&:active': {
    transform: 'translateY(1px)',
  },
  '&.Mui-disabled': {
    background: '#e8e3f0',
    color: '#b1a8c0',
  },
};

export const authSocialButtonSx = {
  minHeight: 44,
  py: 1,
  borderRadius: 999,
  borderColor: '#e7dff0',
  color: '#4a4268',
  bgcolor: '#ffffff',
  fontWeight: 700,
  fontSize: '0.92rem',
  transition: 'background-color 0.15s ease, border-color 0.15s ease, box-shadow 0.15s ease',
  '&:hover': {
    borderColor: '#cbbce3',
    bgcolor: '#fbfaff',
    boxShadow: '0 4px 12px rgba(180, 150, 200, 0.1)',
  },
};

export const authInlineLinkSx = {
  fontWeight: 800,
  color: '#6f7fe0',
  textDecoration: 'none',
  cursor: 'pointer',
  borderRadius: '4px',
  '&:hover': { color: '#5a6bd6', textDecoration: 'underline', textUnderlineOffset: '3px' },
};
