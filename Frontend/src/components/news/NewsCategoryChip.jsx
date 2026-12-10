import { Chip } from '@mui/material';
import { getCategoryStyle } from './newsStyles';

export default function NewsCategoryChip({ category, size = 'small', sx }) {
  const palette = getCategoryStyle(category);

  return (
    <Chip
      label={category}
      size={size}
      sx={{
        bgcolor: palette.bg,
        color: palette.color,
        border: `1px solid ${palette.border}`,
        fontWeight: 700,
        maxWidth: '100%',
        '& .MuiChip-label': { px: 1.25, overflow: 'hidden', textOverflow: 'ellipsis' },
        ...sx,
      }}
    />
  );
}
