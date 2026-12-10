import { Box, Paper, Stack, Typography } from '@mui/material';
import CheckCircleOutlineRoundedIcon from '@mui/icons-material/CheckCircleOutlineRounded';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import PsychologyOutlinedIcon from '@mui/icons-material/PsychologyOutlined';
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined';

function SubSectionHeading({ icon, title, color = '#5f5a86' }) {
  return (
    <Stack direction="row" spacing={1} sx={{ alignItems: 'center', mb: 1 }}>
      {icon}
      <Typography variant="subtitle2" sx={{ color, fontWeight: 900 }}>
        {title}
      </Typography>
    </Stack>
  );
}

export default function WhyThisResultSection({ analysis }) {
  const explanation = analysis?.explanation;
  const observations = Array.isArray(analysis?.observations) ? analysis.observations : [];
  const supportingPoints = Array.isArray(analysis?.supportingPoints) ? analysis.supportingPoints : [];
  const limitations = Array.isArray(analysis?.limitations) ? analysis.limitations : [];

  return (
    <Paper
      component="section"
      aria-labelledby="why-this-result-heading"
      elevation={0}
      sx={{
        p: { xs: 2.25, sm: 3 },
        borderRadius: { xs: '18px', sm: '24px' },
        border: '1px solid #f0e6f2',
        bgcolor: '#ffffff',
        boxShadow: '0 12px 32px rgba(180, 150, 200, 0.08)',
      }}
    >
      <Stack spacing={2.25}>
        <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
          <PsychologyOutlinedIcon sx={{ color: '#6f7fe0' }} aria-hidden="true" />
          <Typography
            id="why-this-result-heading"
            component="h2"
            variant="h6"
            sx={{ color: '#5f5a86', fontWeight: 900 }}
          >
            Why this result?
          </Typography>
        </Stack>

        {explanation && (
          <Paper
            elevation={0}
            sx={{
              p: { xs: 1.75, sm: 2.25 },
              borderRadius: '16px',
              bgcolor: '#fbfaff',
              border: '1px solid #ece8f7',
            }}
          >
            <Typography sx={{ color: '#4a4268', lineHeight: 1.8 }}>
              {explanation}
            </Typography>
          </Paper>
        )}

        {observations.length > 0 && (
          <Box>
            <SubSectionHeading
              icon={<VisibilityOutlinedIcon sx={{ fontSize: 19, color: '#6f7fe0' }} aria-hidden="true" />}
              title="Important observations"
            />
            <Stack spacing={1}>
              {observations.map((item) => (
                <Stack
                  key={item}
                  direction="row"
                  spacing={1.25}
                  sx={{
                    p: 1.5,
                    borderRadius: '14px',
                    bgcolor: '#fbfaff',
                    border: '1px solid #ece8f7',
                    alignItems: 'flex-start',
                  }}
                >
                  <Box
                    aria-hidden="true"
                    sx={{
                      width: 8,
                      height: 8,
                      borderRadius: '50%',
                      bgcolor: '#7b8fe6',
                      mt: 0.9,
                      flexShrink: 0,
                    }}
                  />
                  <Typography variant="body2" sx={{ color: '#5f5a86', lineHeight: 1.65 }}>
                    {item}
                  </Typography>
                </Stack>
              ))}
            </Stack>
          </Box>
        )}

        {supportingPoints.length > 0 && (
          <Box>
            <SubSectionHeading
              icon={<CheckCircleOutlineRoundedIcon sx={{ fontSize: 19, color: '#4f8a76' }} aria-hidden="true" />}
              title="Supporting points"
              color="#4f8a76"
            />
            <Stack spacing={1}>
              {supportingPoints.map((point) => (
                <Stack
                  key={point}
                  direction="row"
                  spacing={1.1}
                  sx={{
                    p: 1.5,
                    borderRadius: '14px',
                    bgcolor: '#f4fcf8',
                    border: '1px solid #d5f0e3',
                    alignItems: 'flex-start',
                  }}
                >
                  <CheckCircleOutlineRoundedIcon
                    sx={{ color: '#4f8a76', fontSize: 19, mt: 0.15, flexShrink: 0 }}
                    aria-hidden="true"
                  />
                  <Typography variant="body2" sx={{ color: '#476b5e', lineHeight: 1.65 }}>
                    {point}
                  </Typography>
                </Stack>
              ))}
            </Stack>
          </Box>
        )}

        {limitations.length > 0 && (
          <Paper
            elevation={0}
            sx={{
              p: { xs: 1.75, sm: 2.25 },
              borderRadius: '16px',
              bgcolor: '#fff7e2',
              border: '1px solid #ffe4b5',
            }}
          >
            <SubSectionHeading
              icon={<InfoOutlinedIcon sx={{ fontSize: 19, color: '#a8894f' }} aria-hidden="true" />}
              title="Limitations & missing information"
              color="#8a6f3f"
            />
            <Stack spacing={0.75}>
              {limitations.map((item) => (
                <Typography key={item} variant="body2" sx={{ color: '#7a6a4f', lineHeight: 1.65 }}>
                  • {item}
                </Typography>
              ))}
            </Stack>
          </Paper>
        )}
      </Stack>
    </Paper>
  );
}
