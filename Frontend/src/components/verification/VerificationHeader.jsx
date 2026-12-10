import { Box, Chip, Stack, Typography } from '@mui/material';
import ScienceOutlinedIcon from '@mui/icons-material/ScienceOutlined';
import TaskAltRoundedIcon from '@mui/icons-material/TaskAltRounded';

export default function VerificationHeader({ isDemo = false }) {
  return (
    <Box sx={{ textAlign: 'center', mb: { xs: 3, md: 4 } }}>
      <Box
        sx={{
          width: { xs: 62, sm: 72 },
          height: { xs: 62, sm: 72 },
          mx: 'auto',
          mb: 2,
          borderRadius: '50%',
          display: 'grid',
          placeItems: 'center',
          background: 'linear-gradient(135deg, #e8fbf3 0%, #e7ebff 100%)',
          border: '2px solid #ffffff',
          boxShadow: '0 12px 28px rgba(123, 143, 230, 0.18)',
        }}
      >
        <TaskAltRoundedIcon sx={{ fontSize: { xs: 34, sm: 40 }, color: '#4f8a76' }} aria-hidden="true" />
      </Box>

      <Typography
        component="h1"
        variant="h2"
        sx={{
          fontSize: { xs: '2rem', sm: '2.65rem', md: '3.25rem' },
          lineHeight: 1.12,
          color: '#6f7fe0',
          textShadow: '2px 2px 0 #ffe1ec',
        }}
      >
        Verification Complete!
      </Typography>

      <Typography
        color="text.secondary"
        sx={{
          mt: 1.25,
          maxWidth: 620,
          mx: 'auto',
          fontSize: { xs: '1rem', md: '1.1rem' },
          lineHeight: 1.7,
        }}
      >
        Your submitted content has been analysed. Here&apos;s what we found.
      </Typography>

      {isDemo && (
        <Stack direction="row" sx={{ justifyContent: 'center', mt: 1.75 }}>
          <Chip
            icon={<ScienceOutlinedIcon />}
            label="Frontend demonstration preview — no live server or AI check ran"
            size="small"
            sx={{
              bgcolor: '#fff7e2',
              color: '#8a6f3f',
              border: '1px solid #ffe4b5',
              fontWeight: 700,
              height: 'auto',
              py: 0.4,
              '& .MuiChip-label': { whiteSpace: 'normal', textAlign: 'center' },
              '& .MuiChip-icon': { color: '#a8894f' },
            }}
          />
        </Stack>
      )}
    </Box>
  );
}
