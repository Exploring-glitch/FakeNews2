import { Box, Chip, Paper, Stack, Typography } from '@mui/material';
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded';
import FactCheckIcon from '@mui/icons-material/FactCheck';

const content = {
  login: {
    eyebrow: 'Welcome back',
    headline: 'Good to see you again, truth-seeker.',
    description:
      'Your saved checks, friendly tips, and sharp news radar are right where you left them.',
    perks: ['Revisit your saved checks in History', 'Spot suspicious stories a little faster', 'Share smarter with friends and family'],
    quote: 'A pause before sharing is a win for everyone.',
    quoteBy: 'The KnowIT golden rule',
  },
  signup: {
    eyebrow: 'Join the truth squad',
    headline: 'Become a certified truth-seeker.',
    description:
      'Create a free KnowIT account and turn fact-checking into a happy little habit.',
    perks: ['Save your check history in one place', 'Build a sharper news radar', 'Help friends pause before sharing'],
    quote: 'Curiosity is your superpower. Use it kindly.',
    quoteBy: 'KnowIT field notes',
  },
};

const floaters = [
  { label: 'Wait... is this real? 🤔', bg: '#ffe7f1', color: '#8a5a72', top: 24, right: -18, rotate: '5deg' },
  { label: 'Source? Source? 🔍', bg: '#e8fbf3', color: '#4f8a76', top: 210, left: -22, rotate: '-5deg' },
  { label: 'Pause. Check. Share smarter. ✨', bg: '#e7ebff', color: '#5f6fb8', bottom: 28, right: -10, rotate: '3deg' },
];

export default function BrandPanel({ mode = 'login' }) {
  const copy = content[mode] || content.login;

  return (
    <Box
      component="aside"
      sx={{
        position: 'relative',
        overflow: 'hidden',
        borderRadius: { xs: '22px', md: '32px' },
        background: 'linear-gradient(150deg, #eef0ff 0%, #ffeef6 58%, #fff7e2 100%)',
        border: '1px solid #ffffff',
        boxShadow: '0 24px 60px rgba(160, 140, 200, 0.18)',
        p: { xs: 3, sm: 3.5, md: 4.5 },
        minHeight: { md: 580 },
        width: '100%',
        order: { xs: 2, md: 1 },
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        gap: 4,
      }}
    >
      <Box
        sx={{
          position: 'absolute',
          width: 220,
          height: 220,
          borderRadius: '50%',
          top: -90,
          right: -70,
          background: 'radial-gradient(circle, rgba(255,255,255,0.9) 0%, rgba(255,255,255,0) 70%)',
          pointerEvents: 'none',
        }}
      />
      <Box
        sx={{
          position: 'absolute',
          width: 260,
          height: 260,
          borderRadius: '50%',
          bottom: -110,
          left: -90,
          background: 'radial-gradient(circle, rgba(255,255,255,0.85) 0%, rgba(255,255,255,0) 70%)',
          pointerEvents: 'none',
        }}
      />

      <Box sx={{ position: 'relative' }}>
        <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center' }}>
          <Box
            sx={{
              width: 46,
              height: 46,
              borderRadius: '14px',
              display: 'grid',
              placeItems: 'center',
              color: '#ffffff',
              background: 'linear-gradient(135deg, #7b8fe6, #ff9ec2)',
              boxShadow: '0 10px 20px rgba(150, 135, 220, 0.3)',
            }}
          >
            <FactCheckIcon />
          </Box>
          <Box>
            <Typography variant="h6" sx={{ fontWeight: 900, color: '#6f7fe0', lineHeight: 1.1 }}>
              KnowIT
            </Typography>
            <Typography variant="caption" sx={{ color: '#8a81a8', fontWeight: 700, letterSpacing: 0.6 }}>
              KNOW ITS TRUTH
            </Typography>
          </Box>
        </Stack>

        <Chip
          label={copy.eyebrow}
          size="small"
          sx={{ mt: 3.5, bgcolor: '#ffffffcc', color: '#7a5c8f', fontWeight: 800, border: '1px solid #ffffff' }}
        />

        <Typography
          component="h1"
          sx={{
            mt: 1.5,
            fontSize: { xs: '1.9rem', sm: '2.25rem', md: '2.6rem' },
            fontWeight: 900,
            lineHeight: 1.12,
            letterSpacing: '-0.02em',
            color: '#514a75',
            maxWidth: 420,
          }}
        >
          {copy.headline}
        </Typography>

        <Typography sx={{ mt: 1.5, color: '#7a7394', lineHeight: 1.75, maxWidth: 420 }}>
          {copy.description}
        </Typography>

        <Stack spacing={1.25} sx={{ mt: 3 }}>
          {copy.perks.map((perk) => (
            <Stack key={perk} direction="row" spacing={1.1} sx={{ alignItems: 'flex-start' }}>
              <CheckCircleRoundedIcon sx={{ color: '#7fd6b5', fontSize: 20, mt: 0.15 }} />
              <Typography sx={{ color: '#5f5a86', fontWeight: 600, lineHeight: 1.5 }}>{perk}</Typography>
            </Stack>
          ))}
        </Stack>
      </Box>

      <Paper
        elevation={0}
        sx={{
          position: 'relative',
          p: 2.25,
          borderRadius: '18px',
          bgcolor: '#ffffffcc',
          border: '1px dashed #e3d6ee',
          backdropFilter: 'blur(6px)',
        }}
      >
        <Typography sx={{ color: '#5f5a86', fontWeight: 700, lineHeight: 1.6 }}>
          “{copy.quote}”
        </Typography>
        <Typography variant="caption" sx={{ color: '#9a8fae', fontWeight: 700 }}>
          — {copy.quoteBy}
        </Typography>
      </Paper>

      {floaters.map((floater) => (
        <Paper
          key={floater.label}
          elevation={0}
          sx={{
            display: { xs: 'none', lg: 'block' },
            position: 'absolute',
            top: floater.top,
            left: floater.left,
            right: floater.right,
            bottom: floater.bottom,
            px: 1.75,
            py: 0.85,
            borderRadius: '12px',
            bgcolor: floater.bg,
            color: floater.color,
            border: '2px solid #ffffff',
            boxShadow: '0 10px 22px rgba(120, 100, 150, 0.14)',
            transform: `rotate(${floater.rotate})`,
            fontWeight: 700,
            fontSize: '0.82rem',
            whiteSpace: 'nowrap',
            pointerEvents: 'none',
          }}
        >
          {floater.label}
        </Paper>
      ))}
    </Box>
  );
}
