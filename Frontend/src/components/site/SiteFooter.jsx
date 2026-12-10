import { Box, Typography } from '@mui/material';

export default function SiteFooter() {
  return (
    <Box component="footer" sx={{ py: 3, textAlign: 'center', color: 'text.secondary' }}>
      <Typography variant="body2">KnowIT © 2026 · Know Its Truth. · Stay smart, stay kind.</Typography>
    </Box>
  );
}
