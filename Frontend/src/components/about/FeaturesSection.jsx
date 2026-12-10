import { Box, Chip, Paper, Stack, Typography } from '@mui/material';
import AutoAwesomeRoundedIcon from '@mui/icons-material/AutoAwesomeRounded';
import HistoryRoundedIcon from '@mui/icons-material/HistoryRounded';
import ImageRoundedIcon from '@mui/icons-material/ImageRounded';
import LinkRoundedIcon from '@mui/icons-material/LinkRounded';
import MovieRoundedIcon from '@mui/icons-material/MovieRounded';
import SmartToyRoundedIcon from '@mui/icons-material/SmartToyRounded';
import TranslateRoundedIcon from '@mui/icons-material/TranslateRounded';
import SectionHeading from './SectionHeading';
import { coreFeatures } from '../../data/aboutContent';
import { sectionPaperSx, softCardSx } from './aboutStyles';
import './aboutAnimations.css';

const icons = {
  translate: <TranslateRoundedIcon />,
  link: <LinkRoundedIcon />,
  image: <ImageRoundedIcon />,
  movie: <MovieRoundedIcon />,
  message: <SmartToyRoundedIcon />,
  history: <HistoryRoundedIcon />,
};

const statusStyles = {
  Planned: { bgcolor: '#fff7e2', color: '#a8894f' },
  'Frontend demo': { bgcolor: '#eaf8ff', color: '#4f7ea6' },
  'Under development': { bgcolor: '#ffe7f1', color: '#b84d72' },
  'Demo available': { bgcolor: '#e8fbf3', color: '#4f8a76' },
};

export default function FeaturesSection() {
  return (
    <Paper elevation={0} component="section" aria-labelledby="features-heading" sx={{ ...sectionPaperSx, mt: { xs: 3, md: 4 } }}>
      <SectionHeading
        id="features-heading"
        eyebrow="What KnowIT offers"
        icon={<AutoAwesomeRoundedIcon />}
        title="Our Core Features"
        description="A growing toolkit for checking the content people meet every day. Each card shows its current status honestly."
      />

      <Box
        sx={{
          mt: { xs: 2.5, md: 3.5 },
          display: 'grid',
          gridTemplateColumns: { xs: 'minmax(0, 1fr)', sm: 'repeat(2, minmax(0, 1fr))', lg: 'repeat(3, minmax(0, 1fr))' },
          gap: { xs: 1.5, md: 2 },
        }}
      >
        {coreFeatures.map((feature) => {
          const status = statusStyles[feature.status] || statusStyles.Planned;

          return (
            <Box
              key={feature.id}
              className="about-lift"
              sx={{
                ...softCardSx,
                p: { xs: 1.9, sm: 2.15 },
                bgcolor: feature.bgcolor,
                border: '1px solid #ffffff',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              <Stack direction="row" spacing={1.25} sx={{ alignItems: 'center', justifyContent: 'space-between' }}>
                <Box
                  sx={{
                    width: 44,
                    height: 44,
                    borderRadius: '14px',
                    display: 'grid',
                    placeItems: 'center',
                    bgcolor: '#ffffff',
                    color: feature.color,
                    boxShadow: '0 6px 14px rgba(150, 130, 180, 0.1)',
                  }}
                >
                  {icons[feature.icon]}
                </Box>
                <Chip
                  label={feature.status}
                  size="small"
                  sx={{ bgcolor: status.bgcolor, color: status.color, fontWeight: 800, border: '1px solid #ffffff' }}
                />
              </Stack>

              <Typography component="h3" sx={{ mt: 1.35, color: '#4a4268', fontWeight: 900, fontSize: '1rem', lineHeight: 1.35 }}>
                {feature.title}
              </Typography>
              <Typography variant="body2" sx={{ mt: 0.65, color: '#6f688c', lineHeight: 1.7 }}>
                {feature.text}
              </Typography>
            </Box>
          );
        })}
      </Box>

      <Typography variant="caption" sx={{ display: 'block', mt: 2, color: '#8a81a8', textAlign: 'center', lineHeight: 1.6 }}>
        “Planned” and “Under development” features are not yet operational. “Frontend demo” and “Demo available” describe
        local sample behaviour in this build.
      </Typography>
    </Paper>
  );
}
