import { Box, Chip, Paper, Stack, Typography } from '@mui/material';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import PsychologyRoundedIcon from '@mui/icons-material/PsychologyRounded';
import SchoolRoundedIcon from '@mui/icons-material/SchoolRounded';
import TaskAltRoundedIcon from '@mui/icons-material/TaskAltRounded';
import TuneRoundedIcon from '@mui/icons-material/TuneRounded';
import UploadFileRoundedIcon from '@mui/icons-material/UploadFileRounded';
import SectionHeading from './SectionHeading';
import { workflowSteps } from '../../data/aboutContent';
import { pillSx, sectionPaperSx, softCardSx } from './aboutStyles';
import './aboutAnimations.css';

const icons = {
  upload: <UploadFileRoundedIcon />,
  settings: <TuneRoundedIcon />,
  psychology: <PsychologyRoundedIcon />,
  verified: <TaskAltRoundedIcon />,
  school: <SchoolRoundedIcon />,
};

export default function HowItWorksSection() {
  return (
    <Paper elevation={0} component="section" aria-labelledby="how-it-works-heading" sx={{ ...sectionPaperSx, mt: { xs: 3, md: 4 } }}>
      <SectionHeading
        id="how-it-works-heading"
        eyebrow="The workflow"
        icon={<TuneRoundedIcon />}
        title="How KnowIT Works"
        description="Five clear steps take a piece of content from “Is this real?” to a result you can understand and act on."
      />

      <Box sx={{ position: 'relative', mt: { xs: 3, md: 4 } }}>
        <Box
          aria-hidden="true"
          sx={{
            display: { xs: 'none', md: 'block' },
            position: 'absolute',
            top: 24,
            left: '10%',
            right: '10%',
            height: 3,
            borderRadius: 999,
            bgcolor: '#efe7f7',
            zIndex: 0,
          }}
        />
        <Box
          aria-hidden="true"
          sx={{
            display: { xs: 'block', md: 'none' },
            position: 'absolute',
            left: 24,
            top: 22,
            bottom: 22,
            width: 3,
            borderRadius: 999,
            bgcolor: '#efe7f7',
            zIndex: 0,
          }}
        />

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'repeat(5, minmax(0, 1fr))' },
            gap: { xs: 2, md: 1.5 },
          }}
        >
          {workflowSteps.map((step) => (
            <Box
              key={step.id}
              sx={{
                position: 'relative',
                pl: { xs: 7, md: 0 },
                minWidth: 0,
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              <Box
                sx={{
                  position: 'absolute',
                  top: 0,
                  left: { xs: 0, md: '50%' },
                  transform: { md: 'translateX(-50%)' },
                  width: 50,
                  height: 50,
                  borderRadius: '50%',
                  display: 'grid',
                  placeItems: 'center',
                  bgcolor: step.bgcolor,
                  color: step.color,
                  border: '4px solid #ffffff',
                  boxShadow: '0 8px 18px rgba(150, 130, 180, 0.14)',
                  zIndex: 2,
                  fontWeight: 900,
                  fontSize: '1.05rem',
                }}
              >
                {step.step}
              </Box>

              <Box
                className="about-lift"
                sx={{
                  ...softCardSx,
                  mt: { xs: 0, md: 7 },
                  p: { xs: 1.75, sm: 2 },
                  flex: 1,
                  bgcolor: '#ffffff',
                  border: '1px solid #f0e6f2',
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
                  <Box
                    sx={{
                      width: 38,
                      height: 38,
                      borderRadius: '12px',
                      display: 'grid',
                      placeItems: 'center',
                      bgcolor: step.bgcolor,
                      color: step.color,
                      flexShrink: 0,
                    }}
                  >
                    {icons[step.icon]}
                  </Box>
                  <Typography sx={{ color: step.color, fontWeight: 900, fontSize: '0.76rem', letterSpacing: '0.05em' }}>
                    STEP {step.step}
                  </Typography>
                </Stack>

                <Typography component="h3" sx={{ mt: 1.25, color: '#4a4268', fontWeight: 900, fontSize: '1rem', lineHeight: 1.3 }}>
                  {step.title}
                </Typography>
                <Typography variant="body2" sx={{ mt: 0.6, color: '#7a7394', lineHeight: 1.65 }}>
                  {step.description}
                </Typography>

                <Stack direction="row" spacing={0.6} useFlexGap sx={{ mt: 1.25, flexWrap: 'wrap' }}>
                  {step.items.map((item) => (
                    <Chip key={item} label={item} size="small" sx={{ ...pillSx, bgcolor: step.bgcolor, color: step.color, border: '1px solid #ffffff' }} />
                  ))}
                </Stack>
              </Box>
            </Box>
          ))}
        </Box>
      </Box>

      <Stack
        direction="row"
        spacing={1}
        sx={{
          mt: { xs: 2.5, md: 3 },
          p: 1.5,
          alignItems: 'flex-start',
          bgcolor: '#fbfaff',
          borderRadius: '16px',
          border: '1px solid #ece8f7',
        }}
      >
        <InfoOutlinedIcon sx={{ color: '#7a739a', fontSize: 20, mt: 0.1, flexShrink: 0 }} />
        <Typography variant="body2" sx={{ color: '#7a7394', lineHeight: 1.65 }}>
          The current frontend demonstrates this flow with sample results. Model analysis, OCR and live language
          processing are planned backend capabilities.
        </Typography>
      </Stack>
    </Paper>
  );
}
