import { Box, Container } from '@mui/material';
import BrandPanel from './BrandPanel';

export default function AuthShell({ mode = 'login', children }) {
  return (
    <Box
      sx={{
        minHeight: '100vh',
        position: 'relative',
        overflowX: 'hidden',
        bgcolor: 'background.default',
        py: { xs: 2.5, sm: 4, md: 5 },
        display: 'flex',
        alignItems: 'center',
      }}
    >
      <Box
        aria-hidden="true"
        sx={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          background:
            'radial-gradient(circle at 10% 8%, rgba(231, 235, 255, 0.9) 0%, rgba(231, 235, 255, 0) 40%), radial-gradient(circle at 90% 14%, rgba(255, 231, 241, 0.85) 0%, rgba(255, 231, 241, 0) 38%), radial-gradient(circle at 50% 100%, rgba(232, 251, 243, 0.7) 0%, rgba(232, 251, 243, 0) 44%)',
        }}
      />

      <Container maxWidth="lg" sx={{ position: 'relative' }}>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'minmax(0, 1.02fr) minmax(0, 0.98fr)' },
            gap: { xs: 2.5, sm: 3, md: 4 },
            alignItems: 'stretch',
          }}
        >
          <BrandPanel mode={mode} />
          <Box sx={{ display: 'flex', alignItems: 'center', minWidth: 0, order: { xs: 1, md: 2 } }}>{children}</Box>
        </Box>
      </Container>
    </Box>
  );
}
