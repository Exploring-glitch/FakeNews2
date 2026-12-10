import { Box, Button, Typography } from '@mui/material';
import RestartAltIcon from '@mui/icons-material/RestartAlt';
import SearchOffRoundedIcon from '@mui/icons-material/SearchOffRounded';

export default function NewsEmptyState({ onReset }) {
  return (
    <Box sx={{ px: 2.5, py: { xs: 5, md: 7 }, textAlign: 'center' }}>
      <Box
        sx={{
          width: 76,
          height: 76,
          mx: 'auto',
          borderRadius: '50%',
          display: 'grid',
          placeItems: 'center',
          bgcolor: '#eef0ff',
          border: '1px solid #e4e8ff',
          color: '#6f7fe0',
        }}
      >
        <SearchOffRoundedIcon sx={{ fontSize: 36 }} />
      </Box>

      <Typography variant="h5" sx={{ mt: 2, color: '#5f5a86', fontWeight: 900 }}>
        No stories match that search.
      </Typography>
      <Typography color="text.secondary" sx={{ mt: 1, maxWidth: 440, mx: 'auto', lineHeight: 1.7 }}>
        Try a different headline, keyword or category. You can also reset the filters to see every curated story.
      </Typography>

      <Button
        onClick={onReset}
        startIcon={<RestartAltIcon />}
        variant="contained"
        sx={{
          mt: 2.5,
          px: 3,
          borderRadius: 999,
          fontWeight: 800,
          boxShadow: '0 12px 24px rgba(150, 135, 220, 0.28)',
          background: 'linear-gradient(90deg, #7b8fe6, #ff9ec2)',
          '&:hover': { background: 'linear-gradient(90deg, #6b80dd, #ff8bb6)' },
        }}
      >
        Reset filters
      </Button>
    </Box>
  );
}
