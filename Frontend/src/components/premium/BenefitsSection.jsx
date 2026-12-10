import { Box, Paper, Typography } from '@mui/material';
import AutoAwesomeRoundedIcon from '@mui/icons-material/AutoAwesomeRounded';
import HistoryRoundedIcon from '@mui/icons-material/HistoryRounded';
import InsightsRoundedIcon from '@mui/icons-material/InsightsRounded';
import VerifiedUserRoundedIcon from '@mui/icons-material/VerifiedUserRounded';
import WorkspacePremiumRoundedIcon from '@mui/icons-material/WorkspacePremiumRounded';
import PremiumSectionHeading from './PremiumSectionHeading';
import { premiumBenefits } from '../../data/premiumContent';
import { premiumSectionPaperSx, premiumSoftCardSx } from './premiumStyles';
import './premiumAnimations.css';

const icons = {
  insights: <InsightsRoundedIcon />,
  verified: <VerifiedUserRoundedIcon />,
  history: <HistoryRoundedIcon />,
  sparkle: <AutoAwesomeRoundedIcon />,
};

export default function BenefitsSection() {
  return (
    <Paper elevation={0} component="section" aria-labelledby="benefits-heading" sx={{ ...premiumSectionPaperSx, mt: { xs: 3, md: 4 } }}>
      <PremiumSectionHeading
        id="benefits-heading"
        eyebrow="The premium direction"
        icon={<WorkspacePremiumRoundedIcon />}
        title="Why Choose KnowIT Premium?"
        description="Premium is still taking shape. These are the directions it is designed to explore, not features that are live today."
      />

      <Box
        sx={{
          mt: { xs: 2.5, md: 3.5 },
          display: 'grid',
          gridTemplateColumns: { xs: 'minmax(0, 1fr)', sm: 'repeat(2, minmax(0, 1fr))' },
          gap: { xs: 1.5, md: 2 },
        }}
      >
        {premiumBenefits.map((benefit, index) => (
          <Box
            key={benefit.id}
            className={`premium-lift${index === 0 ? ' premium-pop' : ''}`}
            sx={{
              ...premiumSoftCardSx,
              p: { xs: 1.9, sm: 2.25 },
              bgcolor: benefit.bgcolor,
              border: '1px solid #ffffff',
              display: 'flex',
              alignItems: 'flex-start',
              gap: 1.5,
            }}
          >
            <Box
              sx={{
                width: 46,
                height: 46,
                flexShrink: 0,
                borderRadius: '15px',
                display: 'grid',
                placeItems: 'center',
                bgcolor: '#ffffff',
                color: benefit.color,
                boxShadow: '0 6px 14px rgba(150, 130, 180, 0.1)',
              }}
            >
              {icons[benefit.icon]}
            </Box>
            <Box sx={{ minWidth: 0 }}>
              <Typography component="h3" sx={{ color: '#4a4268', fontWeight: 900, fontSize: '1rem', lineHeight: 1.35 }}>
                {benefit.title}
              </Typography>
              <Typography variant="body2" sx={{ mt: 0.6, color: '#6f688c', lineHeight: 1.7 }}>
                {benefit.text}
              </Typography>
            </Box>
          </Box>
        ))}
      </Box>

      <Typography variant="caption" sx={{ display: 'block', mt: 2.25, color: '#8a81a8', textAlign: 'center', lineHeight: 1.6 }}>
        Premium capabilities described here are planned or under consideration. They are not currently operational.
      </Typography>
    </Paper>
  );
}
