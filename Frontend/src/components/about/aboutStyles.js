export const sectionPaperSx = {
  p: { xs: 2.25, sm: 3.25, md: 4.5 },
  borderRadius: { xs: '18px', sm: '24px', md: '28px' },
  border: '1px solid #f0e6f2',
  bgcolor: '#ffffff',
  boxShadow: '0 16px 40px rgba(180, 150, 200, 0.1)',
  overflow: 'hidden',
};

export const sectionChipSx = {
  mb: 1.75,
  bgcolor: '#eaf8ff',
  color: '#5f7ea6',
  fontWeight: 700,
};

export const sectionTitleSx = {
  color: '#6f7fe0',
  fontWeight: 900,
  fontSize: { xs: '1.6rem', sm: '2rem', md: '2.4rem' },
  lineHeight: 1.15,
};

export const sectionLeadSx = {
  mt: 1.25,
  color: '#7a7394',
  lineHeight: 1.75,
  fontSize: { xs: '0.98rem', md: '1.04rem' },
};

export const softCardSx = {
  borderRadius: '20px',
  border: '1px solid #ffffff',
  boxShadow: '0 8px 20px rgba(150, 130, 180, 0.08)',
};

export const pillSx = {
  bgcolor: 'rgba(255, 255, 255, 0.78)',
  color: '#5f5a86',
  border: '1px solid rgba(255, 255, 255, 0.9)',
  fontWeight: 700,
  height: 'auto',
  '& .MuiChip-label': { py: 0.45, whiteSpace: 'normal' },
};

export const primaryCtaSx = {
  borderRadius: 999,
  px: { xs: 3, sm: 3.5 },
  py: 1.1,
  fontWeight: 800,
  boxShadow: '0 14px 28px rgba(123, 143, 230, 0.28)',
  background: 'linear-gradient(90deg, #7b8fe6, #ff9ec2)',
  '&:hover': {
    background: 'linear-gradient(90deg, #6f7fe0, #ff8fb6)',
    boxShadow: '0 16px 32px rgba(123, 143, 230, 0.34)',
  },
};

export const outlineCtaSx = {
  borderRadius: 999,
  px: { xs: 3, sm: 3.5 },
  py: 1.1,
  fontWeight: 800,
  borderColor: '#d9cdea',
  color: '#6f7fe0',
  bgcolor: '#ffffff',
  '&:hover': { borderColor: '#b9a9e8', bgcolor: '#f8f5fb' },
};
