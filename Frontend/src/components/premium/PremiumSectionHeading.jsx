import { Box, Chip, Typography } from '@mui/material';
import { premiumSectionChipSx, premiumSectionLeadSx, premiumSectionTitleSx } from './premiumStyles';

export default function PremiumSectionHeading({ id, eyebrow, title, description, icon, align = 'center', sx }) {
  return (
    <Box sx={{ textAlign: align, maxWidth: align === 'center' ? 720 : 640, mx: align === 'center' ? 'auto' : 0, ...sx }}>
      {eyebrow ? <Chip icon={icon} label={eyebrow} sx={premiumSectionChipSx} /> : null}
      <Typography id={id} component="h2" variant="h3" sx={premiumSectionTitleSx}>
        {title}
      </Typography>
      {description ? (
        <Typography color="text.secondary" sx={premiumSectionLeadSx}>
          {description}
        </Typography>
      ) : null}
    </Box>
  );
}
