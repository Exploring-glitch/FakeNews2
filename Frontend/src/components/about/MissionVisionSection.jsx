import { Box, Chip, Paper, Typography } from '@mui/material';
import FlagRoundedIcon from '@mui/icons-material/FlagRounded';
import VisibilityRoundedIcon from '@mui/icons-material/VisibilityRounded';
import SectionHeading from './SectionHeading';
import { missionVision } from '../../data/aboutContent';
import { sectionPaperSx } from './aboutStyles';
import './aboutAnimations.css';

const icons = {
  mission: <FlagRoundedIcon />,
  vision: <VisibilityRoundedIcon />,
};

export default function MissionVisionSection() {
  return (
    <Paper elevation={0} component="section" aria-labelledby="mission-vision-heading" sx={{ ...sectionPaperSx, mt: { xs: 3, md: 4 } }}>
      <SectionHeading
        id="mission-vision-heading"
        eyebrow="What guides us"
        icon={<FlagRoundedIcon />}
        title="Our Mission and Vision"
        description="A simple purpose and a long-term picture keep KnowIT focused on people, not just predictions."
      />

      <Box
        sx={{
          mt: { xs: 2.5, md: 3.5 },
          display: 'grid',
          gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'repeat(2, minmax(0, 1fr))' },
          gap: { xs: 1.75, md: 2.25 },
        }}
      >
        {missionVision.map((item, index) => (
          <Paper
            key={item.id}
            elevation={0}
            component="article"
            className={`about-lift${index === 1 ? ' about-pop about-pop--delay-1' : ''}`}
            sx={{
              position: 'relative',
              overflow: 'hidden',
              p: { xs: 2.25, sm: 3 },
              borderRadius: { xs: '18px', sm: '24px' },
              bgcolor: item.bgcolor,
              border: `1px solid ${item.border}`,
              boxShadow: '0 10px 26px rgba(150, 130, 180, 0.08)',
            }}
          >
            <Box
              aria-hidden="true"
              sx={{
                position: 'absolute',
                top: -38,
                right: -28,
                width: 140,
                height: 140,
                borderRadius: '50%',
                bgcolor: '#ffffff',
                opacity: 0.55,
              }}
            />

            <Box sx={{ position: 'relative' }}>
              <Box
                sx={{
                  width: 50,
                  height: 50,
                  borderRadius: '16px',
                  display: 'grid',
                  placeItems: 'center',
                  bgcolor: '#ffffff',
                  color: item.color,
                  boxShadow: '0 8px 18px rgba(150, 130, 180, 0.1)',
                }}
              >
                {icons[item.icon]}
              </Box>
              <Chip
                label={item.label}
                size="small"
                sx={{ mt: 1.5, bgcolor: '#ffffff', color: item.color, fontWeight: 900, letterSpacing: '0.03em' }}
              />
              <Typography component="h3" sx={{ mt: 1.25, color: '#4a4268', fontWeight: 900, fontSize: { xs: '1.15rem', sm: '1.25rem' } }}>
                {item.id === 'mission' ? 'Make verification accessible' : 'Build an informed digital society'}
              </Typography>
              <Typography sx={{ mt: 0.75, color: '#6f688c', lineHeight: 1.8, fontSize: { xs: '0.96rem', sm: '1rem' } }}>
                {item.text}
              </Typography>
            </Box>
          </Paper>
        ))}
      </Box>
    </Paper>
  );
}
