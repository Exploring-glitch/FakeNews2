import { Box, Button, Paper, Stack, Typography } from '@mui/material';
import LibraryBooksOutlinedIcon from '@mui/icons-material/LibraryBooksOutlined';
import OpenInNewRoundedIcon from '@mui/icons-material/OpenInNewRounded';
import SearchOffRoundedIcon from '@mui/icons-material/SearchOffRounded';
import { isValidHttpUrl } from '../../router/verificationResultStore';

export default function SupportingSourcesSection({ sources = [] }) {
  const validSources = Array.isArray(sources) ? sources.filter((item) => item && item.name) : [];

  return (
    <Paper
      component="section"
      aria-labelledby="supporting-sources-heading"
      elevation={0}
      sx={{
        p: { xs: 2.25, sm: 3 },
        borderRadius: { xs: '18px', sm: '24px' },
        border: '1px solid #f0e6f2',
        bgcolor: '#ffffff',
        boxShadow: '0 12px 32px rgba(180, 150, 200, 0.08)',
      }}
    >
      <Stack spacing={2}>
        <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
          <LibraryBooksOutlinedIcon sx={{ color: '#6f7fe0' }} aria-hidden="true" />
          <Typography
            id="supporting-sources-heading"
            component="h2"
            variant="h6"
            sx={{ color: '#5f5a86', fontWeight: 900 }}
          >
            Supporting Sources
          </Typography>
        </Stack>

        {validSources.length === 0 ? (
          <Paper
            elevation={0}
            sx={{
              p: { xs: 2, sm: 2.5 },
              borderRadius: '16px',
              bgcolor: '#fbfaff',
              border: '1px dashed #dcd4ee',
            }}
          >
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} sx={{ alignItems: { sm: 'center' } }}>
              <Box
                sx={{
                  width: 42,
                  height: 42,
                  borderRadius: '12px',
                  bgcolor: '#eef0ff',
                  display: 'grid',
                  placeItems: 'center',
                  flexShrink: 0,
                }}
              >
                <SearchOffRoundedIcon sx={{ color: '#6f7fe0' }} aria-hidden="true" />
              </Box>
              <Box>
                <Typography sx={{ color: '#5f5a86', fontWeight: 800 }}>
                  No supporting sources available
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mt: 0.35, lineHeight: 1.65 }}>
                  No supporting sources or external citations were provided for this check. Always look for primary
                  reports and trusted outlets before sharing.
                </Typography>
              </Box>
            </Stack>
          </Paper>
        ) : (
          <Stack spacing={1.5}>
            {validSources.map((source) => {
              const hasLink = isValidHttpUrl(source.url);
              return (
                <Paper
                  key={`${source.name}-${source.url || source.description || ''}`}
                  elevation={0}
                  sx={{
                    p: { xs: 1.75, sm: 2 },
                    borderRadius: '16px',
                    bgcolor: '#fbfaff',
                    border: '1px solid #ece8f7',
                  }}
                >
                  <Stack
                    direction={{ xs: 'column', sm: 'row' }}
                    spacing={1.5}
                    sx={{ alignItems: { sm: 'center' }, justifyContent: 'space-between' }}
                  >
                    <Box sx={{ minWidth: 0 }}>
                      <Typography sx={{ color: '#4a4268', fontWeight: 800, wordBreak: 'break-word' }}>
                        {source.name}
                      </Typography>
                      {source.description && (
                        <Typography variant="body2" color="text.secondary" sx={{ mt: 0.35, lineHeight: 1.6 }}>
                          {source.description}
                        </Typography>
                      )}
                    </Box>

                    {hasLink && (
                      <Button
                        component="a"
                        href={source.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        size="small"
                        variant="outlined"
                        endIcon={<OpenInNewRoundedIcon />}
                        sx={{
                          flexShrink: 0,
                          alignSelf: { xs: 'flex-start', sm: 'center' },
                          borderRadius: 999,
                          borderColor: '#dce1fb',
                          color: '#6f7fe0',
                          fontWeight: 800,
                          '&:hover': { bgcolor: '#eef0ff', borderColor: '#b9c4f7' },
                        }}
                      >
                        Visit source
                      </Button>
                    )}
                  </Stack>
                </Paper>
              );
            })}
          </Stack>
        )}
      </Stack>
    </Paper>
  );
}
