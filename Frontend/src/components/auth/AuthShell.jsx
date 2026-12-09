import { Box, Button, Chip, Container } from '@mui/material';
import ArrowBackRoundedIcon from '@mui/icons-material/ArrowBackRounded';
import BrandPanel from './BrandPanel';
import { navigate, ROUTES } from '../../router/hashRoute';

export default function AuthShell({ mode = 'login', children }) {
  return (
    <Box
      sx={{
        minHeight: '100vh',
        position: 'relative',
        overflow: 'hidden',
        bgcolor: 'background.default',
        py: { xs: 3, md: 5 },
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
            'radial-gradient(circle at 12% 8%, rgba(231, 235, 255, 0.9) 0%, rgba(231, 235, 255, 0) 42%), radial-gradient(circle at 88% 18%, rgba(255, 231, 241, 0.9) 0%, rgba(255, 231, 241, 0) 40%), radial-gradient(circle at 50% 100%, rgba(232, 251, 243, 0.75) 0%, rgba(232, 251, 243, 0) 45%)',
        }}
      />

      <Container maxWidth="lg" sx={{ position: 'relative' }}>
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 2,
            mb: { xs: 2, md: 3 },
          }}
        >
          <Button
            onClick={() => navigate(ROUTES.home)}
            startIcon={<ArrowBackRoundedIcon />}
            sx={{
              color: '#6f6a8f',
              fontWeight: 700,
              borderRadius: 999,
              px: 1.5,
              '&:hover': { bgcolor: '#f4f0f8' },
            }}
          >
            Back to KnowIT
          </Button>
          <Chip
            label="🔒 A cosy, demo-only account"
            size="small"
            sx={{
              display: { xs: 'none', sm: 'flex' },
              bgcolor: '#ffffffcc',
              color: '#7a7394',
              fontWeight: 700,
              border: '1px solid #f0e6f2',
            }}
          />
        </Box>

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: 'minmax(0, 1.05fr) minmax(0, 0.95fr)' },
            gap: { xs: 2.5, md: 4 },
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
