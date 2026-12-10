import { Box, Button, Paper, Stack, Typography } from '@mui/material';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import ShieldRoundedIcon from '@mui/icons-material/ShieldRounded';
import VerifiedRoundedIcon from '@mui/icons-material/VerifiedRounded';
import './premiumAnimations.css';

export default function PremiumCtaSection({ onStartFactCheck }) {
  return (
    <Paper
      elevation={0}
      component="section"
      aria-labelledby="premium-cta-heading"
      sx={{
        position: 'relative',
        overflow: 'hidden',
        mt: { xs: 3.5, md: 4.5 },
        p: { xs: 3, sm: 4, md: 5 },
        textAlign: 'center',
        borderRadius: { xs: '20px', sm: '26px', md: '32px' },
        border: '1px solid #f3d9e7',
        background: 'linear-gradient(120deg, #eef0ff 0%, #ffe7f1 52%, #e8fbf3 100%)',
        boxShadow: '0 20px 50px rgba(180, 150, 200, 0.16)',
      }}
    >
      <Box
        aria-hidden="true"
        className="premium-pulse"
        sx={{
          position: 'absolute',
          top: -70,
          left: -50,
          width: 220,
          height: 220,
          borderRadius: '50%',
          bgcolor: '#ffffff',
          opacity: 0.45,
        }}
      />
      <Box
        aria-hidden="true"
        sx={{
          position: 'absolute',
          bottom: -90,
          right: -60,
          width: 260,
          height: 260,
          borderRadius: '50%',
          border: '2px dashed #ffffff',
          opacity: 0.7,
        }}
      />

      <Box sx={{ position: 'relative', maxWidth: 760, mx: 'auto' }}>
        <Box
          sx={{
            width: 58,
            height: 58,
            mx: 'auto',
            borderRadius: '18px',
            display: 'grid',
            placeItems: 'center',
            bgcolor: '#ffffff',
            color: '#6f7fe0',
            boxShadow: '0 12px 24px rgba(150, 130, 180, 0.14)',
          }}
        >
          <ShieldRoundedIcon fontSize="large" />
        </Box>

        <Typography
          id="premium-cta-heading"
          component="h2"
          variant="h3"
          sx={{ mt: 2, color: '#4a4268', fontWeight: 900, fontSize: { xs: '1.7rem', sm: '2.15rem', md: '2.6rem' }, lineHeight: 1.18 }}
        >
          Ready to Take Your Verification Further?
        </Typography>
        <Typography sx={{ mt: 1.25, color: '#6f688c', fontSize: { xs: '0.98rem', md: '1.06rem' }, lineHeight: 1.75 }}>
          Start with KnowIT for free and take a step towards a more informed digital world.
        </Typography>

        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} sx={{ mt: 2.75, justifyContent: 'center', alignItems: 'center' }}>
          <Button
            onClick={onStartFactCheck}
            variant="contained"
            size="large"
            endIcon={<ArrowForwardRoundedIcon />}
            sx={{
              width: { xs: '100%', sm: 'auto' },
              borderRadius: 999,
              px: 3.5,
              py: 1.15,
              fontWeight: 800,
              color: '#4a4268',
              bgcolor: '#ffffff',
              boxShadow: '0 14px 28px rgba(120, 100, 150, 0.18)',
              '&:hover': { bgcolor: '#fffafc', boxShadow: '0 16px 32px rgba(120, 100, 150, 0.22)' },
            }}
          >
            Start Fact Checking
          </Button>
          <Stack direction="row" spacing={0.75} sx={{ alignItems: 'center', color: '#6f688c' }}>
            <VerifiedRoundedIcon sx={{ color: '#4f8a76', fontSize: 20 }} />
            <Typography variant="body2" fontWeight={700}>
              Free plan, no payment needed.
            </Typography>
          </Stack>
        </Stack>
      </Box>
    </Paper>
  );
}
