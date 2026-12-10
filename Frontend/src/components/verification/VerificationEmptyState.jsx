import { Box, Button, Chip, Divider, Paper, Stack, Typography } from '@mui/material';
import FactCheckOutlinedIcon from '@mui/icons-material/FactCheckOutlined';
import HistoryOutlinedIcon from '@mui/icons-material/HistoryOutlined';
import HomeOutlinedIcon from '@mui/icons-material/HomeOutlined';
import ScienceOutlinedIcon from '@mui/icons-material/ScienceOutlined';
import { goToFactCheck } from '../../router/factCheckNavigation';
import { navigate, ROUTES } from '../../router/hashRoute';
import { getSampleDemoOptions } from '../../router/verificationResultStore';

export default function VerificationEmptyState({ onLoadSample }) {
  const sampleOptions = getSampleDemoOptions();

  return (
    <Paper
      elevation={0}
      sx={{
        p: { xs: 2.5, sm: 4, md: 5 },
        textAlign: 'center',
        borderRadius: { xs: '18px', sm: '26px' },
        border: '1px solid #f0e6f2',
        bgcolor: '#ffffff',
        boxShadow: '0 16px 40px rgba(180, 150, 200, 0.12)',
      }}
    >
      <Box
        sx={{
          width: { xs: 62, sm: 72 },
          height: { xs: 62, sm: 72 },
          mx: 'auto',
          mb: 2,
          borderRadius: '50%',
          display: 'grid',
          placeItems: 'center',
          background: 'linear-gradient(135deg, #e7ebff 0%, #ffe7f1 100%)',
          border: '2px solid #ffffff',
          boxShadow: '0 10px 24px rgba(123, 143, 230, 0.16)',
        }}
      >
        <FactCheckOutlinedIcon sx={{ fontSize: { xs: 32, sm: 36 }, color: '#6f7fe0' }} aria-hidden="true" />
      </Box>

      <Typography
        component="h1"
        variant="h4"
        sx={{
          color: '#5f5a86',
          fontWeight: 900,
          fontSize: { xs: '1.6rem', sm: '2.1rem' },
        }}
      >
        No verification result available yet
      </Typography>

      <Typography
        color="text.secondary"
        sx={{ mt: 1.25, maxWidth: 520, mx: 'auto', lineHeight: 1.75 }}
      >
        Submit text, a link, or media details on the Fact Check page to review your verification confirmation summary
        here.
      </Typography>

      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        spacing={1.5}
        sx={{ mt: 3, justifyContent: 'center', alignItems: 'stretch' }}
      >
        <Button
          onClick={goToFactCheck}
          variant="contained"
          size="large"
          startIcon={<FactCheckOutlinedIcon />}
          sx={{
            borderRadius: { xs: '12px', sm: 999 },
            px: 3,
            boxShadow: 'none',
            background: 'linear-gradient(90deg, #7b8fe6, #ff9ec2)',
            '&:hover': { background: 'linear-gradient(90deg, #6b80dd, #ff8bb6)' },
          }}
        >
          Go to Fact Check
        </Button>

        <Button
          onClick={() => navigate(ROUTES.history)}
          variant="outlined"
          size="large"
          startIcon={<HistoryOutlinedIcon />}
          sx={{
            borderRadius: { xs: '12px', sm: 999 },
            px: 3,
            borderColor: '#dce1fb',
            color: '#6f7fe0',
            '&:hover': { borderColor: '#b9c4f7', bgcolor: '#eef0ff' },
          }}
        >
          View History
        </Button>

        <Button
          onClick={() => navigate(ROUTES.home)}
          variant="outlined"
          size="large"
          startIcon={<HomeOutlinedIcon />}
          sx={{
            borderRadius: { xs: '12px', sm: 999 },
            px: 3,
            borderColor: '#ecd9ea',
            color: '#6f6a8f',
            '&:hover': { borderColor: '#d8c8e8', bgcolor: '#fbfaff' },
          }}
        >
          Back to Home
        </Button>
      </Stack>

      {onLoadSample && (
        <>
          <Divider sx={{ my: 3, borderColor: '#f0e6f2' }} />
          <Stack spacing={1.25} sx={{ alignItems: 'center' }}>
            <Chip
              icon={<ScienceOutlinedIcon />}
              label="Optional: preview demonstration data"
              size="small"
              sx={{
                bgcolor: '#fff7e2',
                color: '#8a6f3f',
                border: '1px solid #ffe4b5',
                fontWeight: 700,
                '& .MuiChip-icon': { color: '#a8894f' },
              }}
            />
            <Typography variant="caption" color="text.secondary">
              Preview how the confirmation page looks using static sample demonstration examples:
            </Typography>
            <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap', justifyContent: 'center' }}>
              {sampleOptions.map((option) => (
                <Button
                  key={option.id}
                  size="small"
                  variant="outlined"
                  onClick={() => onLoadSample(option.id)}
                  sx={{
                    borderRadius: 999,
                    borderColor: '#ece8f7',
                    color: '#5f5a86',
                    bgcolor: '#fbfaff',
                    fontWeight: 700,
                    '&:hover': { bgcolor: '#eef0ff', borderColor: '#dce1fb' },
                  }}
                >
                  {option.label}
                </Button>
              ))}
            </Stack>
          </Stack>
        </>
      )}
    </Paper>
  );
}
