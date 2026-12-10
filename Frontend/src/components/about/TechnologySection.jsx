import { Alert, Box, Chip, Paper, Typography } from '@mui/material';
import AccountTreeRoundedIcon from '@mui/icons-material/AccountTreeRounded';
import BuildRoundedIcon from '@mui/icons-material/BuildRounded';
import CodeRoundedIcon from '@mui/icons-material/CodeRounded';
import DnsRoundedIcon from '@mui/icons-material/DnsRounded';
import HubRoundedIcon from '@mui/icons-material/HubRounded';
import ImageSearchRoundedIcon from '@mui/icons-material/ImageSearchRounded';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import PsychologyRoundedIcon from '@mui/icons-material/PsychologyRounded';
import ScienceRoundedIcon from '@mui/icons-material/ScienceRounded';
import StorageRoundedIcon from '@mui/icons-material/StorageRounded';
import TranslateRoundedIcon from '@mui/icons-material/TranslateRounded';
import SectionHeading from './SectionHeading';
import { aboutDisclaimer, technologyGroups } from '../../data/aboutContent';
import { sectionPaperSx, softCardSx } from './aboutStyles';
import './aboutAnimations.css';

const icons = {
  web: <CodeRoundedIcon />,
  server: <DnsRoundedIcon />,
  psychology: <PsychologyRoundedIcon />,
  translate: <TranslateRoundedIcon />,
  models: <HubRoundedIcon />,
  science: <ScienceRoundedIcon />,
  database: <StorageRoundedIcon />,
  image: <ImageSearchRoundedIcon />,
  build: <BuildRoundedIcon />,
  git: <AccountTreeRoundedIcon />,
};

export default function TechnologySection() {
  return (
    <Paper elevation={0} component="section" aria-labelledby="technology-heading" sx={{ ...sectionPaperSx, mt: { xs: 3, md: 4 } }}>
      <SectionHeading
        id="technology-heading"
        eyebrow="Under the hood"
        icon={<CodeRoundedIcon />}
        title="Powered by Technology"
        description="The project brings together a React frontend, a Python and Flask backend plan, and a machine learning stack for language understanding."
      />

      <Box
        sx={{
          mt: { xs: 2.5, md: 3.5 },
          display: 'grid',
          gridTemplateColumns: { xs: 'minmax(0, 1fr)', sm: 'repeat(2, minmax(0, 1fr))' },
          gap: { xs: 1.5, md: 2 },
        }}
      >
        {technologyGroups.map((group) => (
          <Box
            key={group.id}
            className="about-lift"
            sx={{
              ...softCardSx,
              p: { xs: 1.75, sm: 2 },
              bgcolor: group.bgcolor,
              border: '1px solid #ffffff',
              minWidth: 0,
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.25 }}>
              <Box
                sx={{
                  width: 42,
                  height: 42,
                  flexShrink: 0,
                  borderRadius: '13px',
                  display: 'grid',
                  placeItems: 'center',
                  bgcolor: '#ffffff',
                  color: group.color,
                  boxShadow: '0 6px 14px rgba(150, 130, 180, 0.1)',
                }}
              >
                {icons[group.icon]}
              </Box>
              <Box sx={{ minWidth: 0 }}>
                <Typography component="h3" sx={{ color: '#4a4268', fontWeight: 900, fontSize: '0.98rem', lineHeight: 1.3 }}>
                  {group.title}
                </Typography>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.6, mt: 0.85 }}>
                  {group.items.map((item) => (
                    <Chip
                      key={item}
                      label={item}
                      size="small"
                      sx={{
                        bgcolor: '#ffffff',
                        color: group.color,
                        fontWeight: 800,
                        border: '1px solid #ffffff',
                        height: 'auto',
                        '& .MuiChip-label': { py: 0.35, whiteSpace: 'normal', lineHeight: 1.35 },
                      }}
                    />
                  ))}
                </Box>
                {group.note ? (
                  <Typography variant="caption" sx={{ display: 'block', mt: 0.85, color: '#8a6a3a', lineHeight: 1.5 }}>
                    {group.note}
                  </Typography>
                ) : null}
              </Box>
            </Box>
          </Box>
        ))}
      </Box>

      <Alert
        severity="info"
        icon={<InfoOutlinedIcon />}
        sx={{ mt: { xs: 2, md: 2.5 }, borderRadius: '16px', bgcolor: '#eef5ff', color: '#4f6f92', '& .MuiAlert-message': { lineHeight: 1.65 } }}
      >
        {aboutDisclaimer}
      </Alert>
    </Paper>
  );
}
