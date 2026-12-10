import { Box, Button, Container, Divider, Stack, Typography } from '@mui/material';
import FactCheckIcon from '@mui/icons-material/FactCheck';
import { goToFactCheck } from '../../router/factCheckNavigation';
import { navigate, ROUTES } from '../../router/hashRoute';

const quickLinks = [
  { label: 'Home', action: () => { navigate(ROUTES.home); window.scrollTo({ top: 0, behavior: 'smooth' }); } },
  { label: 'Fact Check', action: goToFactCheck },
  { label: 'News', action: () => navigate(ROUTES.news) },
  { label: 'History', action: () => navigate(ROUTES.history) },
  { label: 'About Us', action: () => navigate(ROUTES.about) },
  { label: 'Go Premium', action: () => navigate(ROUTES.premium) },
];

export default function SiteFooter() {
  return (
    <Box
      component="footer"
      sx={{
        position: 'relative',
        mt: { xs: 4, md: 6 },
        borderTop: '1px solid #f0e6f2',
        background: 'linear-gradient(180deg, rgba(255, 250, 252, 0.9) 0%, #f9f6ff 55%, #fff3f8 100%)',
      }}
    >
      <Container maxWidth="lg" sx={{ py: { xs: 3.5, sm: 4.5 } }}>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'minmax(0, 1.35fr) minmax(0, 1fr)' },
            gap: { xs: 3, md: 5 },
            alignItems: 'start',
          }}
        >
          {/* Brand section */}
          <Box sx={{ maxWidth: 440, minWidth: 0 }}>
            <Stack direction="row" spacing={1} sx={{ alignItems: 'center', flexWrap: 'wrap' }}>
              <Box
                sx={{
                  width: 34,
                  height: 34,
                  borderRadius: '11px',
                  background: 'linear-gradient(135deg, #e7ebff 0%, #ffe7f1 100%)',
                  border: '1px solid #f0e6f2',
                  display: 'grid',
                  placeItems: 'center',
                  color: '#6f7fe0',
                  flexShrink: 0,
                }}
              >
                <FactCheckIcon sx={{ fontSize: 19 }} aria-hidden="true" />
              </Box>
              <Typography variant="h6" sx={{ fontWeight: 900, color: '#6f7fe0', letterSpacing: '-0.01em' }}>
                KnowIT
              </Typography>
              <Typography
                variant="caption"
                sx={{
                  px: 1.2,
                  py: 0.35,
                  borderRadius: 999,
                  bgcolor: '#fff0f7',
                  border: '1px solid #f3d9e7',
                  color: '#c06a8c',
                  fontWeight: 800,
                }}
              >
                Know Its Truth.
              </Typography>
            </Stack>

            <Typography
              variant="body2"
              color="text.secondary"
              sx={{ mt: 1.5, lineHeight: 1.75, fontSize: { xs: '0.9rem', sm: '0.94rem' } }}
            >
              Pause. Check. Share smarter. Helping people question claims and make informed decisions.
            </Typography>
          </Box>

          {/* Quick Links */}
          <Box sx={{ minWidth: 0 }}>
            <Typography
              variant="overline"
              sx={{
                display: 'block',
                color: '#6f7fe0',
                fontWeight: 900,
                letterSpacing: '0.08em',
                mb: 1.25,
              }}
            >
              Quick Links
            </Typography>
            <Box
              component="nav"
              aria-label="Footer quick links"
              sx={{
                display: 'grid',
                gridTemplateColumns: { xs: 'repeat(2, minmax(0, 1fr))', sm: 'repeat(3, minmax(0, 1fr))', md: 'repeat(2, minmax(0, 1fr))' },
                gap: 0.75,
              }}
            >
              {quickLinks.map((item) => (
                <Button
                  key={item.label}
                  onClick={item.action}
                  size="small"
                  sx={{
                    justifyContent: 'flex-start',
                    px: 1.25,
                    py: 0.65,
                    borderRadius: 999,
                    color: '#5f5a86',
                    fontWeight: 700,
                    fontSize: '0.88rem',
                    minWidth: 0,
                    '&:hover': { bgcolor: '#eef0ff', color: '#6f7fe0' },
                  }}
                >
                  {item.label}
                </Button>
              ))}
            </Box>
          </Box>
        </Box>

        <Divider sx={{ my: { xs: 2.5, sm: 3 }, borderColor: '#efe2ef' }} />

        {/* Bottom section */}
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          spacing={{ xs: 0.75, sm: 2 }}
          sx={{
            alignItems: { xs: 'flex-start', sm: 'center' },
            justifyContent: 'space-between',
          }}
        >
          <Typography variant="caption" sx={{ color: '#7a7394', fontWeight: 700, fontSize: '0.82rem' }}>
            KnowIT © 2026. All rights reserved.
          </Typography>
          <Typography variant="caption" sx={{ color: '#8a81a8', fontWeight: 600, fontSize: '0.82rem' }}>
            Stay smart, stay kind. Think before you share.
          </Typography>
        </Stack>
      </Container>
    </Box>
  );
}
