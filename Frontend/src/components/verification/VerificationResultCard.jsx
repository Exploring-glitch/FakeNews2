import { Box, Chip, LinearProgress, Paper, Stack, Typography } from '@mui/material';
import CalendarTodayOutlinedIcon from '@mui/icons-material/CalendarTodayOutlined';
import ContentTypeChip from '../history/ContentTypeChip';
import { formatHistoryDate } from '../../data/verificationHistory';
import { getVerdictStyle } from './verdictStyles';

export default function VerificationResultCard({ result }) {
  const style = getVerdictStyle(result?.verdict);
  const VerdictIcon = style.icon;
  const hasConfidence = typeof result?.confidence === 'number' && !Number.isNaN(result.confidence);
  const clampedConfidence = hasConfidence ? Math.min(100, Math.max(0, result.confidence)) : null;

  let formattedTime = null;
  if (result?.checkedAt) {
    try {
      formattedTime = formatHistoryDate(result.checkedAt);
    } catch {
      formattedTime = null;
    }
  }

  return (
    <Paper
      component="section"
      aria-labelledby="verification-verdict-heading"
      elevation={0}
      sx={{
        position: 'relative',
        overflow: 'hidden',
        p: { xs: 2.25, sm: 3, md: 3.5 },
        borderRadius: { xs: '18px', sm: '24px' },
        border: `1.5px solid ${style.borderColor}`,
        bgcolor: '#ffffff',
        boxShadow: '0 16px 40px rgba(180, 150, 200, 0.12)',
      }}
    >
      {/* Top verdict status indicator bar */}
      <Box
        aria-hidden="true"
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 6,
          bgcolor: style.barColor,
        }}
      />

      <Stack spacing={2.25} sx={{ pt: 0.5 }}>
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          spacing={2}
          sx={{ alignItems: { xs: 'flex-start', sm: 'center' }, justifyContent: 'space-between' }}
        >
          <Stack direction="row" spacing={1.75} sx={{ alignItems: 'center', minWidth: 0 }}>
            <Box
              sx={{
                width: { xs: 52, sm: 60 },
                height: { xs: 52, sm: 60 },
                borderRadius: '18px',
                bgcolor: style.bgcolor,
                border: `1px solid ${style.borderColor}`,
                display: 'grid',
                placeItems: 'center',
                flexShrink: 0,
              }}
            >
              <VerdictIcon sx={{ fontSize: { xs: 30, sm: 34 }, color: style.color }} aria-hidden="true" />
            </Box>

            <Box sx={{ minWidth: 0 }}>
              <Stack direction="row" spacing={1} useFlexGap sx={{ alignItems: 'center', flexWrap: 'wrap' }}>
                <Typography
                  id="verification-verdict-heading"
                  component="h2"
                  variant="h4"
                  sx={{
                    color: style.color,
                    fontWeight: 900,
                    fontSize: { xs: '1.5rem', sm: '1.85rem' },
                    lineHeight: 1.15,
                  }}
                >
                  {style.label}
                </Typography>
                <Chip
                  label={style.tagline}
                  size="small"
                  sx={{
                    bgcolor: style.bgcolor,
                    color: style.color,
                    border: `1px solid ${style.borderColor}`,
                    fontWeight: 800,
                  }}
                />
              </Stack>
              <Typography variant="caption" sx={{ color: '#8a81a8', fontWeight: 700, display: 'block', mt: 0.4 }}>
                Verification verdict
              </Typography>
            </Box>
          </Stack>

          <Stack
            direction="row"
            spacing={1}
            useFlexGap
            sx={{ alignItems: 'center', flexWrap: 'wrap' }}
          >
            {result?.contentType && <ContentTypeChip contentType={result.contentType} />}
            {formattedTime && (
              <Chip
                icon={<CalendarTodayOutlinedIcon sx={{ fontSize: 15 }} />}
                label={formattedTime}
                size="small"
                sx={{
                  bgcolor: '#fbfaff',
                  color: '#726a93',
                  border: '1px solid #ece8f7',
                  fontWeight: 700,
                  '& .MuiChip-icon': { color: '#8a81a8' },
                }}
              />
            )}
          </Stack>
        </Stack>

        <Paper
          elevation={0}
          sx={{
            p: { xs: 1.75, sm: 2.25 },
            borderRadius: '16px',
            bgcolor: style.bgcolor,
            border: `1px solid ${style.borderColor}`,
          }}
        >
          <Typography
            sx={{
              color: '#4a4268',
              fontWeight: 600,
              fontSize: { xs: '0.96rem', sm: '1.02rem' },
              lineHeight: 1.7,
            }}
          >
            {result?.verdictSummary}
          </Typography>
        </Paper>

        {hasConfidence && (
          <Box
            sx={{
              p: { xs: 1.75, sm: 2 },
              borderRadius: '16px',
              bgcolor: '#fbfaff',
              border: '1px solid #ece8f7',
            }}
          >
            <Stack direction="row" sx={{ alignItems: 'center', justifyContent: 'space-between', gap: 2 }}>
              <Typography sx={{ color: '#5f5a86', fontWeight: 800 }}>
                Confidence score
              </Typography>
              <Typography sx={{ color: style.color, fontWeight: 900, fontSize: '1.15rem' }}>
                {clampedConfidence}%
              </Typography>
            </Stack>
            <LinearProgress
              variant="determinate"
              value={clampedConfidence}
              aria-label={`Sample confidence score ${clampedConfidence}%`}
              sx={{
                mt: 1,
                height: 8,
                borderRadius: 999,
                bgcolor: '#ece8f7',
                '& .MuiLinearProgress-bar': { bgcolor: style.barColor, borderRadius: 999 },
              }}
            />
            <Typography variant="caption" sx={{ display: 'block', mt: 0.75, color: '#7a7394' }}>
              Sample confidence value from KnowIT&apos;s existing demonstration dataset.
            </Typography>
          </Box>
        )}
      </Stack>
    </Paper>
  );
}
