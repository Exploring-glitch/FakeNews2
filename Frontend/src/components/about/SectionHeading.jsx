import { Box, Chip, Typography } from '@mui/material';
import { sectionChipSx, sectionLeadSx, sectionTitleSx } from './aboutStyles';

export default function SectionHeading({ id, eyebrow, title, description, icon, align = 'center', sx }) {
  return (
    <Box sx={{ textAlign: align, maxWidth: align === 'center' ? 720 : 640, mx: align === 'center' ? 'auto' : 0, ...sx }}>
      {eyebrow ? <Chip icon={icon} label={eyebrow} sx={sectionChipSx} /> : null}
      <Typography id={id} component="h2" variant="h3" sx={sectionTitleSx}>
        {title}
      </Typography>
      {description ? (
        <Typography color="text.secondary" sx={sectionLeadSx}>
          {description}
        </Typography>
      ) : null}
    </Box>
  );
}
