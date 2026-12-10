import { Box, Paper, Stack, Typography } from '@mui/material';
import CampaignIcon from '@mui/icons-material/Campaign';
import FactCheckIcon from '@mui/icons-material/FactCheck';
import MenuBookRoundedIcon from '@mui/icons-material/MenuBookRounded';
import ShareRoundedIcon from '@mui/icons-material/ShareRounded';

const reasons = [
  {
    icon: <FactCheckIcon />,
    title: 'Separate fact from noise',
    text: 'A little context turns a dramatic headline into something you can actually judge. Check the source, the date and the evidence.',
    bgcolor: '#eef0ff',
    color: '#5f6bb0',
  },
  {
    icon: <MenuBookRoundedIcon />,
    title: 'Understand the full story',
    text: 'Headlines rarely carry the whole picture. A short, sourced summary helps you see what happened and what is still unverified.',
    bgcolor: '#eaf8ff',
    color: '#4f7ea6',
  },
  {
    icon: <ShareRoundedIcon />,
    title: 'Share responsibly',
    text: 'A pause before forwarding can stop a false claim from reaching more people. Verify first, then share with confidence.',
    bgcolor: '#e8fbf3',
    color: '#4f8a76',
  },
];

export default function StayUpdatedSection() {
  return (
    <Paper
      elevation={0}
      sx={{
        mt: { xs: 4, md: 5 },
        p: { xs: 2.25, sm: 3, md: 4 },
        borderRadius: { xs: '18px', sm: '24px', md: '28px' },
        border: '1px solid #f0e6f2',
        bgcolor: '#ffffff',
        boxShadow: '0 16px 40px rgba(180, 150, 200, 0.1)',
      }}
    >
      <Box sx={{ textAlign: 'center', maxWidth: 620, mx: 'auto' }}>
        <Typography
          component="h2"
          variant="h4"
          sx={{ color: '#6f7fe0', fontWeight: 900, fontSize: { xs: '1.55rem', sm: '1.9rem', md: '2.15rem' } }}
        >
          Why Stay Updated with KnowIT?
        </Typography>
        <Typography color="text.secondary" sx={{ mt: 1, lineHeight: 1.7 }}>
          Knowing what is happening is useful. Knowing what to trust is the real skill.
        </Typography>
      </Box>

      <Box
        sx={{
          mt: { xs: 2.5, md: 3 },
          display: 'grid',
          gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'repeat(3, minmax(0, 1fr))' },
          gap: 1.5,
        }}
      >
        {reasons.map((reason) => (
          <Paper
            key={reason.title}
            elevation={0}
            sx={{
              p: { xs: 2, sm: 2.25 },
              borderRadius: '18px',
              bgcolor: reason.bgcolor,
              border: '1px solid #ffffff',
              boxShadow: '0 8px 20px rgba(150, 130, 180, 0.08)',
            }}
          >
            <Box
              sx={{
                width: 42,
                height: 42,
                borderRadius: '14px',
                display: 'grid',
                placeItems: 'center',
                bgcolor: '#ffffff',
                color: reason.color,
              }}
            >
              {reason.icon}
            </Box>
            <Typography sx={{ mt: 1.25, color: '#4a4268', fontWeight: 900 }}>{reason.title}</Typography>
            <Typography variant="body2" sx={{ mt: 0.5, color: '#7a7394', lineHeight: 1.65 }}>
              {reason.text}
            </Typography>
          </Paper>
        ))}
      </Box>

      <Paper
        elevation={0}
        sx={{
          mt: { xs: 2, md: 2.5 },
          p: { xs: 1.75, sm: 2 },
          borderRadius: '18px',
          bgcolor: '#fff7fb',
          border: '1px dashed #f0cddd',
        }}
      >
        <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center' }}>
          <Box
            sx={{
              width: 44,
              height: 44,
              flexShrink: 0,
              borderRadius: '50%',
              display: 'grid',
              placeItems: 'center',
              bgcolor: '#ffe7f1',
              color: '#c06a8c',
            }}
          >
            <CampaignIcon />
          </Box>
          <Box>
            <Typography sx={{ color: '#c06a8c', fontWeight: 900 }}>
              Always verify information before sharing it.
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 0.25 }}>
              Pause. Check the source. Then share smarter.
            </Typography>
          </Box>
        </Stack>
      </Paper>
    </Paper>
  );
}
